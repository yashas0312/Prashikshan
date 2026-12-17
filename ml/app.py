"""
Prashikshan ML Service  –  Flask  –  Port 8000
===============================================
Endpoints:
  GET  /                    Health check
  POST /predict             Existing skill-tier classification (unchanged)
  POST /insights            New: full ML insights (skill gaps, learning paths,
                                 suggested technologies) using all 5 report inputs

Report inputs handled here:
  1. Quiz Scores            → skills dict  { skill: normalised_score }
  2. Selected Skills        → selected_skills list
  3. Student Performance    → assessment_history list of { skill, score, level }
  4. Learning Preferences   → interests list
  5. Technology Trend Data  → tech_trends dict { tech: relevance_score 0-1 }
                              (caller supplies from INDUSTRY_ROLES; we do not
                               invent or fetch external trend data)

Report outputs produced here:
  1. Predicted Skill Level  → levels dict  { skill: 'beginner'|'intermediate'|'legend' }
  2. Skill Gap Identification → skill_gaps list of { skill, current_level, gap_severity }
  3. Recommended Courses    → returned from Node.js (existing logic); Flask returns
                               ranked_skills list that Node uses to pick courses
  4. Suggested Technologies → suggested_technologies list with learning_path info
"""

from flask import Flask, request, jsonify
import joblib
import os

app = Flask(__name__)

# ── Load model ────────────────────────────────────────────────────────────────
MODEL_PATH = os.path.join(os.path.dirname(__file__), "models", "model.pkl")
model = None
if os.path.exists(MODEL_PATH):
    try:
        model = joblib.load(MODEL_PATH)
        print(f"[ML] Model loaded from {MODEL_PATH}")
    except Exception as e:
        print(f"[ML] Warning: Could not load model: {e}")

# ── Constants ─────────────────────────────────────────────────────────────────
LEVEL_MAP          = {0: "beginner", 1: "intermediate", 2: "legend"}
POSITIONAL_FEATURES = ["javascript", "react", "python", "nodejs"]

ALIAS_MAP = {
    "js":          "javascript",
    "node":        "nodejs",
    "node.js":     "nodejs",
    "reactjs":     "react",
    "react.js":    "react",
    "typescript":  "javascript",
    "ml":          "python",
}

# Skill → next recommended skills (progression graph).
# Used to build learning paths when a skill gap is identified.
SKILL_PROGRESSION = {
    "html":        ["css",        "javascript"],
    "css":         ["javascript", "react"],
    "javascript":  ["react",      "nodejs",   "typescript"],
    "react":       ["nodejs",     "typescript"],
    "nodejs":      ["mongodb",    "sql",      "cloud"],
    "python":      ["sql",        "ml",       "cloud"],
    "sql":         ["mongodb",    "dbms"],
    "mongodb":     ["nodejs",     "cloud"],
    "java":        ["sql",        "dsa"],
    "dsa":         ["java",       "python",   "javascript"],
    "git":         ["nodejs",     "cloud"],
    "cloud":       ["nodejs",     "python",   "dsa"],
    "os":          ["cloud",      "dsa"],
    "dbms":        ["sql",        "mongodb"],
    "ml":          ["python",     "cloud"],
}

# Platform skills that are assessable in Prashikshan
ALL_PLATFORM_SKILLS = {
    "html", "css", "javascript", "react", "nodejs", "python",
    "mongodb", "sql", "git", "dsa", "java", "cloud", "os", "dbms", "ml"
}


# ── Helpers ───────────────────────────────────────────────────────────────────

def normalize_skill(name):
    clean = str(name).strip().lower()
    return ALIAS_MAP.get(clean, clean)


def rule_based_tier(score):
    """Deterministic fallback when model is unavailable."""
    pct = score * 100 if score <= 1.0 else score
    if pct >= 80:
        return "legend"
    elif pct >= 50:
        return "intermediate"
    return "beginner"


def level_to_int(level_str):
    mapping = {"beginner": 0, "intermediate": 1, "legend": 2, "advanced": 1}
    return mapping.get(str(level_str).lower(), 0)


def predict_tiers(normalized_scores):
    """
    Returns { skill: tier_string } for every skill in normalized_scores.
    Uses RF model for the 4 positional features; rule-based for the rest.
    """
    feature_vector = [normalized_scores.get(f, 0.0) for f in POSITIONAL_FEATURES]
    levels_result = {}

    if model is not None:
        try:
            pred = model.predict([feature_vector])[0]
            for idx, feat in enumerate(POSITIONAL_FEATURES):
                raw = pred[idx] if idx < len(pred) else 0
                try:
                    label_int = int(float(raw))
                except (ValueError, TypeError):
                    label_int = -1
                levels_result[feat] = LEVEL_MAP.get(
                    label_int,
                    rule_based_tier(feature_vector[idx])
                )
        except Exception as err:
            print(f"[ML] model.predict failed: {err} — using rule-based fallback")
            for feat in POSITIONAL_FEATURES:
                levels_result[feat] = rule_based_tier(normalized_scores.get(feat, 0.0))
    else:
        for feat in POSITIONAL_FEATURES:
            levels_result[feat] = rule_based_tier(normalized_scores.get(feat, 0.0))

    # Rule-based for every skill not in the 4 positional features
    for skill, score in normalized_scores.items():
        if skill not in levels_result:
            levels_result[skill] = rule_based_tier(score)

    return levels_result


def identify_skill_gaps(levels, interests, tech_trends):
    """
    Input 2 (ML output): Skill Gap Identification.

    A skill gap exists when:
      - The student is 'beginner' on a skill they have assessed
      - OR the skill is in their interests but not yet assessed (score 0)
      - OR the skill is trending (tech_trends score > 0.6) but the student
        has beginner or no proficiency

    Returns a list of dicts sorted by gap_severity (descending):
      { skill, current_level, gap_severity, reason }
    """
    gaps = []
    all_skills = set(levels.keys()) | set(interests) | set(tech_trends.keys())

    for skill in all_skills:
        norm = normalize_skill(skill)
        if norm not in ALL_PLATFORM_SKILLS:
            continue

        current_level = levels.get(norm, "not_assessed")
        current_int   = level_to_int(current_level) if current_level != "not_assessed" else -1
        trend_score   = tech_trends.get(norm, 0.0)
        in_interests  = norm in [normalize_skill(i) for i in interests]

        # Compute gap severity (0.0 – 1.0)
        gap_severity = 0.0
        reason_parts = []

        if current_level in ("beginner", "not_assessed"):
            gap_severity += 0.5
            reason_parts.append("low proficiency")

        if in_interests and current_int < 1:
            gap_severity += 0.3
            reason_parts.append("matches your interests")

        if trend_score > 0.6 and current_int < 1:
            gap_severity += 0.2
            reason_parts.append("in-demand technology")

        if gap_severity > 0:
            gaps.append({
                "skill":          norm,
                "current_level":  current_level,
                "gap_severity":   round(min(gap_severity, 1.0), 2),
                "reason":         "; ".join(reason_parts) if reason_parts else "needs improvement",
            })

    gaps.sort(key=lambda x: x["gap_severity"], reverse=True)
    return gaps[:8]   # top 8 gaps


def suggest_technologies(levels, interests, tech_trends, skill_gaps):
    """
    Input 4 (ML output): Suggested Technologies and Learning Paths.

    Strategy:
      1. For each identified skill gap, suggest the next skill in the
         SKILL_PROGRESSION graph that the student hasn't mastered yet.
      2. Boost suggestions that appear in tech_trends.
      3. Include interest-aligned suggestions.

    Returns a list of dicts:
      { technology, rationale, learning_path: [step1, step2, …], priority }
    """
    already_legend = {s for s, l in levels.items() if l == "legend"}
    gap_skills     = {g["skill"] for g in skill_gaps}
    norm_interests = {normalize_skill(i) for i in interests}

    suggestions = {}   # tech → { score, rationale_parts, path }

    # Build suggestions from progression graph
    for skill in gap_skills:
        next_steps = SKILL_PROGRESSION.get(skill, [])
        for tech in next_steps:
            if tech in already_legend:
                continue
            current_lvl = levels.get(tech, "not_assessed")
            score = 0.5
            if tech in norm_interests:
                score += 0.3
            if tech_trends.get(tech, 0.0) > 0.5:
                score += 0.2
            if tech not in suggestions or suggestions[tech]["score"] < score:
                suggestions[tech] = {
                    "score":    score,
                    "rationale": [],
                    "path":     _build_path(tech, levels),
                    "current_level": current_lvl,
                }
            if f"bridges gap in {skill}" not in suggestions[tech]["rationale"]:
                suggestions[tech]["rationale"].append(f"bridges gap in {skill}")

    # Boost interest-aligned skills not yet suggested
    for interest in norm_interests:
        if interest in ALL_PLATFORM_SKILLS and interest not in suggestions and interest not in already_legend:
            current_lvl = levels.get(interest, "not_assessed")
            suggestions[interest] = {
                "score":    0.4,
                "rationale": ["matches your interests"],
                "path":     _build_path(interest, levels),
                "current_level": current_lvl,
            }

    # Sort and format
    ranked = sorted(suggestions.items(), key=lambda x: x[1]["score"], reverse=True)
    result = []
    for tech, info in ranked[:6]:
        result.append({
            "technology":    tech,
            "current_level": info["current_level"],
            "rationale":     "; ".join(info["rationale"]) if info["rationale"] else "recommended next step",
            "learning_path": info["path"],
            "priority":      "high" if info["score"] >= 0.7 else "medium" if info["score"] >= 0.5 else "low",
        })
    return result


def _build_path(target_skill, levels):
    """
    Returns an ordered list of skills to study before `target_skill`,
    based on the progression graph and the student's current levels.
    """
    path = []
    # Find prerequisites: skills that list target_skill as a next step
    prereqs = [s for s, nexts in SKILL_PROGRESSION.items() if target_skill in nexts]
    for prereq in prereqs:
        prereq_level = levels.get(prereq, "not_assessed")
        if prereq_level in ("not_assessed", "beginner"):
            path.append(prereq)
    path.append(target_skill)
    return path[:4]   # cap at 4 steps


def rank_skills_for_courses(levels, interests, skill_gaps):
    """
    Returns an ordered list of skills that Node.js should prioritise
    when picking course recommendations from the existing `/recommended` logic.
    """
    scored = {}
    for skill in ALL_PLATFORM_SKILLS:
        s = 0.0
        lvl = levels.get(skill, "not_assessed")
        if lvl == "beginner":
            s += 0.5    # student needs it
        elif lvl == "intermediate":
            s += 0.3    # could go deeper
        norm_ints = [normalize_skill(i) for i in interests]
        if skill in norm_ints:
            s += 0.3
        gap_skills = {g["skill"] for g in skill_gaps}
        if skill in gap_skills:
            s += 0.2
        if s > 0:
            scored[skill] = round(s, 2)
    return sorted(scored, key=scored.get, reverse=True)


# ── Routes ────────────────────────────────────────────────────────────────────

@app.route("/")
def home():
    return jsonify({
        "status":       "ok",
        "service":      "prashikshan-ml",
        "model_loaded": model is not None,
        "endpoints":    ["/predict", "/insights"],
    })


@app.route("/predict", methods=["POST"])
def predict():
    """
    Existing endpoint — UNCHANGED.
    Accepts { skills: { name: score } } or { scores: [s1,s2,s3,s4] }
    Returns { levels: { skill: tier } }
    """
    try:
        data = request.get_json() or {}

        if "skills" in data and isinstance(data["skills"], dict):
            normalized = {}
            for k, v in data["skills"].items():
                try:
                    val = float(v)
                    val = val / 100.0 if val > 1.0 else val
                except (ValueError, TypeError):
                    val = 0.0
                normalized[normalize_skill(k)] = val
            return jsonify({"levels": predict_tiers(normalized)})

        elif "scores" in data and isinstance(data["scores"], list):
            scores = [float(s) / 100.0 if float(s) > 1.0 else float(s) for s in data["scores"]]
            while len(scores) < 4:
                scores.append(0.0)
            scores = scores[:4]
            normalized = {feat: scores[i] for i, feat in enumerate(POSITIONAL_FEATURES)}
            levels_result = predict_tiers(normalized)
            filtered = {feat: levels_result[feat] for feat in POSITIONAL_FEATURES}
            return jsonify({"levels": filtered})

        else:
            return jsonify({"error": "Provide 'skills' dict or 'scores' array"}), 400

    except Exception as e:
        return jsonify({"error": str(e)}), 500


@app.route("/insights", methods=["POST"])
def insights():
    """
    New endpoint for the full ML insights workflow.

    Accepts:
    {
      "skills":             { "javascript": 0.75, "python": 0.4, ... },   // quiz scores (input 1)
      "selected_skills":    ["javascript", "react", ...],                  // input 2
      "assessment_history": [{ "skill": "javascript", "score": 75, "level": "intermediate" }, ...],
      "interests":          ["web", "ml", "cloud"],                        // input 4
      "tech_trends":        { "javascript": 0.9, "python": 0.85, ... }    // input 5 (optional)
    }

    Returns:
    {
      "predicted_levels":        { skill: tier },           // output 1
      "skill_gaps":              [...],                     // output 2
      "ranked_skills_for_courses": [...],                   // feeds output 3 (Node picks courses)
      "suggested_technologies":  [...]                      // output 4
    }
    """
    try:
        data = request.get_json() or {}

        # ── Input 1 & 2: Quiz scores + selected skills ────────────────────
        raw_skills = {}
        if "skills" in data and isinstance(data["skills"], dict):
            for k, v in data["skills"].items():
                try:
                    val = float(v)
                    val = val / 100.0 if val > 1.0 else val
                except (ValueError, TypeError):
                    val = 0.0
                raw_skills[normalize_skill(k)] = val

        # Also incorporate selected skills that have no score yet (score = 0)
        for sk in (data.get("selected_skills") or []):
            norm = normalize_skill(sk)
            if norm not in raw_skills:
                raw_skills[norm] = 0.0

        # ── Input 3: Assessment history ───────────────────────────────────
        # If a skill appears in history with a higher score than quiz_scores, use it
        for entry in (data.get("assessment_history") or []):
            norm  = normalize_skill(entry.get("skill", ""))
            score = float(entry.get("score", 0))
            norm_score = score / 100.0 if score > 1.0 else score
            if raw_skills.get(norm, 0.0) < norm_score:
                raw_skills[norm] = norm_score

        # ── Input 4: Interests ────────────────────────────────────────────
        interests = [normalize_skill(i) for i in (data.get("interests") or [])]

        # ── Input 5: Technology trend data ────────────────────────────────
        # Caller supplies this from INDUSTRY_ROLES; we never invent values.
        raw_trends = data.get("tech_trends") or {}
        tech_trends = {}
        for k, v in raw_trends.items():
            try:
                tech_trends[normalize_skill(k)] = float(v)
            except (ValueError, TypeError):
                pass

        # ── Output 1: Predicted skill levels ──────────────────────────────
        predicted_levels = predict_tiers(raw_skills)

        # ── Output 2: Skill gap identification ────────────────────────────
        skill_gaps = identify_skill_gaps(predicted_levels, interests, tech_trends)

        # ── Output 3: Skills to prioritise for course recommendation ──────
        ranked_skills = rank_skills_for_courses(predicted_levels, interests, skill_gaps)

        # ── Output 4: Suggested technologies + learning paths ─────────────
        suggested_techs = suggest_technologies(
            predicted_levels, interests, tech_trends, skill_gaps
        )

        return jsonify({
            "predicted_levels":           predicted_levels,
            "skill_gaps":                 skill_gaps,
            "ranked_skills_for_courses":  ranked_skills,
            "suggested_technologies":     suggested_techs,
        })

    except Exception as e:
        return jsonify({"error": str(e)}), 500


if __name__ == "__main__":
    app.run(port=8000, host="0.0.0.0", debug=False)
