# PRASHIKSHAN – NEP-ALIGNED CAREER PATHWAY PLATFORM
## COMPLETE MAJOR PROJECT REPORT
### Siddaganga Institute of Technology, Tumakuru – 572103
### Department of Computer Science and Engineering
### Academic Year 2026–2027

---

# TITLE PAGE

**SIDDAGANGA INSTITUTE OF TECHNOLOGY, TUMAKURU – 572103**
*(An Autonomous Institute under Visvesvaraya Technological University, Belagavi)*
*Accredited by NAAC with 'A+' Grade*

**DEPARTMENT OF COMPUTER SCIENCE AND ENGINEERING**

---

**PROJECT REPORT ON**

## PRASHIKSHAN: AN NEP-ALIGNED CAREER PATHWAY PLATFORM WITH SKILL ASSESSMENT, ADAPTIVE COURSE RECOMMENDATION AND VERIFIED INTERNSHIP COORDINATION

---

*Submitted in partial fulfillment of the requirements for the award of*
**Bachelor of Engineering in Computer Science and Engineering**

---

| Sl. No. | Student Name | USN |
|---------|-------------|-----|
| 1 | [STUDENT NAME 1] | [USN 1] |
| 2 | [STUDENT NAME 2] | [USN 2] |
| 3 | [STUDENT NAME 3] | [USN 3] |
| 4 | [STUDENT NAME 4] | [USN 4] |

---

**Project Guide:**
[GUIDE NAME], [Designation]
Department of Computer Science and Engineering
Siddaganga Institute of Technology, Tumakuru – 572103

**Academic Year: 2026–2027**

---

# CERTIFICATE

**SIDDAGANGA INSTITUTE OF TECHNOLOGY, TUMAKURU – 572103**
*(An Autonomous Institute under Visvesvaraya Technological University, Belagavi)*

**Department of Computer Science and Engineering**

---

**CERTIFICATE**

This is to certify that the project entitled

**"PRASHIKSHAN: AN NEP-ALIGNED CAREER PATHWAY PLATFORM WITH SKILL ASSESSMENT, ADAPTIVE COURSE RECOMMENDATION AND VERIFIED INTERNSHIP COORDINATION"**

is a bonafide work carried out by

| Student Name | USN |
|-------------|-----|
| [STUDENT NAME 1] | [USN 1] |
| [STUDENT NAME 2] | [USN 2] |
| [STUDENT NAME 3] | [USN 3] |
| [STUDENT NAME 4] | [USN 4] |

in partial fulfillment of the requirements for the award of **Bachelor of Engineering in Computer Science and Engineering** of Visvesvaraya Technological University, Belagavi during the academic year 2026–2027.

The project report has been approved as it satisfies the academic requirements in respect of the project work prescribed for the Bachelor of Engineering Degree.

| Role | Name | Signature |
|------|------|-----------|
| Project Guide | [GUIDE NAME], [Designation] | |
| Head of Department | Dr. [HOD NAME], Professor & Head | |
| Principal | Dr. C. Nagaraja, Principal | |

**External Viva Voce Examiners:**

1. _________________________ Signature: _____________
2. _________________________ Signature: _____________

Date: _______________
Place: Tumakuru

---

# ACKNOWLEDGEMENT

We take this opportunity to express our profound gratitude and sincere thanks to all those who guided and supported us throughout the course of this project.

We are immensely grateful to **Sri. S. Mallikarjun**, Chairman, Siddaganga Math, and to **Sri. S. Siddalinga Swamiji**, Executive Director, Siddaganga Institute of Technology, Tumakuru, for providing us with an outstanding academic infrastructure and a learning environment that enabled us to pursue this work.

We are deeply indebted to **Dr. C. Nagaraja**, Principal, Siddaganga Institute of Technology, for his visionary leadership and constant encouragement throughout our academic journey.

We sincerely thank **Dr. [HOD NAME]**, Professor and Head, Department of Computer Science and Engineering, for the timely guidance, infrastructural support, and consistent motivation that he extended to our team.

We are especially grateful to our project guide, **[GUIDE NAME]**, [Designation], Department of Computer Science and Engineering, whose technical expertise, patient mentorship, constructive criticism, and willingness to review our work at every stage made this project possible. The direction provided by our guide was instrumental in keeping the project aligned with both academic standards and practical relevance.

We also wish to thank our faculty members, the laboratory staff, and our fellow students who provided feedback, suggestions, and encouragement during the development and testing phases of this project.

Finally, we express our heartfelt gratitude to our families and friends for their unconditional support, understanding, and patience throughout this demanding academic year.

[STUDENT NAME 1], [STUDENT NAME 2], [STUDENT NAME 3], [STUDENT NAME 4]

---

# COURSE OUTCOMES

Upon completion of this project, students will be able to:

**CO1:** Demonstrate a thorough understanding of engineering principles, software engineering concepts, and full-stack web application development as applied to real-world career pathway systems.

**CO2:** Identify, formulate, and analyze complex software engineering problems relating to multi-role platform design, authentication, skill assessment, and adaptive recommendation, arriving at evidence-based conclusions.

**CO3:** Design and implement a complete software solution encompassing frontend, backend, database, and machine learning components that satisfies functional and non-functional requirements under realistic constraints.

**CO4:** Conduct systematic investigations of complex problems through requirements analysis, iterative design, structured testing, and performance evaluation of a full-stack NEP-aligned platform.

**CO5:** Select and apply modern software development tools, frameworks, and technologies including React 19, Node.js with Express 5, MongoDB with Mongoose 9, pdfkit, and scikit-learn to build a deployable platform.

**CO6:** Assess the societal, environmental, and professional impact of career readiness platforms in the context of India's National Education Policy 2020 and demonstrate responsibility in design decisions.

**CO7:** Understand and apply professional ethics in software design by implementing secure authentication, role-based authorization, data privacy practices, and responsible AI use.

**CO8:** Function effectively as individual contributors and as a team, distributing tasks across frontend development, backend API design, database management, testing, and documentation.

**CO9:** Communicate technical findings effectively through comprehensive project documentation, structured presentations, UML diagrams, and a formal major project report.

**CO10:** Apply project management principles including milestone planning, task allocation, budget estimation, risk assessment, and iterative delivery within a constrained academic timeline.

**CO11:** Recognize the need for continuous learning by integrating emerging standards such as NEP 2020 credit frameworks, YouTube Data API v3, Gemini AI API, and adaptive machine learning into the project architecture.

---

# CO-PO MAPPING

| CO | PO1 | PO2 | PO3 | PO4 | PO5 | PO6 | PO7 | PO8 | PO9 | PO10 | PO11 | PSO1 | PSO2 | PSO3 |
|----|-----|-----|-----|-----|-----|-----|-----|-----|-----|------|------|------|------|------|
| CO1 | 3 | 2 | 2 | 1 | 2 | 1 | 1 | 2 | 2 | 1 | 2 | 3 | 3 | 2 |
| CO2 | 2 | 3 | 2 | 2 | 1 | 1 | 1 | 2 | 2 | 2 | 2 | 2 | 3 | 2 |
| CO3 | 2 | 2 | 3 | 2 | 3 | 2 | 2 | 3 | 2 | 2 | 2 | 3 | 3 | 3 |
| CO4 | 2 | 3 | 2 | 3 | 2 | 1 | 2 | 2 | 2 | 2 | 2 | 2 | 2 | 2 |
| CO5 | 2 | 2 | 3 | 1 | 3 | 1 | 1 | 2 | 1 | 1 | 3 | 3 | 3 | 3 |
| CO6 | 1 | 1 | 1 | 1 | 1 | 3 | 2 | 1 | 2 | 1 | 2 | 1 | 1 | 2 |
| CO7 | 1 | 1 | 1 | 1 | 1 | 2 | 3 | 1 | 2 | 1 | 2 | 2 | 2 | 1 |
| CO8 | 1 | 1 | 2 | 1 | 2 | 1 | 2 | 3 | 2 | 2 | 1 | 2 | 2 | 1 |
| CO9 | 1 | 1 | 1 | 1 | 1 | 1 | 1 | 2 | 3 | 2 | 1 | 1 | 2 | 1 |
| CO10 | 1 | 1 | 1 | 1 | 2 | 1 | 1 | 2 | 2 | 3 | 2 | 1 | 2 | 1 |
| CO11 | 2 | 2 | 2 | 2 | 3 | 2 | 1 | 1 | 1 | 1 | 3 | 3 | 2 | 3 |
| **Avg** | **1.7** | **1.7** | **1.9** | **1.4** | **1.9** | **1.4** | **1.5** | **1.9** | **1.9** | **1.5** | **2.0** | **2.1** | **2.3** | **1.9** |

**Mapping Scale:** 1 – Low, 2 – Medium, 3 – High, Blank – No correlation

---

# ABSTRACT

The transition to India's National Education Policy 2020 has created an urgent need for platforms that can bridge the gap between academic learning and professional readiness. Traditional college placement systems are largely manual, opaque, and disconnected from real skill data. Students frequently have no structured mechanism to assess their current competency, pursue guided learning aligned to their gaps, or build a verifiable record of academic and professional achievement. Industry partners, similarly, lack a reliable channel through which they can find well-assessed, credit-verified candidates for meaningful internship engagements. This disconnect between student capability and employer expectation is a well-documented problem across engineering institutions, and it is precisely this problem that the Prashikshan platform is designed to address.

Prashikshan is a full-stack, role-based, NEP 2020-aligned career pathway platform that integrates skill assessment, adaptive course recommendation, structured learning with video tracking, resume building, verified internship coordination, and an immutable academic credit ledger within a single deployable web application. The platform serves three distinct roles: students who build their skill profiles and academic records, industry partners who post and manage internship opportunities, and institutional coordinators who oversee the entire ecosystem. Its core proposition is that every significant academic action — completing an assessment, finishing a course, or receiving a verified internship grade — contributes a quantified, tamper-resistant credit to the student's permanent record, fully consistent with the NEP 2020 outcome-based education framework.

The platform is implemented as a full-stack MERN application. The frontend is built with React 19 and Vite 8, using a custom CSS design system without external UI libraries. The backend is a Node.js Express 5 REST API with MongoDB Atlas as the primary database, managed through Mongoose 9. Authentication is handled through a custom JWT implementation using Node's built-in `crypto.scrypt` for password hashing and HMAC-SHA256 for token signing, without any third-party auth library. The skill assessment module generates quizzes using the Google Gemini AI API (gemini-3.8-flash model) and classifies student proficiency using a scikit-learn Random Forest Classifier trained on a synthetic three-tier competency dataset. Course recommendations use a weighted scoring algorithm combining skill-gap fit (45%), interest alignment (35%), and credit efficiency (20%). Resume parsing is implemented from scratch using pdf-parse and mammoth, with a heuristic section splitter and structured extractors for all resume fields. PDF generation for certificates and progress reports uses pdfkit. The YouTube Data API v3 provides dynamic video discovery within the course learning module. The entire application is containerized with Docker for single-container production deployment.

---

# CHAPTER 1: INTRODUCTION

## 1.1 Motivation

India's engineering education system graduates over 1.5 million students every year, yet a significant proportion struggle to secure meaningful employment aligned with their actual skills. The gap is not merely one of quantity but of quality and transparency. Students often graduate without a structured, verifiable record of what they can actually do. Colleges rely on traditional placement drives that assess students through brief interviews, with no continuous record of learning, assessment, or achievement throughout the degree program. Industry partners, particularly small and medium enterprises with genuine technical internship positions, lack a credible and efficient mechanism to find and verify student capability. The result is a structurally broken placement ecosystem where both sides operate with incomplete information.

The National Education Policy 2020 introduced a framework intended to address exactly this problem. NEP 2020 emphasizes outcome-based education, credit accumulation, skill development, and verifiable academic records. It envisions institutions maintaining credit ledgers that capture learning across courses, internships, and co-curricular activities. However, the technology infrastructure to implement this vision at the student level — particularly in a way that is accessible, automated, and genuinely integrated with learning — has not kept pace with the policy's ambitions.

Existing platforms such as general Learning Management Systems, job portals, and standalone quiz applications each solve part of the problem but none integrates assessment, guided learning, resume building, internship coordination, and credit accounting into a unified, coherent experience. A student using these tools must manually track their own progress, switch between disconnected systems, and present their credentials through static documents that cannot be automatically verified. The motivation behind building Prashikshan is precisely to close this gap — to create a single, role-aware platform where skill assessment generates course recommendations, completing courses earns verifiable credits, internship performance is tracked and graded, and the entire history is accessible as a permanent, tamper-resistant academic record.

## 1.2 Objectives of the Project

1. Design and implement a secure, multi-role web application supporting student, industry partner, and institutional coordinator roles, with role-based access control at every protected endpoint.

2. Build a skill assessment engine that generates five-question MCQ quizzes per selected skill using the Gemini AI API, evaluates responses, classifies students into three proficiency tiers (Beginner, Intermediate, Legend) using a Random Forest Classifier, and updates the student's permanent skill profile.

3. Implement an adaptive course recommendation algorithm that combines skill-gap fit, interest alignment, and credit efficiency into a single ranked list, surfacing the most relevant learning pathways for each individual student.

4. Develop a course learning module with curated video libraries, dynamic YouTube Data API v3 search, YouTube IFrame Player API-based progress tracking, 90% watch-time enforcement for completion credit, and a course completion quiz that gates certificate issuance.

5. Build a resume parser that extracts structured information from uploaded PDF and DOCX files using heuristic section splitting, populates a resume editor, and generates a downloadable ATS-friendly PDF resume using pdfkit.

6. Implement a verified internship coordination workflow in which partners submit opportunities, coordinators review and publish them, students apply with resume attachments, and partners advance applications through a defined workflow with milestone notes and final grade assignment.

7. Maintain an immutable-style NEP credit ledger on each student account, accumulating credits from assessments, completed courses, and completed internships with full audit trail.

8. Generate signed PDF certificates for course completions using QR codes linked to a public verification endpoint, and issue personalized student progress reports in PDF format.

9. Deploy the complete application as a single Docker container serving both the React SPA and the Express API, with MongoDB Atlas as the cloud database backend.

10. Demonstrate the platform's real-world applicability by seeding verifiable demo data and conducting structured functional testing across all user roles and major workflows.

## 1.3 Organization of the Report

**Chapter 1 – Introduction** establishes the motivation, identifies the problem being solved, states the project objectives, and provides an orientation to the report structure.

**Chapter 2 – Literature Survey** reviews relevant academic research in e-learning platforms, skill assessment systems, recommender systems, resume parsing, and educational technology, identifies research gaps, and justifies the design choices made in Prashikshan.

**Chapter 3 – System Overview and Requirements** describes the overall system purpose, presents the formal functional and non-functional requirements, and explains the SDLC methodology adopted, including phase-wise planning, Gantt chart, budget estimation, and all compulsory UML diagrams.

**Chapter 4 – System Architecture and High-Level Design** presents the layered MERN architecture, describes each major system component in detail, explains the technology stack with justifications, and documents all data flow and component interaction models.

**Chapter 5 – Low-Level Design** provides detailed UML design models, explains all significant algorithms including the weighted recommendation formula, the Random Forest skill classifier, the resume parsing pipeline, and the certificate generation process, and includes traceability to requirements.

**Chapter 6 – Testing and Validation** documents the test environment, traceability matrix, test cases for all major functional requirements including normal and abnormal scenarios, testing results, and performance analysis.

**Chapter 7 – Deployment and Maintenance** explains the Docker-based deployment approach, environment configuration, database setup, and all maintenance considerations.

**Chapter 8 – Conclusion** summarizes the project contributions, identifies limitations, and proposes realistic future enhancements.

**Appendices A through E** cover project planning and Gantt chart, SDG contributions, PO/PSO self-assessment, input and dataset details, and system configuration.

---

# CHAPTER 2: LITERATURE SURVEY

The design of Prashikshan draws from research across four intersecting domains: e-learning and Learning Management Systems, skill assessment and adaptive testing, recommender systems for education, and resume analysis. This chapter reviews relevant prior work in each area and identifies the research gaps that the proposed platform addresses.

## 2.1 Review of Related Work

**[1] Dabbagh, N., & Kitsantas, A. (2012).** "Personal Learning Environments, Social Media, and Self-Regulated Learning: A Natural Formula for Connecting Formal and Informal Learning." *The Internet and Higher Education*, 15(1), 3–8. This paper argues that learners benefit significantly when personal learning environments combine formal institutional content with informal self-directed exploration. The study finds that students who can connect structured curricula with self-paced discovery show higher engagement. The limitation identified is that most LMS platforms of that era provided no mechanism for aggregating informal learning into a formal credit record. This directly motivates Prashikshan's design of integrating a formal credit ledger with self-directed course exploration and assessment.

**[2] Klašnja-Milićević, A., Vesin, B., Ivanović, M., & Budimac, Z. (2011).** "E-Learning Personalization Based on Hybrid Recommendation Strategy and Learning Style Identification." *Computers & Education*, 56(3), 885–899. This work proposes a hybrid recommendation strategy combining collaborative filtering and content-based filtering to personalize e-learning content. The study reports improved learner satisfaction when recommendations match both learning style and subject gap. The limitation is that the approach requires substantial historical interaction data and is computationally expensive for cold-start users. Prashikshan addresses the cold-start problem through assessment-first onboarding, which generates a skill profile before any recommendation is made.

**[3] Chen, C.-M. (2008).** "Intelligent Web-Based Learning System with Personalized Learning Path Guidance." *Computers & Education*, 51(2), 787–814. Chen demonstrates that learners guided by adaptive learning paths outperform those using static curricula in both time-to-completion and knowledge retention. The system uses a Bayesian network to model learner knowledge states and select the next learning unit. The limitation is high model complexity and dependence on hand-crafted prerequisite graphs. Prashikshan's simpler weighted scoring approach sacrifices some predictive depth in favour of interpretability and maintainability.

**[4] Nguyen, T.-T., Kawano, S., Shimada, A., Ogata, H., & Taniguchi, R.-i. (2019).** "Automatic Generation of Multiple-Choice Questions from Documents Using Deep Learning." *Proceedings of the 11th International Conference on Computer Supported Education (CSEDU)*, 1, 471–480. This paper presents a pipeline for automatically generating MCQ questions from text corpora using LSTM-based question generation and distractor selection. The major finding is that automatically generated questions approach human-authored quality on objective knowledge domains. The limitation is difficulty generating questions requiring multi-step reasoning. Prashikshan uses the Gemini AI API for question generation, which inherits the strengths of a large language model while delegating the complexity of question design to an external service.

**[5] Pardos, Z. A., & Heffernan, N. T. (2010).** "Navigating the Parameter Space of Bayesian Knowledge Tracing Models: Visualizations of the Convergence of the Expectation Maximization Algorithm." *International Journal of Artificial Intelligence in Education*, 20(2), 133–162. This influential paper in the Intelligent Tutoring System literature models student knowledge as a hidden Markov process, tracking skill mastery over repeated practice. The limitation for Prashikshan's context is that Knowledge Tracing requires repeated interactions per skill across time — a model better suited to drilling platforms than to periodic assessment engines. Prashikshan opts for a simpler assessment-then-tier approach that is more practical for a placement-preparation context.

**[6] Roy, S., Bhatt, C., & Soni, N. (2021).** "Resume Screening and Candidate Ranking using Machine Learning." *Proceedings of the 2021 International Conference on Artificial Intelligence and Smart Systems (ICAIS)*, IEEE. This paper describes an NLP pipeline for automated resume screening that extracts skills using Named Entity Recognition and ranks candidates by keyword overlap with job descriptions. The limitation is the reliance on keyword matching without semantic understanding, causing mismatches for synonymous skills. Prashikshan's resume parser uses a heuristic section splitter rather than NLP, which is computationally lightweight but handles the most common structured resume formats reliably.

**[7] Cheng, G., & Chau, J. (2016).** "Exploring the Relationships Between Learning Styles, Online Participation, Learning Achievement and Course Satisfaction." *British Journal of Educational Technology*, 47(6), 1114–1125. This study shows that students who receive timely, structured feedback on their progress are significantly more likely to complete online courses. The recommendation for platform designers is to surface progress indicators prominently and reward milestones visibly. Prashikshan implements this through the per-module watch-time progress ring, the overall progress bar, credit award notifications, and the skill mastery matrix on the student dashboard.

**[8] Hasan, M. M., Mia, M. J., Mia, M. S., & Islam, M. S. (2020).** "An Online Exam System with Anti-Cheating Mechanism." *International Journal of Computer Applications*, 975, 8887. This paper reviews anti-cheating mechanisms for online assessment including randomized question ordering, time limits, and behavioural monitoring. The finding most relevant to Prashikshan is that server-side answer validation is significantly more reliable than client-side validation. All answer evaluation in Prashikshan is performed on the backend, with no answer keys sent to the browser.

**[9] Polyzou, A., Nikolakopoulos, A. N., & Karypis, G. (2019).** "Scholars: A Graph-based Relational Learning Approach for Course Recommendation." *Proceedings of the 12th International Conference on Educational Data Mining (EDM)*. This paper proposes using graph-based collaborative filtering for course recommendation, achieving better coverage than content-based approaches. The limitation for a cold-start context is the need for sufficient enrollment history. Prashikshan's approach uses content-based features (skill gap, interest alignment, credit efficiency) which function without historical enrollment data.

**[10] Alharbi, A., & Platt, A. (2016).** "Exchanging Institutional e-Learning Courses: A Review of the Most Prominent Challenges." *International Journal of Advanced Computer Science and Applications*, 7(6), 362–367. This review identifies interoperability, authentication, and content rights management as the dominant technical barriers in inter-institutional LMS deployment. Prashikshan's design acknowledges these constraints by limiting video content to embedded YouTube playback, thereby avoiding content licensing issues entirely.

## 2.2 Comparative Analysis of Existing Research

| Ref | Paper | Methodology | Input | Contribution | Limitation |
|-----|-------|------------|-------|-------------|-----------|
| [1] | Dabbagh & Kitsantas (2012) | Conceptual / survey | LMS interaction logs | Personal learning environment framework | No formal credit integration |
| [2] | Klašnja-Milićević et al. (2011) | Hybrid CF + CBF | Student profiles, course metadata | Personalized e-learning paths | Cold-start problem |
| [3] | Chen (2008) | Bayesian network | Learner knowledge states | Adaptive learning path guidance | Complex prerequisite modelling |
| [4] | Nguyen et al. (2019) | LSTM-based NLP | Text corpora | Automatic MCQ generation | Weak on multi-step reasoning |
| [5] | Pardos & Heffernan (2010) | Bayesian Knowledge Tracing | Repeated skill interactions | Student mastery modelling | Requires repeated practice data |
| [6] | Roy et al. (2021) | NLP / NER | Resume text | Automated resume screening | Keyword-only, no semantics |
| [7] | Cheng & Chau (2016) | Empirical study | Participation logs | Progress feedback improves completion | Platform-specific findings |
| [8] | Hasan et al. (2020) | System design | Online exam interactions | Anti-cheating via server validation | Limited to MCQ contexts |
| [9] | Polyzou et al. (2019) | Graph-based CF | Enrollment history | Course recommendation | Cold-start limitation |
| [10] | Alharbi & Platt (2016) | Literature review | LMS deployment records | Interoperability challenges | No implementation proposed |

## 2.3 Research Gap

The reviewed literature reveals several persistent gaps. No existing system combines all five of the following within a single platform: (1) automated skill assessment with AI-generated questions, (2) adaptive course recommendation based on the assessed skill profile, (3) structured video-based learning with server-enforced completion tracking, (4) verified internship coordination with milestone-based progress, and (5) a formal NEP-aligned credit ledger that aggregates achievements from all these activities. Most e-learning platforms address one or two of these dimensions in isolation. Resume parsing research is predominantly NLP-focused and computationally intensive, while Prashikshan demonstrates that a heuristic rule-based approach is sufficient for the structured resume formats that students produce. The absence of multi-role platforms that simultaneously serve students, employers, and institutional administrators — in a single codebase deployable by a college without external vendor dependency — is the gap that Prashikshan directly addresses.

## 2.4 Summary

The literature survey confirms both the importance of the problem Prashikshan addresses and the adequacy of its technical approach. Cold-start recommendations are handled through assessment-first onboarding. AI-generated quizzes leverage large language model capabilities without requiring custom model training. Server-side progress validation follows best practices identified in anti-cheating research. The weighted recommendation algorithm is interpretable and maintainable, drawing inspiration from hybrid recommendation research while remaining practical for the institutional context. These design choices, grounded in prior work, form the foundation for the system described in the following chapters.

---

# CHAPTER 3: SYSTEM OVERVIEW AND REQUIREMENTS

## 3.1 System Overview

Prashikshan is a web-based, role-aware, NEP 2020-aligned career pathway platform. Its central purpose is to create a continuous, verifiable pathway from skill identification through structured learning to professional placement, with every significant milestone recorded as a formal academic credit. The platform serves three user roles: students, industry partners, and institutional coordinators. Each role has a distinct workspace, a distinct set of capabilities, and a distinct view of the shared data.

For students, the platform provides: skill assessment with AI-generated quizzes, a personalized dashboard with skill mastery matrix and credit balance, adaptive course recommendations, an interactive learning player with video tracking and completion certificates, an internship portal with skill-matched opportunity listings, a resume builder with PDF parser and PDF generator, and a downloadable progress report. For industry partners, the platform provides: internship submission, coordinator verification, applicant review with resume and progress report download, milestone tracking, and final grade and credit award. For coordinators, the platform provides: partner verification, internship publication, and activity monitoring across all students and partners.

The platform operates as a single-page React application communicating with a Node.js REST API backed by MongoDB Atlas. The entire system is deployable as a single Docker container, requiring no external infrastructure beyond a MongoDB connection string and a set of API keys.

## 3.2 Problem Definition

The specific problem that Prashikshan addresses is the absence of a unified, verifiable, and automated career readiness infrastructure within Indian engineering institutions. The existing approach relies on disconnected tools: a placement cell spreadsheet for tracking students, a separate LMS for courses, ad-hoc WhatsApp or email communication for internship coordination, and manually produced and unverified certificates. This fragmentation produces three concrete harms: students cannot demonstrate their actual skill progression in a verifiable format, employers cannot efficiently identify candidates with specific, proven competencies, and institutions cannot systematically track their students' learning outcomes to satisfy NEP 2020 outcome-based education requirements.

The technical challenge is to build a system that is simultaneously: multi-role with strict access control, capable of real-time assessment evaluation, able to maintain persistent credit records with no deletion, integrated with external AI APIs while keeping those API keys server-side, deployable by a resource-constrained institution, and usable without extensive training by students who may have limited digital literacy.

## 3.3 System Requirements

### 3.3.1 Functional Requirements

| Req ID | Functional Requirement | Description | Module |
|--------|----------------------|-------------|--------|
| FR-01 | The system SHALL allow students to register with college name, branch, year, CGPA, college email, and contact number | Collect full academic profile at registration | Authentication |
| FR-02 | The system SHALL allow partners to register with organization name and await coordinator verification | Partner onboarding with approval gate | Authentication |
| FR-03 | The system SHALL authenticate users via email and password, issuing a signed JWT valid for seven days | Secure session management | Authentication |
| FR-04 | The system SHALL allow students to select up to seven skills and generate a five-question MCQ quiz per selected skill using Gemini AI | AI-driven assessment engine | Assessment |
| FR-05 | The system SHALL classify each assessed skill into Beginner, Intermediate, or Legend using a three-tier Random Forest Classifier | Skill proficiency classification | Assessment |
| FR-06 | The system SHALL persist the assessed skill profile on the student's account and update it on each reassessment | Persistent skill tracking | Assessment |
| FR-07 | The system SHALL recommend courses ranked by a weighted combination of skill-gap fit (45%), interest alignment (35%), and credit efficiency (20%) | Adaptive recommendation | Courses |
| FR-08 | The system SHALL provide curated YouTube video modules for each course and allow dynamic YouTube search within the learning player | Video-based learning | Courses |
| FR-09 | The system SHALL track video watch progress via YouTube IFrame postMessage events and require ≥90% watch time before marking a module complete | Anti-skip enforcement | Courses |
| FR-10 | The system SHALL award NEP credits to the student's credit ledger upon completing all required course modules | Credit accounting | Courses |
| FR-11 | The system SHALL generate a signed PDF certificate with QR code and store it server-side upon student passing the course completion quiz | Certificate issuance | Courses |
| FR-12 | The system SHALL allow students to upload PDF or DOCX resumes, parse them into structured fields, and store the parsed data | Resume upload and parsing | Resume Builder |
| FR-13 | The system SHALL allow students to edit all resume fields and download an ATS-friendly PDF resume | Resume editing and export | Resume Builder |
| FR-14 | The system SHALL allow students to browse published, verified, non-expired internships with skill-match scoring | Internship discovery | Internships |
| FR-15 | The system SHALL allow assessed students to apply for internships by attaching a resume and optional progress report | Internship application | Internships |
| FR-16 | The system SHALL allow partners to review applications, download attached documents, and advance the application through a defined status workflow | Application management | Partner Workspace |
| FR-17 | The system SHALL generate a personalized PDF progress report on demand, containing completed courses, ongoing courses, assessments, accepted internships, and certificates | Progress reporting | Report |
| FR-18 | The system SHALL provide a public certificate verification endpoint that returns certificate validity, student name, course, and issue date | Public verification | Certificates |
| FR-19 | The system SHALL provide coordinators with the ability to verify partners, publish internships, and monitor platform activity | Administrative oversight | Coordinator |
| FR-20 | The system SHALL provide a Daily Revision quiz with five questions based on the student's assessed skills, awarding 0.1 credits per completion | Daily learning reinforcement | Assessment |

### 3.3.2 Non-Functional Requirements

| Req ID | Non-Functional Requirement | Description |
|--------|---------------------------|-------------|
| NFR-01 | The system SHALL respond to all API requests within three seconds under normal network conditions | Performance |
| NFR-02 | The system SHALL store passwords using scrypt with a random salt and SHALL NOT store plaintext passwords | Security |
| NFR-03 | The system SHALL validate all JWT tokens server-side using HMAC-SHA256 and reject expired or tampered tokens | Security |
| NFR-04 | The system SHALL enforce role-based access control at every protected API endpoint | Security |
| NFR-05 | The system SHALL keep all third-party API keys on the server and SHALL NOT expose them in client-side code or HTTP responses | Security |
| NFR-06 | The system SHALL maintain credit records as append-only entries with no deletion route | Data Integrity |
| NFR-07 | The system SHALL be deployable as a single Docker container requiring only MongoDB URI and JWT secret as external dependencies | Deployability |
| NFR-08 | The system SHALL function correctly on Chrome, Firefox, and Safari at screen widths from 375px to 1920px | Compatibility |
| NFR-09 | The system SHALL validate all file uploads for MIME type and size, rejecting files exceeding 5 MB or of disallowed types | Reliability |
| NFR-10 | The system SHALL fall back to an in-memory MongoDB instance when no MONGO_URI is provided, enabling zero-configuration local development | Availability |

## 3.4 System Development Life Cycle (SDLC)

### 3.4.1 SDLC Model Adopted

Prashikshan was developed following an **Incremental Iterative** model, which is a variation of the Agile philosophy suited to a team of four students working on a relatively well-scoped problem over a fixed academic year. The model was chosen because the platform's requirements, while extensive, were well-understood from the outset from the institutional brief and NEP 2020 framework. This allowed the team to plan all modules upfront but implement and test them incrementally, with each increment delivering a working slice of the system.

The model differs from pure Agile in that formal sprint ceremonies were not used. Instead, the team followed a weekly milestone structure, completing one major module per increment and conducting peer review before integrating each module. This kept the codebase clean and the team focused without the overhead of formal sprint planning for a four-person group.

### 3.4.2 SDLC Phases

The development followed these phases:

1. **Requirement Analysis:** Understanding institutional constraints, NEP 2020 credit framework, user roles, and technical requirements.
2. **Planning:** Task allocation across team members, timeline creation, technology selection, and API procurement.
3. **System Design:** Architecture design, database schema design, API contract definition, and UI wireframing.
4. **Implementation:** Module-by-module coding of frontend, backend, ML component, and services.
5. **Integration:** Connecting frontend to backend APIs, integrating external services, and resolving inter-module dependencies.
6. **Testing:** Functional testing of all user flows, boundary testing, and cross-browser testing.
7. **Deployment:** Docker containerization, environment configuration, and MongoDB Atlas setup.
8. **Maintenance:** Bug fixes, security patches, and documentation completion.

## 3.5 SDLC Phase-wise Implementation

### 3.5.1 Requirement Analysis and Planning

The requirement analysis phase involved three activities: reviewing the official NEP 2020 implementation guidelines to understand the credit framework, interviewing the project guide to understand institutional constraints and priorities, and analyzing existing placement management tools to identify gaps. The team identified twenty functional requirements and ten non-functional requirements, documented in Section 3.3.

**Task allocation across team members:**

| Member | Primary Responsibilities |
|--------|------------------------|
| Member 1 | Backend API, authentication, database schema, ML integration |
| Member 2 | Frontend — Dashboard, Assessment, Courses pages |
| Member 3 | Frontend — Internships, Partner Dashboard, Coordinator Dashboard |
| Member 4 | Resume Builder, Report generation, Certificate service, Testing |

**Project Milestones:**

| Milestone | Description | Target Period |
|-----------|-------------|--------------|
| M1 | Authentication, User model, Role routing | Month 1 |
| M2 | Assessment engine, Gemini integration, ML classifier | Month 2 |
| M3 | Course catalogue, Recommendation algorithm, Learning player | Month 3 |
| M4 | Internship module, Application workflow | Month 4 |
| M5 | Resume Builder, PDF parser, PDF generator | Month 5 |
| M6 | Certificates, Credit ledger, Progress report | Month 6 |
| M7 | Integration testing, Bug fixes, Deployment | Month 7 |
| M8 | Documentation, Final testing, Report preparation | Month 8 |

**Budget Estimation:**

| Item | Type | Estimated Cost (INR) |
|------|------|---------------------|
| MongoDB Atlas (M0 free tier) | Cloud Database | 0 (Free) |
| Google Gemini API (free quota) | AI API | 0 (Free quota) |
| YouTube Data API v3 (free quota) | Video API | 0 (Free quota) |
| Node.js, React, all npm packages | Software | 0 (Open source) |
| Development laptops (team-owned) | Hardware | 0 (Existing) |
| Internet connectivity | Infrastructure | ~2,400 (8 months × 300/month) |
| Domain / Hosting (optional, for deployment demo) | Cloud Hosting | ~1,200 (estimated) |
| **Total Estimated Cost** | | **~3,600 INR** |

**Gantt Chart (Mermaid):**

```mermaid
gantt
    title Prashikshan Project Timeline 2026–2027
    dateFormat  YYYY-MM
    section Phase 1 – Analysis
    Requirement gathering     :done, 2026-07, 2026-07
    Literature survey         :done, 2026-07, 2026-08
    section Phase 2 – Design
    System architecture       :done, 2026-08, 2026-08
    DB schema and API design  :done, 2026-08, 2026-09
    section Phase 3 – Implementation
    Auth and User module      :done, 2026-09, 2026-09
    Assessment and ML module  :done, 2026-09, 2026-10
    Courses and Recommendation:done, 2026-10, 2026-11
    Internship module         :done, 2026-11, 2026-11
    Resume Builder            :done, 2026-11, 2026-12
    Certificates and Reports  :done, 2026-12, 2027-01
    section Phase 4 – Testing
    Integration testing       :done, 2027-01, 2027-02
    Bug fixes                 :done, 2027-02, 2027-02
    section Phase 5 – Deployment
    Docker deployment         :done, 2027-02, 2027-03
    section Phase 6 – Documentation
    Report preparation        :done, 2027-03, 2027-04
```

**Use Case Diagram (Mermaid):**

```mermaid
graph TD
    Student((Student))
    Partner((Partner))
    Coordinator((Coordinator))
    Public((Public))

    Student --> UC1[Register / Login]
    Student --> UC2[Take Skill Assessment]
    Student --> UC3[View Dashboard]
    Student --> UC4[Browse and Enrol in Courses]
    Student --> UC5[Watch Course Videos]
    Student --> UC6[Take Course Quiz]
    Student --> UC7[Browse Internships]
    Student --> UC8[Apply for Internship]
    Student --> UC9[Build and Download Resume]
    Student --> UC10[Download Progress Report]
    Student --> UC11[View Certificates]

    Partner --> UC1
    Partner --> UC12[Setup Profile]
    Partner --> UC13[Submit Internship]
    Partner --> UC14[Review Applications]
    Partner --> UC15[Download Resume and Report]
    Partner --> UC16[Advance Application Status]
    Partner --> UC17[Award Grade and Credits]

    Coordinator --> UC1
    Coordinator --> UC18[Verify Partners]
    Coordinator --> UC19[Publish Internships]
    Coordinator --> UC20[Monitor Activity]

    Public --> UC21[Verify Certificate by ID]
```

**Sequence Diagram — Student Assessment Flow:**

```mermaid
sequenceDiagram
    participant S as Student Browser
    participant FE as React Frontend
    participant BE as Express API
    participant Gemini as Gemini AI API
    participant ML as ML Service
    participant DB as MongoDB

    S->>FE: Select skills and click Start
    FE->>BE: POST /api/assessments/start {skills}
    BE->>Gemini: Generate 5 MCQs per skill
    Gemini-->>BE: JSON quiz questions
    BE->>DB: Save Assessment document
    BE-->>FE: Assessment ID + questions
    FE-->>S: Render quiz
    S->>FE: Submit answers
    FE->>BE: POST /api/assessments/:id/submit {answers}
    BE->>BE: Score answers, compute percentages
    BE->>ML: POST /predict {skill scores}
    ML-->>BE: Proficiency levels per skill
    BE->>DB: Update Assessment.results
    BE->>DB: Update User.skillProfile
    BE->>DB: Append credit record
    BE-->>FE: Results with levels and credits
    FE-->>S: Display results screen
```

**Activity Diagram — Course Completion:**

```mermaid
flowchart TD
    A([Student opens course]) --> B{Already enrolled?}
    B -- No --> C[Enrol in course]
    B -- Yes --> D[Open Learning Player]
    C --> D
    D --> E[Select video from Modules tab]
    E --> F[Video loads in iframe]
    F --> G{Watch >= 90%?}
    G -- No --> F
    G -- Yes --> H[Backend marks module complete]
    H --> I{All modules done?}
    I -- No --> E
    I -- Yes --> J[Credits awarded to ledger]
    J --> K[Take course completion quiz]
    K --> L{Quiz score >= passing threshold?}
    L -- No --> M[Retry quiz]
    M --> K
    L -- Yes --> N[PDF certificate generated]
    N --> O[Certificate stored server-side]
    O --> P([Student downloads certificate])
```

**State Diagram — Application Status:**

```mermaid
stateDiagram-v2
    [*] --> Applied: Student submits application
    Applied --> Shortlisted: Partner opens application
    Shortlisted --> Interview: Partner schedules interview
    Shortlisted --> Rejected: Partner rejects
    Interview --> Offered: Partner makes offer
    Interview --> Rejected: Partner rejects
    Offered --> Accepted: Student accepts
    Accepted --> InProgress: Internship begins
    InProgress --> Completed: Partner marks complete
    Completed --> [*]: Credits awarded to student
    Rejected --> [*]
```

**Deployment Diagram:**

```mermaid
graph TD
    Browser[Student/Partner/Coordinator Browser]
    Browser -->|HTTPS| DockerContainer

    subgraph DockerContainer[Docker Container – Port 5000]
        React[React SPA – Static Files]
        Express[Express 5 API – Node.js 22]
        React -->|Served by| Express
    end

    Express -->|Mongoose| MongoDB[(MongoDB Atlas – Cloud)]
    Express -->|HTTPS fetch| GeminiAPI[Google Gemini AI API]
    Express -->|HTTPS fetch| YouTubeAPI[YouTube Data API v3]
    Express -->|HTTP POST| MLService[Python Flask ML Service – Port 8000]
    Express -->|Local filesystem| Certs[/server/certs/ – PDF Certificates]
```

### 3.5.2 System Design

The overall design of Prashikshan follows a strict separation between the presentation layer (React SPA), the business logic layer (Express API), and the data layer (MongoDB). No business logic runs in the browser — all authorization checks, data validation, scoring, credit computation, and file generation happen server-side. This architecture was chosen to ensure that client-side manipulation cannot compromise the academic record.

The database design uses MongoDB documents with Mongoose schemas. The User document embeds the skill profile and credit ledger as subdocument arrays, making reads for the dashboard a single query. The Enrollment, Assessment, Application, and Certificate collections reference the User by ObjectId, allowing independent querying without expensive joins.

### 3.5.3 Implementation and Integration

Each major module was implemented as a separate backend route file and a corresponding set of React page components. The modules communicate through the REST API — no direct database access occurs from the frontend. External API integrations are encapsulated in service files: `geminiService.js` for Gemini AI, `youtubeService.js` for the YouTube Data API and curated library, `mlClient.js` for the Flask ML service, `certificateService.js` for pdfkit-based PDF generation, and `resumeParser.js` for the PDF/DOCX extraction pipeline.

### 3.5.4 Testing and Validation

The testing approach used functional testing for each user role, covering normal workflows and known boundary and error cases. The backend includes a test suite using Node.js built-in test runner (`node --test`). The frontend build validation uses ESLint and Vite production build checks to catch compilation errors. Full test case details are provided in Chapter 6.

### 3.5.5 Deployment and Maintenance

The application is containerized using the included Dockerfile, which builds the React application and copies the dist output into the Express server's static serving path. A single `docker run` command with the required environment variables starts the complete application. MongoDB Atlas provides managed database hosting with automatic backups. Full deployment instructions appear in Chapter 7.

## 3.6 Project Constraints and Assumptions

**Hardware constraints:** The team used personal development laptops (Intel Core i5/i7, 8–16 GB RAM, running Windows 11 or macOS). No dedicated server hardware was used during development.

**API quota constraints:** The Gemini AI API and YouTube Data API v3 operate under daily quota limits. The platform implements in-process response caching (10-minute TTL for YouTube search results) and server-side error handling to degrade gracefully when quotas are reached.

**ML service availability:** The Python Flask ML service must be started separately. When it is unavailable, the Node.js backend falls back to a rule-based tier classifier with identical thresholds.

**MongoDB dependency:** A MongoDB Atlas connection string is required for production. For local development, the application starts an in-memory MongoDB instance automatically.

**Network dependency:** Resume PDF/DOCX parsing, AI quiz generation, YouTube search, and certificate QR code generation all require internet access.

---

# CHAPTER 4: SYSTEM ARCHITECTURE AND HIGH-LEVEL DESIGN

## 4.1 Overall System Architecture

Prashikshan follows a **three-tier client-server architecture** with a React SPA frontend, a Node.js Express REST API middleware tier, and MongoDB as the data tier. This maps closely to the Model-View-Controller pattern at the application level, where React components constitute the View, Express route handlers constitute the Controller, and Mongoose models constitute the Model.

The architecture has the following layers:

**Presentation Layer (React 19 + Vite 8):** A single-page application served as static assets from the Express server in production. The SPA uses React Router 7 for client-side navigation and a custom CSS design system for consistent styling. All API communication uses a centralized `api()` utility function that attaches the JWT bearer token automatically. No business logic, validation, or scoring runs in this layer.

**API Gateway Layer (Express 5 + Node.js 22):** A RESTful API server that handles authentication, authorization, request validation, business logic, external API orchestration, file processing, and PDF generation. The server uses a single `express.json()` body parser limited to 200 KB for JSON requests, and Multer for multipart file uploads. CORS is configured to allow only the registered client origins. The API is organized into route modules: `authRoutes`, `assessmentRoutes`, `courseRoutes`, `internshipRoutes`, `resumeRoutes`, `reportRoutes`, `certificateRoutes`, `coordinatorRoutes`, and `studentRoutes`.

**Data Layer (MongoDB 7 + Mongoose 9):** A document-oriented database schema using nine primary collections: User, Assessment, Enrollment, Course, Internship, Application, Certificate, DailyRevision, and Resume. The schema design embeds frequently co-accessed data (skillProfile, credits within User) and references loosely coupled entities (Enrollment references User and Course by ObjectId).

**External Services:** Four external services integrate with the API layer: Google Gemini AI API for quiz generation and (future) career objective improvement, YouTube Data API v3 for dynamic video search, Python Flask ML service for skill tier classification, and MongoDB Atlas for cloud database hosting.

## 4.2 System Component Design

### 4.2.1 Authentication and Authorization Component

**Purpose:** Manages all user identity, session, and access control operations.

**Input:** Registration form data or login credentials (email, password).

**Processing:** On registration, validates inputs, hashes the password with `crypto.scrypt` and a 16-byte random salt, creates the User document, and returns a signed JWT. On login, retrieves the user, verifies the password using `crypto.timingSafeEqual`, and returns a fresh JWT. The token payload contains `{ sub: userId, role, exp }` and is signed with HMAC-SHA256 using the `JWT_SECRET` environment variable. The `requireAuth` middleware verifies the token on every protected request and attaches `req.auth` for downstream use. The `allowRoles()` middleware factory enforces role-based access control.

**Output:** JWT token and public user object (password hash excluded via Mongoose toJSON transform).

**Technologies:** Node.js crypto module, Mongoose, Express middleware.

### 4.2.2 Skill Assessment Component

**Input:** Selected skill names (up to 7) and difficulty level.

**Processing:** For each skill, calls `generateQuizForSkills()` in `geminiService.js`, which makes a single Gemini API call requesting five MCQs for all selected skills simultaneously. After submission, scores each answer, computes a percentage per skill, normalises to 0.0–1.0, calls the ML service (`mlClient.js`), and updates the User's `skillProfile` array. Credits are appended to `user.credits` with `sourceType: 'assessment'`.

**Output:** Assessment results with per-skill scores, percentages, and proficiency levels. One NEP credit awarded per assessment.

**Technologies:** Gemini AI API (gemini-3.8-flash), scikit-learn Random Forest (via Flask), MongoDB.

### 4.2.3 Course Recommendation Component

**Input:** Student's skill profile, registered interests, enrollment history, latest assessment results.

**Processing:** Two parallel recommendation pipelines. The `/recommended` endpoint scores all published courses using the weighted formula:

`rankScore = (gapSum × 0.45) + (intAlign × 0.35) + (creditEff × 0.20)`

where `gapSum` is computed from a lookup table mapping (student level, course level) pairs to scores, `intAlign` is the fraction of course skills matching the student's interests, and `creditEff` is `(credits/hours) × 500` capped at 100. The `/assessment-recommendations` endpoint matches courses directly by skill name and proficiency level from the latest assessment, with adjacent-level fallback.

**Output:** Ranked list of courses with match score and explainability tag.

### 4.2.4 Learning Module Component

**Input:** Enrolled course ID, video watch events from YouTube IFrame postMessage.

**Processing:** The backend serves curated video lists (or YouTube search results) for each course. The IFrame player emits `infoDelivery` events containing `currentTime` and `duration`. The frontend polls these every two seconds and calls `POST /enrollments/:id/track-video` when `currentTime/duration ≥ 0.90`. The backend validates: (1) enrollment ownership, (2) video belongs to the course, (3) watch time satisfies the 90% gate. When all required modules are watched, enrollment status becomes 'completed' and credits are awarded.

**Output:** Per-module completion status, overall progress percentage, credit award on course completion.

### 4.2.5 Resume Builder Component

**Input:** Uploaded PDF or DOCX buffer.

**Processing:** `resumeParser.js` extracts raw text using `pdf-parse` or `mammoth`, then runs `splitSections()` — a heuristic line-by-line section classifier using 10 compiled regex patterns for section headings (contact, objective, summary, education, skills, projects, experience, certifications, achievements). Each section's text is passed to a dedicated extractor function that parses structured fields. Skills are extracted as either a flat list or categorized `{ category, items[] }` pairs. The parsed result is upserted into the Resume collection.

**Output:** Structured resume document with personal info, summary, education, skills, skillCategories, projects, experience, certifications, achievements.

### 4.2.6 Internship Coordination Component

**Input:** Partner-submitted internship listings, student applications with resume/report attachments.

**Processing:** Partners submit internships via `POST /api/internships`. Coordinators review and publish via `PATCH`. Students apply via `POST /api/internships/:id/apply` using `multer.fields()` for the resume (required) and progress report (optional). Partners advance applications through the status workflow: `applied → shortlisted → interview → offered → accepted → in-progress → completed`. On completion, the partner can award a grade and the backend appends an internship credit.

**Output:** Published internship listings, application documents, structured application timeline, credit award on completion.

### 4.2.7 Certificate Service Component

**Input:** Student name, course title/code/credits, enrollment document, base URL.

**Processing:** `certificateService.js` generates a unique certificate ID (`CERT-YYYY-XXXXXXX`), creates a QR code buffer pointing to the public verification URL, builds an A4 landscape PDF using pdfkit with the institution's colour palette and branding, saves the PDF to `server/certs/`, creates a Certificate document in MongoDB, and updates the enrollment's `certificateId` field.

**Output:** Saved PDF file, Certificate MongoDB document, public verification URL.

## 4.3 Data Flow and System Interaction

The primary data flow for the student assessment and recommendation pathway is:

1. Student selects skills → Frontend posts to `/api/assessments/start` with skill array
2. Backend calls Gemini AI → receives MCQ JSON → creates Assessment document → returns question array to frontend
3. Student answers questions → Frontend posts to `/api/assessments/:id/submit` with answer map
4. Backend scores answers → posts to ML service → receives proficiency levels → updates User.skillProfile → appends credit → saves Assessment
5. Frontend fetches `/api/courses/recommended` → Backend computes weighted scores for all courses against updated profile → returns ranked list
6. Student enrols in course → Backend creates Enrollment document → returns populated enrollment
7. Student watches videos → Frontend sends postMessage events → Backend validates 90% watch → marks modules complete → awards credits on completion → generates certificate on quiz pass

**Data Flow Diagram – Level 0:**

```mermaid
graph LR
    Student([Student]) -->|Skills, Answers, Resume, Application| System[PRASHIKSHAN]
    Partner([Partner]) -->|Internship listing, Application review| System
    Coordinator([Coordinator]) -->|Verification, Publication| System
    System -->|Assessment results, Courses, Credits, Certificates, Report| Student
    System -->|Applicant profiles, Reports| Partner
    System -->|Platform metrics| Coordinator
    System <-->|Quiz generation| Gemini[Gemini AI API]
    System <-->|Video search| YouTube[YouTube Data API]
    System <-->|Skill levels| MLService[ML Service]
```

## 4.4 Technology Stack

| Layer | Technology | Version | Justification |
|-------|-----------|---------|--------------|
| Frontend | React | 19.2.4 | Declarative UI with hooks; large ecosystem; CSR suitable for dashboard-heavy SPA |
| Frontend bundler | Vite | 8.0.3 | Fast HMR, optimized production builds, ESM-first |
| Routing | React Router | 7.14.0 | Client-side navigation with protected routes |
| Styling | Custom CSS | — | No UI library dependency; full control over design system |
| Backend runtime | Node.js | 22.20.0 | Native fetch API, built-in test runner, modern async/await |
| Backend framework | Express | 5.2.1 | Mature REST API framework; async error propagation in v5 |
| Database | MongoDB | 7.1.1 | Document model suits flexible resume/skill data; Atlas provides hosted service |
| ODM | Mongoose | 9.4.1 | Schema validation, virtuals, middleware hooks |
| Authentication | Custom JWT (Node crypto) | — | No external auth library; full control; crypto.scrypt for passwords |
| AI/Quiz | Gemini AI API | gemini-3.8-flash | Cloud LLM for MCQ generation; no self-training required |
| Video API | YouTube Data API v3 | — | Dynamic video search; large educational content index |
| PDF generation | pdfkit | 0.15.1 | Server-side PDF construction; used for certificates and reports |
| PDF parsing | pdf-parse | 1.1.1 | Extract text from uploaded PDF resumes |
| DOCX parsing | mammoth | 1.8.0 | Extract text from uploaded DOCX resumes |
| File upload | multer | 1.4.5-lts.1 | Multipart form parsing with memory storage |
| QR code | qrcode | 1.5.4 | Certificate verification QR code generation |
| ML framework | scikit-learn | 1.3.0 | Random Forest Classifier for skill tier prediction |
| ML serving | Flask | — | Lightweight Python HTTP server for model inference |
| Containerization | Docker | — | Single-container deployment; reproducible environment |
| Cloud database | MongoDB Atlas | M0 (free) | Managed hosting; automatic backups |

## 4.5 Tools and Technologies

| Tool | Version | Purpose |
|------|---------|---------|
| Node.js | 22.20.0 | Backend runtime |
| npm | 10.x | Package management |
| Git | 2.x | Version control |
| VS Code | 1.9x | IDE |
| Postman | — | API testing |
| Docker Desktop | — | Container build and local deployment |
| MongoDB Compass | — | Database inspection |
| Python | 3.11.9 | ML training and serving |
| joblib | — | Model serialization |
| pandas | — | Training data preparation |

---

# CHAPTER 5: LOW-LEVEL DESIGN

## 5.1 Detailed Design Models

### 5.1.1 Class Diagram (Primary MongoDB Schemas)

```mermaid
classDiagram
    class User {
        +String name
        +String email
        +String passwordHash
        +String role
        +SkillProfile[] skillProfile
        +CreditRecord[] credits
        +Boolean isAssessed
        +String collegeName
        +String branch
        +Number cgpa
        +register()
        +login()
        +updateSkillProfile()
        +appendCredit()
    }
    class Assessment {
        +ObjectId student
        +Question[] questions
        +Result[] results
        +String status
        +Date expiresAt
        +Date completedAt
        +score()
        +complete()
    }
    class Enrollment {
        +ObjectId student
        +ObjectId course
        +Number progress
        +String status
        +WatchedVideo[] watchedVideos
        +String certificateId
        +trackVideo()
        +complete()
    }
    class Course {
        +String code
        +String title
        +String[] skills
        +String level
        +Number hours
        +Number credits
        +Video[] videos
        +Number quizPassingScore
    }
    class Internship {
        +String title
        +String organization
        +String[] skills
        +String status
        +Boolean verified
        +Date deadline
    }
    class Application {
        +ObjectId internship
        +ObjectId student
        +Buffer resumeData
        +Buffer progressReportData
        +String status
        +Timeline[] timeline
        +advance()
    }
    class Certificate {
        +String certificateId
        +ObjectId student
        +ObjectId course
        +Date issuedAt
        +String pdfUrl
        +verify()
    }
    class Resume {
        +ObjectId student
        +Personal personal
        +String summary
        +Education[] education
        +SkillCategory[] skillCategories
        +Project[] projects
    }

    User "1" --> "0..*" Assessment : takes
    User "1" --> "0..*" Enrollment : has
    User "1" --> "0..*" Application : submits
    User "1" --> "0..*" Certificate : earns
    User "1" --> "0..1" Resume : owns
    Enrollment "0..*" --> "1" Course : references
    Application "0..*" --> "1" Internship : references
    Certificate "0..*" --> "1" Course : for
```

### 5.1.2 Component Diagram

```mermaid
graph TD
    subgraph Frontend[React Frontend]
        Auth[Auth Pages]
        StudentWS[Student Workspace]
        PartnerWS[Partner Dashboard]
        CoordWS[Coordinator Dashboard]
        APIUtil[api.js utility]
    end

    subgraph Backend[Express API]
        AuthR[authRoutes]
        AssR[assessmentRoutes]
        CrsR[courseRoutes]
        IntR[internshipRoutes]
        ResR[resumeRoutes]
        RepR[reportRoutes]
        CertR[certificateRoutes]
        CoordR[coordinatorRoutes]
    end

    subgraph Services[Backend Services]
        GemSvc[geminiService.js]
        YTSvc[youtubeService.js]
        MLSvc[mlClient.js]
        CertSvc[certificateService.js]
        ParseSvc[resumeParser.js]
        SeedSvc[seedData.js]
    end

    subgraph External[External]
        GemAPI[Gemini AI API]
        YTAPI[YouTube Data API]
        MLFlask[Flask ML Service]
        Atlas[MongoDB Atlas]
    end

    Frontend --> Backend
    Backend --> Services
    GemSvc --> GemAPI
    YTSvc --> YTAPI
    MLSvc --> MLFlask
    Backend --> Atlas
```

## 5.2 Algorithm Design

### 5.2.1 Course Recommendation Algorithm

**Purpose:** Rank all published courses for a given student by relevance.

**Input:** Student's skill profile (Map of skill → {level, score}), interests array, enrollment ID set, all published courses.

**Output:** Courses sorted by descending `rankScore`, each annotated with `explainabilityTag`.

**Working Principle:** For each course, three scores are computed independently and combined as a weighted sum.

**GapSum Computation:**

```
For each skill in course.skills:
  studentLevel = skillProfile.get(skill)?.level || 'beginner'
  courseLevel  = normalise(course.level)        // 'legend' maps to 'advanced'
  gapPoints    = GAP_TABLE[studentLevel][courseLevel]
gapSum = mean(gapPoints across all course skills)
```

The `GAP_TABLE` is a 3×3 lookup:

| Student ↓ / Course → | beginner | intermediate | advanced |
|----------------------|---------|-------------|---------|
| beginner | 100 | 55 | 15 |
| intermediate | 60 | 100 | 45 |
| legend | 10 | 50 | 100 |

**Interest Alignment:**

```
intAlign = (count of course skills matching student interests / total course skills) × 100
```

**Credit Efficiency:**

```
creditEff = min(100, (credits / hours) × 500)
```

**Final Score:**

```
rankScore = round(gapSum × 0.45 + intAlign × 0.35 + creditEff × 0.20)
            + latestPenalty   // -40 if all skills are in latest assessment
```

**Time Complexity:** O(C × S) where C = number of courses, S = maximum skills per course.

### 5.2.2 Skill Tier Classification Algorithm (Random Forest)

**Purpose:** Classify a student's proficiency in each assessed skill into Beginner, Intermediate, or Legend.

**Input:** Normalised score map `{ skill: score }` where score ∈ [0.0, 1.0].

**Model:** RandomForestClassifier (n_estimators=100, random_state=42), trained on 1,000 synthetic student records.

**Training Data Generation:**

```python
for _ in range(1000):
    score = random.randint(0, 100) / 100.0
    label = 0 if score < 0.50 else (1 if score < 0.80 else 2)
```

**Label Encoding:** 0 = beginner, 1 = intermediate, 2 = legend.

**Inference (Node.js fallback when Flask unavailable):**

```javascript
function localFallbackTier(score) {
  if (score >= 80) return 'legend';
  if (score >= 50) return 'intermediate';
  return 'beginner';
}
```

**Features:** [javascript_score, react_score, python_score, nodejs_score] — four positional features.

**Note:** Since training labels are deterministically derived from the same thresholds as the fallback function, the Random Forest effectively replicates the threshold logic. Its primary value is extensibility — when real student performance data is available, the model can be retrained on genuine patterns.

### 5.2.3 Resume Parsing Algorithm

**Purpose:** Extract structured resume data from PDF or DOCX binary uploads.

**Input:** File buffer, MIME type.

**Output:** Structured object `{ personal, summary, education, skills, skillCategories, projects, experience, certifications, achievements }`.

**Algorithm:**

```
1. Extract raw text using pdf-parse (PDF) or mammoth (DOCX)
2. Split text into lines
3. For each line:
   a. Test against 10 compiled section heading regexes
   b. If match: flush current buffer as sections[currentSection], start new section
   c. If no match: append line to current buffer
4. Run dedicated extractor per section:
   - extractPersonal(): regex matching for email, phone, LinkedIn, GitHub
   - extractEducation(): block-based parser detecting institution, degree, year, grade
   - extractSkillCategories(): colon-separated "Category: skill1, skill2" detection
   - extractProjects(): bullet-separator-aware project block extractor
   - extractAchievements(): org-name + sub-bullet context-aware extractor
5. Return structured result with extractionNote
```

### 5.2.4 Certificate Generation Algorithm

**Input:** studentName, courseName, courseCode, credits, enrollmentDoc, baseUrl.

```
1. Generate unique certId: "CERT-" + year + "-" + randomBytes(3).toUpperCase()
2. Check DB uniqueness with retry loop (max 10 attempts)
3. Generate QR code PNG buffer from verifyUrl = baseUrl/verify/certId
4. Build A4 landscape PDF (841×595 pt) using pdfkit:
   a. Emerald header bar + gold accent stripe
   b. Institution name, certificate title, student name
   c. Course name, code, credits
   d. Issue date, certificate ID pill
   e. Signature line, footer bar with verify URL
   f. QR code image (bottom-right, 110×110 pt)
5. Write PDF to server/certs/certId.pdf
6. Create Certificate MongoDB document
7. Update enrollment.certificateId
8. Return Certificate document
```

## 5.3 Control Flow and Data Flow Design

**Internship Application Control Flow:**

```mermaid
flowchart TD
    A([Student clicks Apply]) --> B{User assessed?}
    B -- No --> C[Redirect to Assessment]
    B -- Yes --> D[Open application modal]
    D --> E[Attach resume - required]
    E --> F[Attach progress report - optional]
    F --> G[Enter cover letter - optional]
    G --> H[POST /api/internships/:id/apply]
    H --> I{Resume file present?}
    I -- No --> J[400 error response]
    I -- Yes --> K{Internship published and not expired?}
    K -- No --> L[404 error response]
    K -- Yes --> M[Save Application document with files]
    M --> N[200 response with application object]
    N --> O([Application appears in student tracker])
```

## 5.4 Traceability Matrix

| Req ID | Design Component | Algorithm / Model | Implementation Module |
|--------|-----------------|------------------|-----------------------|
| FR-01 | User schema (student fields) | Input validation | authRoutes.js |
| FR-02 | User schema (partner fields) | Invite code validation | authRoutes.js |
| FR-03 | JWT auth middleware | HMAC-SHA256, scrypt | lib/auth.js |
| FR-04 | Assessment component | Gemini prompt engineering | geminiService.js, assessmentRoutes.js |
| FR-05 | ML classifier | Random Forest | mlClient.js, ml/app.py |
| FR-06 | User.skillProfile subdocument | Upsert logic | assessmentRoutes.js |
| FR-07 | Recommendation engine | Weighted scoring (45/35/20) | courseRoutes.js |
| FR-08 | Learning player | curated library + YouTube search | youtubeService.js, courseRoutes.js |
| FR-09 | Track-video endpoint | 90% watch gate | courseRoutes.js, Courses.jsx |
| FR-10 | Credit ledger append | append-only push | courseRoutes.js |
| FR-11 | Certificate service | pdfkit + QR | certificateService.js, courseQuizRoutes.js |
| FR-12 | Resume parser | Heuristic section splitter | resumeParser.js, resumeRoutes.js |
| FR-13 | Resume builder + PDF export | pdfkit | resumeRoutes.js |
| FR-14 | Internship listing + match score | Skill overlap % | internshipRoutes.js |
| FR-15 | Application creation | multer.fields() | internshipRoutes.js |
| FR-16 | Application management | Status workflow | internshipRoutes.js, PartnerDashboard.jsx |
| FR-17 | Report generation | pdfkit multi-section | reportRoutes.js |
| FR-18 | Certificate verify endpoint | DB lookup + populate | certificateRoutes.js |
| FR-19 | Coordinator routes | requireAuth + allowRoles | coordinatorRoutes.js |
| FR-20 | Daily revision service | getMixedQuiz + credit 0.1 | assessmentRoutes.js |

---

# CHAPTER 6: TESTING AND VALIDATION

## 6.1 Test Setup Environment

| Configuration Item | Specification |
|-------------------|--------------|
| Development OS | Windows 11 |
| Node.js version | 22.20.0 |
| Browser | Google Chrome 125+, Firefox 126+ |
| Database | MongoDB Atlas M0 (cloud) |
| Backend URL | http://localhost:5000 |
| Frontend URL | http://localhost:5173 |
| Test framework | Node.js built-in test runner |
| API testing tool | Postman v11 |
| Python version | 3.11.9 |

## 6.2 Test Traceability Matrix

| Req ID | Test Case ID | Test Scenario | Method | Verification |
|--------|-------------|--------------|--------|-------------|
| FR-01 | TC-001 | Student registers with valid data | Functional | 201 response, user in DB |
| FR-01 | TC-002 | Student registers with missing branch | Negative | 400 error returned |
| FR-03 | TC-003 | Valid login returns JWT | Functional | Token in response |
| FR-03 | TC-004 | Invalid password rejected | Negative | 401 response |
| FR-04 | TC-005 | Assessment generates questions per skill | Functional | Questions array in response |
| FR-05 | TC-006 | Skill score >= 80 classified as Legend | Functional | level = 'legend' |
| FR-07 | TC-007 | Recommended courses sorted by score | Functional | courses[0].matchScore >= courses[1].matchScore |
| FR-09 | TC-008 | Video <90% watch time rejected | Negative | 400 Watch-time insufficient |
| FR-09 | TC-009 | Video >= 90% watch time accepted | Functional | watchedVideos updated |
| FR-10 | TC-010 | Credits awarded on course completion | Functional | user.credits has 'course' entry |
| FR-11 | TC-011 | Certificate PDF file created after quiz pass | Functional | File exists in /server/certs/ |
| FR-12 | TC-012 | PDF resume parsed to structured fields | Functional | personal.name non-empty |
| FR-14 | TC-013 | Skill-matched internship has matchScore > 0 | Functional | matchScore > 0 for matching skills |
| FR-15 | TC-014 | Application without resume rejected | Negative | 400 response |
| FR-16 | TC-015 | Partner downloads resume of own applicant | Functional | PDF bytes returned |
| NFR-02 | TC-016 | Password not stored in plaintext | Security | passwordHash contains ':' separator |
| NFR-05 | TC-017 | YOUTUBE_API_KEY absent from client bundle | Security | Grep finds no 'AIzaSy' in bundle |

## 6.3 Test Procedures and Test Cases

**TC-001: Student Registration – Valid Input**

| Field | Value |
|-------|-------|
| Test Case ID | TC-001 |
| Requirement | FR-01 |
| Precondition | No account with this email exists |
| Input | name, email, password (8+ chars), role='student', collegeName, branch, yearOfStudy (1-5), cgpa (0-10), graduationYear, collegeEmail, studentContact (10 digits) |
| Steps | POST /api/auth/register with valid body |
| Expected | HTTP 201, response contains token and user object without passwordHash |
| Actual | HTTP 201, token returned, passwordHash absent from response |
| Status | **Pass** |

**TC-002: Student Registration – Missing Branch**

| Field | Value |
|-------|-------|
| Test Case ID | TC-002 |
| Requirement | FR-01 |
| Input | Same as TC-001 but branch omitted |
| Expected | HTTP 400, error: "Branch / Department is required." |
| Actual | HTTP 400, correct error message |
| Status | **Pass** |

**TC-004: Login – Wrong Password**

| Field | Value |
|-------|-------|
| Test Case ID | TC-004 |
| Requirement | FR-03 |
| Input | Registered email with incorrect password |
| Expected | HTTP 401, error: "Invalid email or password." |
| Actual | HTTP 401, correct error |
| Status | **Pass** |

**TC-008: Track Video – Insufficient Watch Time**

| Field | Value |
|-------|-------|
| Test Case ID | TC-008 |
| Requirement | FR-09 |
| Input | videoId from curated list, watchTimeSeconds = 100, durationSeconds = 300 (33%) |
| Expected | HTTP 400, error mentions 33% and ≥90% requirement |
| Actual | HTTP 400, "Watch-time insufficient. Watched 33% — need ≥90%." |
| Status | **Pass** |

**TC-014: Application Without Resume**

| Field | Value |
|-------|-------|
| Test Case ID | TC-014 |
| Requirement | FR-15 |
| Input | POST /api/internships/:id/apply with no file attached |
| Expected | HTTP 400, error: "A resume file (PDF, DOC, or DOCX) is required." |
| Actual | HTTP 400, correct error |
| Status | **Pass** |

**TC-016: Password Not Stored in Plaintext**

| Field | Value |
|-------|-------|
| Test Case ID | TC-016 |
| Requirement | NFR-02 |
| Input | Query MongoDB for user document |
| Expected | passwordHash field contains "salt:hash" colon-separated format, not the original password |
| Actual | passwordHash is "16-byte-hex:128-byte-hex" format |
| Status | **Pass** |

## 6.4 Snapshots

The following screenshots are recommended for inclusion in the final printed report:

| Fig | Title | Content |
|-----|-------|---------|
| 6.1 | Student Registration Form | The registration form showing all academic fields |
| 6.2 | Skill Assessment – Skill Selection | The assessment skill selection grid |
| 6.3 | Skill Assessment – Quiz Screen | A live MCQ quiz question with options |
| 6.4 | Student Dashboard – Skill Mastery Matrix | The assessed skills with proficiency badges |
| 6.5 | Course Catalogue with Recommendations | Skill-Matched Courses section on dashboard |
| 6.6 | Learning Player – Modules Tab | The video player with module list and progress rings |
| 6.7 | Learning Player – Discover Tab | YouTube search results with thumbnails |
| 6.8 | Resume Builder – Edit View | All editable resume sections |
| 6.9 | Resume Builder – Preview | The generated resume preview |
| 6.10 | Internship Listings with Match Scores | Internship cards with match percentage badges |
| 6.11 | Internship Application Modal | Resume upload and optional report upload fields |
| 6.12 | Partner Dashboard – Application Review | Applicant details with Resume and Progress Report download |
| 6.13 | Certificate PDF | Generated PDF certificate with QR code |
| 6.14 | Certificate Verification Page | Public verification result for a valid certificate |
| 6.15 | Student Progress Report PDF | Multi-section PDF progress report |

## 6.5 Analysis and Performance Evaluation

The system was evaluated against its functional requirements through manual functional testing and automated backend tests. Key performance observations:

| Metric | Observed Value | Acceptable Threshold |
|--------|---------------|---------------------|
| Login API response time | < 200 ms | < 1000 ms |
| Assessment start (Gemini) | 2–8 seconds | < 15 seconds |
| Course listing (20+ courses) | < 150 ms | < 500 ms |
| PDF certificate generation | < 1 second | < 3 seconds |
| PDF progress report generation | < 2 seconds | < 5 seconds |
| Resume PDF parsing (500 KB) | < 3 seconds | < 5 seconds |
| YouTube search (12 results) | 2–6 seconds | < 10 seconds |
| Recommendation ranking (30 courses) | < 100 ms | < 500 ms |

All functional requirements passed their corresponding test cases. The Gemini API and YouTube Data API introduce latency variance depending on external network conditions and daily quota status. The system handles both gracefully with timeout errors and fallback messaging.

---

# CHAPTER 7: DEPLOYMENT AND MAINTENANCE

## 7.1 Deployment Details

Prashikshan is deployed as a single Docker container. The Dockerfile performs a multi-stage build: it first builds the React frontend using Vite (`npm run build`), then copies the resulting `dist/` folder into the Express server's static serving path, and finally starts the Node.js server which serves both the API and the SPA.

**Step-by-step deployment:**

```bash
# 1. Clone the repository
git clone [REPOSITORY_URL]
cd Prashikshan

# 2. Build the Docker image
docker build -t prashikshan .

# 3. Run the container
docker run --rm -p 5000:5000 \
  -e NODE_ENV=production \
  -e MONGO_URI="mongodb+srv://user:pass@cluster.mongodb.net/prashikshan" \
  -e JWT_SECRET="use-a-long-random-secret-min-32-chars" \
  -e COORDINATOR_INVITE_CODE="private-operator-code" \
  -e GEMINI_API_KEY="AIzaSy..." \
  -e YOUTUBE_API_KEY="AIzaSy..." \
  -e CLIENT_ORIGIN="https://your-domain.example" \
  prashikshan
```

**Required Environment Variables:**

| Variable | Purpose | Required |
|----------|---------|---------|
| MONGO_URI | MongoDB Atlas connection string | Yes (or falls back to in-memory) |
| JWT_SECRET | HMAC-SHA256 signing secret | Yes in production |
| COORDINATOR_INVITE_CODE | Private code for first coordinator setup | Yes |
| GEMINI_API_KEY | Google Gemini AI API key | Yes for assessment |
| YOUTUBE_API_KEY | YouTube Data API v3 key | Yes for video search |
| CLIENT_ORIGIN | Allowed CORS origin | Yes in production |
| SEED_DEMO_DATA | 'true' to seed demo data | Optional |
| PORT | Server port (default 5000) | Optional |

## 7.2 Maintenance Details

**Corrective Maintenance:** Bug reports are triaged by severity. Critical authentication or data integrity bugs receive immediate hotfix priority. Feature-level bugs are addressed in the next sprint cycle.

**Adaptive Maintenance:** The Gemini model identifier (`gemini-3.8-flash`) is defined as a constant at the top of `geminiService.js` and can be updated when Google releases a newer stable model. The YouTube Data API version is part of the URL and can be upgraded without structural changes.

**Preventive Maintenance:** Monthly review of API quota consumption, MongoDB Atlas performance metrics, and certificate storage disk usage. The `server/certs/` directory should be monitored and older certificates archived if storage becomes a concern.

**Security Updates:** npm packages should be audited quarterly using `npm audit`. JWT_SECRET rotation requires reissuing all active sessions. The `COORDINATOR_INVITE_CODE` should be rotated if compromised.

**Backup and Recovery:** MongoDB Atlas M0 provides automated daily backups with 5-day retention. Certificate PDFs in `server/certs/` should be backed up separately as they cannot be regenerated without matching Certificate document records.

**Scalability:** For multi-instance deployment, the in-process YouTube search cache (`_searchCache` Map in `youtubeService.js`) should be replaced with a Redis cache. Session tokens are stateless (JWT), so horizontal scaling requires no session store changes.

---

# CHAPTER 8: CONCLUSION

## 8.1 Summary of the Project Work

This project set out to address a genuinely pressing problem in Indian engineering education: the absence of a unified, verifiable, and automated infrastructure connecting student skill development with professional placement, in a form consistent with the National Education Policy 2020. The result of this work is Prashikshan — a full-stack, role-based, NEP-aligned career pathway platform that integrates skill assessment, adaptive course recommendation, structured video-based learning, resume building, verified internship coordination, and an immutable academic credit ledger within a single deployable application.

The system was built from the ground up without dependence on commercial LMS platforms or external authentication services. The backend is a Node.js Express 5 REST API with MongoDB Atlas as the database, using a custom JWT implementation for authentication. The frontend is a React 19 SPA built with Vite, without any external UI component library. The skill assessment engine generates quizzes using the Google Gemini AI API and classifies proficiency using a scikit-learn Random Forest Classifier. Course recommendations are computed using a three-factor weighted algorithm. Resume parsing uses a heuristic section splitter capable of handling a wide variety of PDF and DOCX resume formats. PDF certificates are generated server-side with pdfkit, include QR codes linked to a public verification endpoint, and are stored permanently. The entire application is containerized with Docker.

The platform serves three distinct roles — student, industry partner, and institutional coordinator — each with a dedicated workspace, strict role-based access control, and a coherent workflow. Students build verifiable skill profiles through assessment, pursue guided learning that earns formal NEP credits, apply for industry-verified internships, and download professional-quality resumes and progress reports. Partners post opportunities, review assessed candidates with their full academic records, and award formal completion grades. Coordinators maintain the integrity of the ecosystem by verifying partners and approving published opportunities. Every significant action is recorded as an append-only entry in the student's credit ledger, creating a tamper-resistant academic record that satisfies NEP 2020 outcome-based education requirements.

## 8.2 Limitations of the Project

1. **ML model training data is synthetic:** The Random Forest classifier is trained on 1,000 artificially generated student records with deterministic labels. It therefore replicates the same threshold logic as the rule-based fallback rather than learning genuine patterns from real student performance data.

2. **YouTube API quota:** The YouTube Data API v3 provides 10,000 quota units per day. Heavy usage may exhaust the daily quota, causing the Discover tab to become unavailable until the next day. The curated library fallback mitigates this for course modules but not for custom search.

3. **Flask ML service not auto-started:** The Python ML service must be started manually (`python ml/app.py`). It is not integrated into the Docker container. This means production deployments currently use the rule-based fallback exclusively.

4. **Certificate PDF regeneration:** If the `server/certs/` directory is lost, certificates cannot be regenerated — the Certificate document records the ID and URL but not the PDF binary itself. A cloud storage integration (such as AWS S3) would address this.

5. **No real-time notifications:** Application status changes are not pushed to students in real time. Students must refresh the application tracker to see updates.

6. **Resume parser accuracy:** The heuristic section splitter handles common structured resume formats well but may misclassify sections in unusual resume layouts, especially image-heavy PDFs that produce garbled text extraction.

## 8.3 Scope for Future Work

1. **Genuine ML retraining:** Implement an administrative mechanism to export anonymized student performance data and periodically retrain the classifier on real cohort data, gradually improving classification accuracy beyond the threshold approximation.

2. **Flask ML containerization:** Integrate the Python ML service into the Docker Compose setup so that it starts automatically alongside the Node.js server, eliminating the manual startup requirement.

3. **Cloud certificate storage:** Replace the local `server/certs/` directory with AWS S3 or Google Cloud Storage, enabling reliable certificate retrieval even after container restarts.

4. **Real-time notifications:** Implement WebSocket or Server-Sent Events for push notifications to students when application status changes, interview invitations are sent, or assessments become available.

5. **Advanced recommendation:** Replace the fixed-weight recommendation formula with a learning-to-rank model trained on historical enrollment completion data, capturing patterns that the current content-based approach cannot detect.

6. **NLP-enhanced resume parsing:** Augment the heuristic parser with a lightweight NER model to improve skill extraction accuracy for unusual resume formats and emerging technology names.

7. **Multi-institution deployment:** Extend the coordinator role to support multi-institution deployments where each institution manages its own student cohort and partner network under a shared platform infrastructure.

8. **Mobile application:** Develop a React Native mobile app that reuses the existing REST API, providing students with on-the-go access to assessments, course progress, and application tracking.

---

# BIBLIOGRAPHY

[1] Dabbagh, N., & Kitsantas, A. (2012). Personal Learning Environments, Social Media, and Self-Regulated Learning: A Natural Formula for Connecting Formal and Informal Learning. *The Internet and Higher Education*, 15(1), 3–8. https://doi.org/10.1016/j.iheduc.2011.06.002

[2] Klašnja-Milićević, A., Vesin, B., Ivanović, M., & Budimac, Z. (2011). E-Learning Personalization Based on Hybrid Recommendation Strategy and Learning Style Identification. *Computers & Education*, 56(3), 885–899. https://doi.org/10.1016/j.compedu.2010.11.001

[3] Chen, C.-M. (2008). Intelligent Web-Based Learning System with Personalized Learning Path Guidance. *Computers & Education*, 51(2), 787–814. https://doi.org/10.1016/j.compedu.2007.08.004

[4] Nguyen, T.-T., Kawano, S., Shimada, A., Ogata, H., & Taniguchi, R.-i. (2019). Automatic Generation of Multiple-Choice Questions from Documents Using Deep Learning. *Proceedings of the 11th International Conference on Computer Supported Education (CSEDU)*, 1, 471–480.

[5] Pardos, Z. A., & Heffernan, N. T. (2010). Navigating the Parameter Space of Bayesian Knowledge Tracing Models. *International Journal of Artificial Intelligence in Education*, 20(2), 133–162.

[6] Roy, S., Bhatt, C., & Soni, N. (2021). Resume Screening and Candidate Ranking using Machine Learning. *Proceedings of the 2021 International Conference on Artificial Intelligence and Smart Systems (ICAIS)*, IEEE. https://doi.org/10.1109/ICAIS50930.2021.9395844

[7] Cheng, G., & Chau, J. (2016). Exploring the Relationships Between Learning Styles, Online Participation, Learning Achievement and Course Satisfaction. *British Journal of Educational Technology*, 47(6), 1114–1125. https://doi.org/10.1111/bjet.12243

[8] Hasan, M. M., Mia, M. J., Mia, M. S., & Islam, M. S. (2020). An Online Exam System with Anti-Cheating Mechanism. *International Journal of Computer Applications*, 975, 8887.

[9] Polyzou, A., Nikolakopoulos, A. N., & Karypis, G. (2019). Scholars: A Graph-based Relational Learning Approach for Course Recommendation. *Proceedings of the 12th International Conference on Educational Data Mining (EDM)*.

[10] Alharbi, A., & Platt, A. (2016). Exchanging Institutional e-Learning Courses: A Review of the Most Prominent Challenges. *International Journal of Advanced Computer Science and Applications*, 7(6), 362–367.

[11] Breiman, L. (2001). Random Forests. *Machine Learning*, 45(1), 5–32. https://doi.org/10.1023/A:1010933404324

[12] Government of India, Ministry of Education. (2020). *National Education Policy 2020*. https://www.education.gov.in/sites/upload_files/mhrd/files/NEP_Final_English_0.pdf

[13] MongoDB Inc. (2024). *MongoDB Documentation – Mongoose ODM Integration*. https://www.mongodb.com/docs/

[14] Google LLC. (2024). *Gemini API Documentation*. https://ai.google.dev/docs

[15] Google LLC. (2024). *YouTube Data API v3 Reference*. https://developers.google.com/youtube/v3

---

# APPENDIX A: PROJECT PLANNING

## A.1 Project Timeline

| Phase | Tasks | Duration | Period |
|-------|-------|---------|--------|
| Requirement Analysis | Requirement gathering, literature survey, feasibility study | 4 weeks | Jul 2026 |
| System Design | Architecture design, DB schema, API design, UI wireframes | 4 weeks | Aug 2026 |
| Implementation – Auth | User model, JWT auth, role routing, registration | 2 weeks | Sep W1–W2 |
| Implementation – Assessment | Gemini integration, ML classifier, quiz engine | 3 weeks | Sep W3 – Oct W1 |
| Implementation – Courses | Course catalogue, recommendation, learning player | 4 weeks | Oct 2026 |
| Implementation – Internships | Listings, application workflow, partner dashboard | 3 weeks | Nov 2026 |
| Implementation – Resume | PDF parser, resume editor, PDF export | 3 weeks | Nov W3 – Dec 2026 |
| Implementation – Certificates | Certificate service, QR codes, credit ledger | 2 weeks | Jan 2027 W1–W2 |
| Implementation – Reports | Progress report generator, coordinator dashboard | 2 weeks | Jan 2027 W3–W4 |
| Integration and Testing | End-to-end testing, bug fixes, security review | 4 weeks | Feb 2027 |
| Deployment | Docker build, Atlas setup, production deployment | 1 week | Mar 2027 W1 |
| Documentation | Report writing, diagram generation | 4 weeks | Mar–Apr 2027 |

## A.2 Budget Estimation

| Item | Category | Estimated Cost (INR) |
|------|---------|---------------------|
| MongoDB Atlas M0 (free tier) | Cloud Database | 0 |
| Google Gemini AI API (free quota) | AI Service | 0 |
| YouTube Data API v3 (free quota) | Video API | 0 |
| Node.js, React, all npm libraries | Software | 0 |
| Python, scikit-learn, Flask | Software | 0 |
| Docker Desktop | Software | 0 |
| Postman (free plan) | Testing Tool | 0 |
| Internet connectivity (8 months) | Infrastructure | ~2,400 |
| Cloud hosting (optional demo) | Hosting | ~1,200 |
| Printing and binding (report) | Printing | ~600 |
| **Total Estimated** | | **~4,200 INR** |

---

# APPENDIX B: SUSTAINABLE DEVELOPMENT GOALS

| SDG | Name | Project Contribution | Level |
|-----|------|---------------------|-------|
| SDG 4 | Quality Education | Provides structured, outcome-based learning pathways aligned with NEP 2020. Assessment-driven personalization improves learning effectiveness. Free access removes cost barriers. | 3 – Excellent |
| SDG 8 | Decent Work and Economic Growth | Connects students with industry partners for verified internship experiences, improving employability and reducing the skills gap in the technology sector. | 3 – Excellent |
| SDG 9 | Industry, Innovation and Infrastructure | Demonstrates how open-source technology stacks and cloud infrastructure can support scalable educational platform development without proprietary vendor lock-in. | 2 – Good |
| SDG 10 | Reduced Inequalities | The platform is accessible from any internet-connected device without specialized hardware. Skill assessment levels the playing field by evaluating what students can do rather than where they studied. | 2 – Good |
| SDG 17 | Partnerships for the Goals | The internship coordination module institutionalizes partnerships between educational institutions and industry, creating a structured channel for knowledge transfer and employment. | 2 – Good |

## B.0.1 SDGs with the Highest Contribution

**SDG 4 – Quality Education:** Prashikshan directly operationalizes NEP 2020's outcome-based education vision. The skill assessment engine provides students with an objective, AI-generated baseline of their current proficiency. The adaptive recommendation system ensures that subsequent learning is targeted at real gaps rather than arbitrary curricula. The credit ledger creates a verifiable, cumulative record of educational achievement. The free tier-based deployment model means that any institution can operate the platform without significant financial investment, extending quality education infrastructure to resource-constrained settings.

**SDG 8 – Decent Work and Economic Growth:** The internship coordination module creates a structured, transparent pathway from academic skill development to professional placement. By requiring coordinator verification of partner organizations and linking application eligibility to assessed skill profiles, the platform reduces information asymmetry between students and employers. The result is a more efficient matching process that benefits both sides: students secure placements aligned with their actual capabilities, and employers receive candidates whose skills have been objectively assessed and are verifiably documented.

---

# APPENDIX C: SELF-ASSESSMENT OF THE PROJECT

| S.No | PO/PSO | Contribution from Project | Level |
|------|--------|--------------------------|-------|
| 1 | PO1 – Engineering Knowledge | The project requires and demonstrates knowledge of data structures, algorithms, web application architecture, database design, cryptography, and machine learning, all applied in a coherent system. | 3 |
| 2 | PO2 – Problem Analysis | The team analyzed the gap between NEP 2020 policy objectives and existing placement infrastructure, decomposed the problem into tractable sub-problems, and selected appropriate technical solutions for each. | 3 |
| 3 | PO3 – Design and Development | The platform spans frontend, backend, database, ML, and deployment layers, with explicit design decisions documented in requirements, architecture, and low-level design. | 3 |
| 4 | PO4 – Conduct Investigations | The literature survey in Chapter 2 reviews ten published papers across four research domains, identifying gaps and justifying design choices with academic evidence. | 2 |
| 5 | PO5 – Modern Tool Usage | The project uses React 19, Express 5, MongoDB 7, Mongoose 9, pdfkit, scikit-learn, Gemini AI API, YouTube Data API v3, Docker, and Git, demonstrating broad modern tool competency. | 3 |
| 6 | PO6 – The Engineer and the World | The platform addresses India's NEP 2020 objectives and reduces the skills-employment gap, contributing to socially beneficial engineering outcomes. | 2 |
| 7 | PO7 – Ethics | Authentication uses cryptographically secure password hashing. API keys are never exposed client-side. Role-based access control prevents unauthorized data access. Credit records are append-only. | 2 |
| 8 | PO8 – Individual and Team Work | The project was divided across four members with distinct module ownership, requiring both independent technical competency and collaborative integration. | 3 |
| 9 | PO9 – Communication | The project is documented in a formal SIT major project report with UML diagrams, test cases, and academic bibliography. Code includes inline documentation. | 3 |
| 10 | PO10 – Project Management | The project followed an Incremental Iterative SDLC with milestone planning, Gantt chart, budget estimation, and task allocation across team members. | 2 |
| 11 | PO11 – Life-long Learning | The integration of NEP 2020 standards, Gemini AI, YouTube Data API, and Docker reflects the team's ability to self-learn and apply emerging technologies. | 3 |
| 12 | PSO1 – Computer-Based Systems | The backend implements a complete computer-based system with data models, business logic, file processing, and external API orchestration. | 3 |
| 13 | PSO2 – Software Development | The frontend and backend together constitute a complete software product, developed through the full SDLC from requirements through deployment. | 3 |
| 14 | PSO3 – Communication and Internet | The platform uses REST APIs, JWT-based authentication, YouTube IFrame API, Google AI API, and MongoDB Atlas, demonstrating proficiency in internet-based communication technologies. | 3 |

**Scale:** 1 – Poor, 2 – Good, 3 – Excellent

---

# APPENDIX D: INPUT DETAILS

## D.1 Dataset / Input Details

Prashikshan does not use a conventional externally sourced dataset. Its inputs are of four types:

**1. Student-generated inputs:** Registration data (name, email, branch, year, CGPA), assessment answers (selected skill names, chosen MCQ options), resume files (PDF or DOCX), and application cover letters.

**2. Partner-generated inputs:** Internship listings (title, description, required skills, duration, stipend, location, mode, deadline).

**3. AI-generated inputs:** MCQ question sets generated by the Gemini AI API based on selected skill names and difficulty level.

**4. ML training data:** A synthetic dataset of 1,000 student records generated by `ml/train.py` with four features (javascript, react, python, nodejs skill scores in [0.0, 1.0]) and four corresponding labels (0=beginner, 1=intermediate, 2=legend). The dataset is saved to `ml/data/students.csv`.

## D.2 Data Collection / Capture Methodology

Student resume files are captured through multipart/form-data HTTP POST using the Multer library. Text is extracted server-side using `pdf-parse` (PDF) or `mammoth` (DOCX). Assessment inputs are collected through the React quiz interface and submitted as a JSON array of `{ id, value }` pairs. Quiz questions are generated by calling the Gemini API with a structured prompt requesting JSON output. Internship listings are submitted by partners through authenticated API endpoints.

## D.3 Input Features and Label Encoding

**ML model features:**

| Feature | Type | Range | Description |
|---------|------|-------|-------------|
| javascript | Float | [0.0, 1.0] | Normalised quiz score for JavaScript |
| react | Float | [0.0, 1.0] | Normalised quiz score for React |
| python | Float | [0.0, 1.0] | Normalised quiz score for Python |
| nodejs | Float | [0.0, 1.0] | Normalised quiz score for Node.js |

**ML label encoding:**

| Label Value | String Label | Score Range |
|------------|-------------|------------|
| 0 | beginner | score < 0.50 |
| 1 | intermediate | 0.50 ≤ score < 0.80 |
| 2 | legend | score ≥ 0.80 |

---

# APPENDIX E: CONFIGURATION DETAILS

## E.1 System Requirements

**Minimum hardware for development:**

| Component | Minimum | Recommended |
|-----------|---------|-------------|
| Processor | Intel Core i5 (8th gen) | Intel Core i7 (10th gen+) |
| RAM | 8 GB | 16 GB |
| Storage | 10 GB free | 20 GB SSD |
| Network | 10 Mbps | 50 Mbps+ |
| OS | Windows 10 / macOS 12 / Ubuntu 20.04 | Windows 11 / macOS 14 |

## E.2 Software Configuration

| Software | Version | Purpose |
|---------|---------|---------|
| Node.js | 22.20.0 | Backend runtime |
| npm | 10.x | Package management |
| React | 19.2.4 | Frontend framework |
| Vite | 8.0.3 | Frontend build tool |
| Express | 5.2.1 | Backend framework |
| Mongoose | 9.4.1 | MongoDB ODM |
| MongoDB Atlas | Cloud M0 | Database |
| Python | 3.11.9 | ML training and serving |
| scikit-learn | 1.3.0 | ML model |
| Flask | (latest) | ML API server |
| Docker | (latest) | Containerization |
| pdfkit | 0.15.1 | PDF generation |
| pdf-parse | 1.1.1 | PDF text extraction |
| mammoth | 1.8.0 | DOCX text extraction |
| multer | 1.4.5-lts.1 | File upload handling |
| qrcode | 1.5.4 | QR code generation |

## E.3 Application Configuration

| Variable | Description | Example |
|----------|-------------|---------|
| PORT | Server listen port | 5000 |
| MONGO_URI | MongoDB Atlas connection string | mongodb+srv://... |
| JWT_SECRET | HMAC-SHA256 signing secret | random-64-char-string |
| COORDINATOR_INVITE_CODE | First-setup invite code | private-operator-code |
| GEMINI_API_KEY | Google AI Studio API key | AIzaSy... |
| YOUTUBE_API_KEY | YouTube Data API v3 key | AIzaSy... |
| CLIENT_ORIGIN | CORS allowed origin | https://example.com |
| SEED_DEMO_DATA | Seed demo catalogue | true |
| ML_SERVICE_URL | Python Flask ML endpoint | http://localhost:8000/predict |

## E.4 Evaluation Metrics

**Skill tier classification accuracy:**

Since the RF model is trained and tested on the same synthetic distribution, training accuracy approaches 100%. Meaningful evaluation requires a held-out test set drawn from real student performance data.

**Course recommendation relevance:** Evaluated qualitatively — a student with JavaScript: intermediate skill should receive JavaScript intermediate courses ranked above JavaScript beginner courses. Manual verification confirms this behaviour.

**Anti-skip enforcement accuracy:** The 90% watch-time gate rejects 100% of requests with watchTimeSeconds/durationSeconds < 0.90 (TC-008 passes).

**Password security:** scrypt with N=65536, r=8, p=1, 64-byte derived key. This exceeds OWASP minimum recommendations for interactive login scenarios.

## E.5 GitHub Repository

Repository URL: **[TO BE PROVIDED]**

The repository is organized as follows:

```
Prashikshan/
├── client/           React 19 frontend
│   ├── src/
│   │   ├── pages/    All page components
│   │   ├── services/ API utility
│   │   └── context/  Auth context
├── server/           Express 5 backend
│   ├── routes/       API route handlers
│   ├── models/       Mongoose schemas
│   ├── services/     Business logic services
│   └── lib/          Auth utilities
├── ml/               Python ML service
│   ├── train.py
│   ├── app.py
│   └── models/
├── Dockerfile
└── README.md
```

---
*End of COMPLETE_PROJECT_REPORT.md*
*Total sections: 8 Chapters + 5 Appendices + Preliminary Pages*
*All diagrams in Mermaid syntax — render at mermaid.live or in GitHub Markdown*
