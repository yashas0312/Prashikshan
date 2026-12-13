'use strict';

/**
 * Curated YouTube video library for ALL Prashikshan seeded courses.
 *
 * Each entry maps a course CODE → 7 hand-picked modules.
 * Every object also carries durationSeconds so the backend track-video
 * endpoint can validate 90%-completion claims without a YouTube API call.
 *
 * Sources: freeCodeCamp, Traversy Media, The Net Ninja, Corey Schafer,
 * Academind, CS Dojo, Abdul Bari, Jenny's Lectures, Neso Academy, and
 * similar authoritative edu-channels. IDs are stable long-form tutorials.
 */

const CURATED_LIBRARY = {

  // ══════════════════════════════════════════════════════════════════════
  //  ORIGINAL 9 COURSES
  // ══════════════════════════════════════════════════════════════════════

  'WEB-101': [
    { id:1, title:'HTML Full Course – Build a Website Tutorial',           videoId:'pQN-pnXPaVg', channel:'freeCodeCamp',        duration:'2h 02m', durationSeconds:7320,  topic:'HTML Fundamentals' },
    { id:2, title:'Semantic HTML5 Elements Explained',                      videoId:'kX3TfdUqpuU', channel:'freeCodeCamp',        duration:'48m',    durationSeconds:2880,  topic:'Semantic Markup' },
    { id:3, title:'CSS Tutorial – Zero to Hero (Full Course)',              videoId:'OXGznpKZ_sA', channel:'freeCodeCamp',        duration:'6h 18m', durationSeconds:22680, topic:'CSS Essentials' },
    { id:4, title:'CSS Flexbox Crash Course',                               videoId:'3YW65K6LcIA', channel:'Traversy Media',      duration:'40m',    durationSeconds:2400,  topic:'Flexbox & Layout' },
    { id:5, title:'CSS Grid Crash Course',                                  videoId:'EFafSYg-PkI', channel:'Traversy Media',      duration:'45m',    durationSeconds:2700,  topic:'CSS Grid' },
    { id:6, title:'Git and GitHub for Beginners – Crash Course',            videoId:'RGOj5yH7evk', channel:'freeCodeCamp',        duration:'1h 08m', durationSeconds:4080,  topic:'Git Version Control' },
    { id:7, title:'Responsive Web Design Full Course',                      videoId:'srvUrASNj0s', channel:'freeCodeCamp',        duration:'4h 03m', durationSeconds:14580, topic:'Responsive Design' },
  ],

  'JS-201': [
    { id:1, title:'JavaScript Full Course for Beginners',                   videoId:'PkZNo7MFNFg', channel:'freeCodeCamp',        duration:'3h 26m', durationSeconds:12360, topic:'JS Fundamentals' },
    { id:2, title:'JavaScript ES6 Modules',                                 videoId:'cRHQNNkYi1A', channel:'Academind',           duration:'36m',    durationSeconds:2160,  topic:'ES Modules' },
    { id:3, title:'Async JavaScript – Callbacks, Promises, Async/Await',    videoId:'PoRJizFvM7s', channel:'Traversy Media',      duration:'36m',    durationSeconds:2160,  topic:'Async & Promises' },
    { id:4, title:'JavaScript Fetch API and Async/Await',                   videoId:'cuEtnrL9-H0', channel:'The Net Ninja',       duration:'25m',    durationSeconds:1500,  topic:'Fetch API' },
    { id:5, title:'JavaScript DOM Crash Course – Part 1',                   videoId:'0ik6X4DJKCc', channel:'Traversy Media',      duration:'45m',    durationSeconds:2700,  topic:'DOM Manipulation' },
    { id:6, title:'JavaScript Unit Testing – The Practical Guide',          videoId:'r9HdJ8P6GQI', channel:'Academind',           duration:'2h 20m', durationSeconds:8400,  topic:'Testing Fundamentals' },
    { id:7, title:'Git and GitHub for Beginners – Crash Course',            videoId:'RGOj5yH7evk', channel:'freeCodeCamp',        duration:'1h 08m', durationSeconds:4080,  topic:'Git & Collaboration' },
  ],

  'REACT-301': [
    { id:1, title:"React Course – Beginner's Tutorial (4 Hours)",           videoId:'bMknfKXIFA8', channel:'freeCodeCamp',        duration:'4h 01m', durationSeconds:14460, topic:'React Fundamentals' },
    { id:2, title:'React State Management – useState & useReducer',         videoId:'RZPAQV7JvNU', channel:'Academind',           duration:'1h 04m', durationSeconds:3840,  topic:'State Design' },
    { id:3, title:'React Router v6 – Complete Tutorial',                    videoId:'Ul3y1LXxzdU', channel:'The Net Ninja',       duration:'1h 09m', durationSeconds:4140,  topic:'Routing' },
    { id:4, title:'React Context & Hooks Tutorial',                         videoId:'CGRpfIUqqAg', channel:'The Net Ninja',       duration:'52m',    durationSeconds:3120,  topic:'Context API & Hooks' },
    { id:5, title:'React Performance Optimization',                         videoId:'RcbmNMJNRyA', channel:'Academind',           duration:'48m',    durationSeconds:2880,  topic:'Performance' },
    { id:6, title:'React Custom Hooks – Full Playlist',                     videoId:'J-g9ZJha8FE', channel:'The Net Ninja',       duration:'35m',    durationSeconds:2100,  topic:'Custom Hooks' },
    { id:7, title:'Build a React Project – Full App Walkthrough',           videoId:'a_7Z7C_JCyo', channel:'freeCodeCamp',        duration:'1h 40m', durationSeconds:6000,  topic:'Capstone Project' },
  ],

  'DATA-210': [
    { id:1, title:'Python for Beginners – Full Course',                     videoId:'_uQrJ0TkZlc', channel:'Programming w/ Mosh', duration:'6h 14m', durationSeconds:22440, topic:'Python Fundamentals' },
    { id:2, title:'Pandas & Python for Data Analysis by Example',           videoId:'vmEHCJofslg', channel:'freeCodeCamp',        duration:'4h 20m', durationSeconds:15600, topic:'Pandas & Data Wrangling' },
    { id:3, title:'SQL Tutorial – Full Database Course for Beginners',       videoId:'HXV3zeQKqGY', channel:'freeCodeCamp',        duration:'4h 20m', durationSeconds:15600, topic:'SQL Fundamentals' },
    { id:4, title:'Advanced SQL Tutorial – Joins, Subqueries & Window Fns', videoId:'NrBJmtD0kEw', channel:'Alex The Analyst',    duration:'1h 10m', durationSeconds:4200,  topic:'SQL Joins & Queries' },
    { id:5, title:'Matplotlib Crash Course',                                 videoId:'3Xc3CA655Y4', channel:'freeCodeCamp',        duration:'1h 00m', durationSeconds:3600,  topic:'Visual Insights' },
    { id:6, title:'Data Analysis with Python – Full Course',                 videoId:'r-uOLxNrNk8', channel:'freeCodeCamp',        duration:'4h 02m', durationSeconds:14520, topic:'End-to-End Analysis' },
    { id:7, title:'Python – File Objects',                                   videoId:'Uh2ebFW8OYM', channel:'Corey Schafer',       duration:'30m',    durationSeconds:1800,  topic:'Data I/O & CSV' },
  ],

  'BACK-220': [
    { id:1, title:'Node.js Crash Course',                                   videoId:'fBNz5xF-Kx4', channel:'Traversy Media',      duration:'1h 30m', durationSeconds:5400,  topic:'Node.js Foundations' },
    { id:2, title:'Express JS Crash Course',                                videoId:'L72fhGm1tfE', channel:'Traversy Media',      duration:'55m',    durationSeconds:3300,  topic:'REST API Design' },
    { id:3, title:'MongoDB Crash Course',                                   videoId:'pWbMFrVA3mc', channel:'Traversy Media',      duration:'1h 10m', durationSeconds:4200,  topic:'Data Modelling' },
    { id:4, title:'Mongoose Crash Course – with Node & Express',            videoId:'DZBGEVgL2eM', channel:'Traversy Media',      duration:'45m',    durationSeconds:2700,  topic:'Mongoose & ODM' },
    { id:5, title:'Node.js API Authentication with JWT',                    videoId:'mbsmsi7l3r4', channel:'Traversy Media',      duration:'1h 00m', durationSeconds:3600,  topic:'Security & Auth' },
    { id:6, title:'REST API Design Best Practices',                         videoId:'_7UQPve99r4', channel:'Web Dev Simplified',  duration:'20m',    durationSeconds:1200,  topic:'API Standards' },
    { id:7, title:'Node.js Full Course for Beginners',                      videoId:'qwfE7fSVaZM', channel:'freeCodeCamp',        duration:'8h 16m', durationSeconds:29760, topic:'Node.js Deep Dive' },
  ],

  'AI-315': [
    { id:1, title:'Machine Learning with Python – Full Course',             videoId:'i_LwzRVP7bg', channel:'freeCodeCamp',        duration:'9h 59m', durationSeconds:35940, topic:'ML Foundations' },
    { id:2, title:'Scikit-Learn Crash Course',                              videoId:'pqNCD_5r0IU', channel:'freeCodeCamp',        duration:'2h 09m', durationSeconds:7740,  topic:'Feature Design & Sklearn' },
    { id:3, title:'Random Forest Algorithm Explained',                      videoId:'J4Wdy0Wc_xQ', channel:'StatQuest',           duration:'17m',    durationSeconds:1020,  topic:'Model Selection' },
    { id:4, title:'Machine Learning – Model Evaluation Metrics',            videoId:'LbX4X71-TFI', channel:'Krish Naik',          duration:'45m',    durationSeconds:2700,  topic:'Model Evaluation' },
    { id:5, title:'Responsible AI & Bias in ML',                            videoId:'UG_X_7g63rY', channel:'Google Developers',   duration:'35m',    durationSeconds:2100,  topic:'Responsible AI' },
    { id:6, title:'Data Preprocessing for ML in Python',                    videoId:'ZoXI_RXE260', channel:'Krish Naik',          duration:'1h 00m', durationSeconds:3600,  topic:'Data Preprocessing' },
    { id:7, title:'Deploy ML Models with Flask',                            videoId:'UbCWoMf80PY', channel:'Krish Naik',          duration:'55m',    durationSeconds:3300,  topic:'ML Deployment' },
  ],

  'SYS-401': [
    { id:1, title:'Distributed Systems in One Lesson',                      videoId:'Y6Ev8GIlbxc', channel:'InfoQ',               duration:'45m',    durationSeconds:2700,  topic:'CAP Theorem & Basics' },
    { id:2, title:'Event-Driven Architecture & Event Sourcing',             videoId:'STKCRSUsyP0', channel:'GOTO Conferences',     duration:'50m',    durationSeconds:3000,  topic:'Event Sourcing' },
    { id:3, title:'Microservices Explained – The What, Why and How',        videoId:'rv4LlmLmVWk', channel:'TechWorld with Nana',  duration:'27m',    durationSeconds:1620,  topic:'Microservices Patterns' },
    { id:4, title:'Load Balancing Algorithms Explained',                    videoId:'dVEjSmKFUVI', channel:'ByteByteGo',           duration:'12m',    durationSeconds:720,   topic:'Load Balancing' },
    { id:5, title:'System Design Interview – Distributed Cache',            videoId:'iuqZvajTOyA', channel:'Gaurav Sen',           duration:'22m',    durationSeconds:1320,  topic:'Caching Strategies' },
    { id:6, title:'Kafka Crash Course for Beginners',                       videoId:'R873BlNVUqQ', channel:'Amigoscode',           duration:'1h 12m', durationSeconds:4320,  topic:'Message Queues' },
    { id:7, title:'Docker and Kubernetes – Full Course',                    videoId:'Wf2eSG3owoA', channel:'freeCodeCamp',         duration:'4h 20m', durationSeconds:15600, topic:'Containerisation' },
  ],

  'MLOPS-420': [
    { id:1, title:'MLOps Course – Production-Grade ML Projects',            videoId:'h9s0geP6mbY', channel:'freeCodeCamp',        duration:'10h 10m',durationSeconds:36600, topic:'MLOps Foundations' },
    { id:2, title:'ML Model Monitoring & Drift Detection',                  videoId:'l7IbU6mFtNk', channel:'Evidently AI',         duration:'35m',    durationSeconds:2100,  topic:'Drift Detection' },
    { id:3, title:'Feature Store Explained',                                videoId:'eMWepSlBSpY', channel:'Hopsworks',            duration:'20m',    durationSeconds:1200,  topic:'Feature Stores' },
    { id:4, title:'CI/CD for Machine Learning',                             videoId:'9BgIDqAzfuA', channel:'AssemblyAI',           duration:'30m',    durationSeconds:1800,  topic:'CI/CD for ML' },
    { id:5, title:'MLflow Crash Course',                                    videoId:'859OxXrt9z8', channel:'Weights & Biases',     duration:'45m',    durationSeconds:2700,  topic:'Model Registry' },
    { id:6, title:'Kubernetes for ML Engineers',                            videoId:'K3d-Kk_TOVA', channel:'TechWorld with Nana',  duration:'30m',    durationSeconds:1800,  topic:'K8s for ML' },
    { id:7, title:'Deploy ML Models with FastAPI',                          videoId:'h5wLuVDr0oc', channel:'AssemblyAI',           duration:'25m',    durationSeconds:1500,  topic:'Model Serving' },
  ],

  'REACT-402': [
    { id:1, title:'Advanced React Patterns',                                videoId:'WV0UUcSPk-0', channel:'Kent C. Dodds',        duration:'1h 00m', durationSeconds:3600,  topic:'Advanced Patterns' },
    { id:2, title:'React useMemo & useCallback',                            videoId:'MxIPQZ64x0I', channel:'Web Dev Simplified',   duration:'20m',    durationSeconds:1200,  topic:'Memoisation & Hooks' },
    { id:3, title:'React Concurrent Features & Suspense',                   videoId:'NZoRlVi3MjQ', channel:'Theo',                 duration:'25m',    durationSeconds:1500,  topic:'Concurrent Rendering' },
    { id:4, title:'Code-Splitting and Lazy Loading in React',               videoId:'JU6sl_yyZqs', channel:'Jack Herrington',      duration:'18m',    durationSeconds:1080,  topic:'Code Splitting' },
    { id:5, title:'React Testing Library – Full Tutorial',                  videoId:'ZmVBCpefQe8', channel:'The Net Ninja',        duration:'1h 35m', durationSeconds:5700,  topic:'Testing at Scale' },
    { id:6, title:'React Architecture at Scale',                            videoId:'Ck-e3hd3pKw', channel:'Jack Herrington',      duration:'22m',    durationSeconds:1320,  topic:'Scalable Architecture' },
    { id:7, title:'React State Management Comparison 2024',                 videoId:'hL4L6qOlWOM', channel:'Theo',                 duration:'30m',    durationSeconds:1800,  topic:'State at Scale' },
  ],

  // ══════════════════════════════════════════════════════════════════════
  //  20 NEW DOMAIN COURSES
  // ══════════════════════════════════════════════════════════════════════

  // DSA-110: Data Structures & Algorithms
  'DSA-110': [
    { id:1, title:'Data Structures and Algorithms Full Course',             videoId:'8hly31xKli0', channel:'freeCodeCamp',        duration:'8h 26m', durationSeconds:30360, topic:'DSA Foundations' },
    { id:2, title:'Big-O Notation – Full Video Course',                     videoId:'Mo4vesaut8g', channel:'freeCodeCamp',        duration:'1h 50m', durationSeconds:6600,  topic:'Time & Space Complexity' },
    { id:3, title:'Sorting Algorithms in Python',                           videoId:'nqiinhNtvtM', channel:'CS Dojo',             duration:'32m',    durationSeconds:1920,  topic:'Sorting Algorithms' },
    { id:4, title:'Binary Search Trees – Full Implementation',              videoId:'fAAZixBzIAI', channel:'freeCodeCamp',        duration:'45m',    durationSeconds:2700,  topic:'Trees & BST' },
    { id:5, title:'Graph Theory Algorithms – Full Course',                  videoId:'09_LlHjoEiY', channel:'freeCodeCamp',        duration:'7h 04m', durationSeconds:25440, topic:'Graphs & BFS/DFS' },
    { id:6, title:'Dynamic Programming – Learn to Solve Algorithmic Problems', videoId:'oBt53YbR9Kk', channel:'freeCodeCamp',   duration:'5h 11m', durationSeconds:18660, topic:'Dynamic Programming' },
    { id:7, title:'Heap Data Structure – Heapify, Push, Pop',               videoId:'t0Cq6tVNRBA', channel:'CS Dojo',             duration:'25m',    durationSeconds:1500,  topic:'Heaps & Priority Queues' },
  ],

  // CPP-120: Programming (C++ / Java / Python)
  'CPP-120': [
    { id:1, title:'C++ Tutorial for Beginners – Full Course',               videoId:'vLnPwxZdW4Y', channel:'freeCodeCamp',        duration:'4h 01m', durationSeconds:14460, topic:'C++ Fundamentals' },
    { id:2, title:'Java Full Course for Beginners',                         videoId:'GoXwIVyNvX0', channel:'Programming w/ Mosh', duration:'2h 30m', durationSeconds:9000,  topic:'Java Fundamentals' },
    { id:3, title:'Python Full Course – 2024',                              videoId:'_uQrJ0TkZlc', channel:'Programming w/ Mosh', duration:'6h 14m', durationSeconds:22440, topic:'Python Fundamentals' },
    { id:4, title:'Object-Oriented Programming in C++',                     videoId:'wN0x9eZLix4', channel:'freeCodeCamp',        duration:'31h',    durationSeconds:3600,  topic:'OOP in C++' },
    { id:5, title:'Java OOP Concepts – Full Tutorial',                      videoId:'a199g9zqQfY', channel:'Amigoscode',           duration:'30m',    durationSeconds:1800,  topic:'OOP in Java' },
    { id:6, title:'Pointers in C / C++ – Full Course',                      videoId:'zuegQmMdy8M', channel:'freeCodeCamp',        duration:'3h 48m', durationSeconds:13680, topic:'Memory & Pointers' },
    { id:7, title:'Python for Everybody – Full University Course',          videoId:'8DvywoWv6fI', channel:'freeCodeCamp',        duration:'13h 38m',durationSeconds:49080, topic:'Python Deep Dive' },
  ],

  // PS-130: Problem Solving
  'PS-130': [
    { id:1, title:'How to Solve Any Coding Problem',                        videoId:'GKgAVjJxh9w', channel:'CS Dojo',             duration:'23m',    durationSeconds:1380,  topic:'Problem-Solving Framework' },
    { id:2, title:'LeetCode Patterns – Top Interview Problems',             videoId:'DjYZk8nrXVY', channel:'NeetCode',            duration:'28m',    durationSeconds:1680,  topic:'Pattern Recognition' },
    { id:3, title:'Two Pointers – Coding Interview Technique',              videoId:'On03HWe2tZM', channel:'NeetCode',            duration:'22m',    durationSeconds:1320,  topic:'Two Pointers' },
    { id:4, title:'Sliding Window Technique – Coding Patterns',             videoId:'p-ss2JNynmw', channel:'NeetCode',            duration:'21m',    durationSeconds:1260,  topic:'Sliding Window' },
    { id:5, title:'Recursion Crash Course',                                 videoId:'IJDJ0kBx2LM', channel:'Reducible',           duration:'25m',    durationSeconds:1500,  topic:'Recursion & Backtracking' },
    { id:6, title:'Greedy Algorithms – Theory & Practice',                  videoId:'bC7o8P_Ste4', channel:'Abdul Bari',          duration:'15m',    durationSeconds:900,   topic:'Greedy Strategies' },
    { id:7, title:'Competitive Programming Full Course',                    videoId:'IA3WxTTPXqQ', channel:'freeCodeCamp',        duration:'7h 45m', durationSeconds:27900, topic:'Competitive Programming' },
  ],

  // OOP-140: Object-Oriented Programming
  'OOP-140': [
    { id:1, title:'Object-Oriented Programming – Crash Course',             videoId:'SiBw7os-8OI', channel:'freeCodeCamp',        duration:'30m',    durationSeconds:1800,  topic:'OOP Fundamentals' },
    { id:2, title:'4 Pillars of OOP',                                       videoId:'1ONhXmQuWP4', channel:'Web Dev Simplified',   duration:'15m',    durationSeconds:900,   topic:'Encapsulation, Inheritance, Polymorphism, Abstraction' },
    { id:3, title:'SOLID Principles – The Definitive Guide',                videoId:'_jDNAkmL-rw', channel:'Amigoscode',           duration:'1h 20m', durationSeconds:4800,  topic:'SOLID Principles' },
    { id:4, title:'Design Patterns in Python',                              videoId:'bsyjSW46TDg', channel:'freeCodeCamp',        duration:'1h 44m', durationSeconds:6240,  topic:'Design Patterns' },
    { id:5, title:'UML Class Diagrams Tutorial',                            videoId:'UI6lqHOVHic', channel:'Lucidchart',           duration:'11m',    durationSeconds:660,   topic:'UML & Modelling' },
    { id:6, title:'Dependency Injection Explained',                         videoId:'EPv9-cHEmQw', channel:'Web Dev Simplified',   duration:'14m',    durationSeconds:840,   topic:'DI & IoC' },
    { id:7, title:'Refactoring Code – Clean Code Techniques',               videoId:'D4auWwMsEnY', channel:'Traversy Media',       duration:'24m',    durationSeconds:1440,  topic:'Clean Code' },
  ],

  // SQL-150: SQL & Databases
  'SQL-150': [
    { id:1, title:'SQL Tutorial – Full Database Course for Beginners',       videoId:'HXV3zeQKqGY', channel:'freeCodeCamp',        duration:'4h 20m', durationSeconds:15600, topic:'SQL Basics' },
    { id:2, title:'MySQL – The Full Course',                                 videoId:'ER8oKX5myE0', channel:'freeCodeCamp',        duration:'3h 10m', durationSeconds:11400, topic:'MySQL Mastery' },
    { id:3, title:'Advanced SQL – Window Functions',                         videoId:'H6OTMoXjNiM', channel:'Alex The Analyst',    duration:'35m',    durationSeconds:2100,  topic:'Window Functions' },
    { id:4, title:'Database Normalization – 1NF 2NF 3NF BCNF',              videoId:'GFQaEYEc8_0', channel:'Decomplexify',         duration:'30m',    durationSeconds:1800,  topic:'Normalisation' },
    { id:5, title:'Transactions and ACID Properties',                        videoId:'pomxJOFVcQs', channel:'Decomplexify',         duration:'22m',    durationSeconds:1320,  topic:'Transactions & ACID' },
    { id:6, title:'Indexes in SQL – Full Course',                            videoId:'-qNSXK7s7_w', channel:'Decomplexify',         duration:'28m',    durationSeconds:1680,  topic:'Indexing & Performance' },
    { id:7, title:'PostgreSQL Tutorial – Full Course',                       videoId:'SpfIwlAYaKk', channel:'freeCodeCamp',        duration:'4h 19m', durationSeconds:15540, topic:'PostgreSQL Deep Dive' },
  ],

  // DBMS-160: Database Management Systems
  'DBMS-160': [
    { id:1, title:'DBMS Complete Course – Theory & Practicals',             videoId:'6Iu45VZZoBo', channel:"Jenny's Lectures",     duration:'10h+',   durationSeconds:36000, topic:'DBMS Theory' },
    { id:2, title:'ER Diagram – Entity Relationship Model',                 videoId:'QpdhBUYk7Kk', channel:'Lucidchart',           duration:'15m',    durationSeconds:900,   topic:'ER Modelling' },
    { id:3, title:'Relational Algebra – DBMS',                              videoId:'wh9SRj5z5Q8', channel:'Gate Smashers',        duration:'38m',    durationSeconds:2280,  topic:'Relational Algebra' },
    { id:4, title:'Indexing in DBMS',                                       videoId:'aZjYr87r1b8', channel:'Gate Smashers',        duration:'45m',    durationSeconds:2700,  topic:'B+ Trees & Indexing' },
    { id:5, title:'Concurrency Control in DBMS',                            videoId:'3V9l2mvb8mY', channel:'Gate Smashers',        duration:'55m',    durationSeconds:3300,  topic:'Concurrency Control' },
    { id:6, title:'Deadlock in DBMS',                                       videoId:'UVo9mGARkhQ', channel:'Neso Academy',         duration:'25m',    durationSeconds:1500,  topic:'Deadlock & Recovery' },
    { id:7, title:'NoSQL vs SQL – Which One Should You Use?',               videoId:'QwevGzVu_zk', channel:'Academind',            duration:'19m',    durationSeconds:1140,  topic:'NoSQL vs Relational' },
  ],

  // OS-170: Operating Systems
  'OS-170': [
    { id:1, title:'Operating Systems – Full Course',                        videoId:'mXw9ruZaxKs', channel:'Neso Academy',         duration:'22h+',   durationSeconds:36000, topic:'OS Foundations' },
    { id:2, title:'Process Management in OS',                               videoId:'OrM7nZcxXZU', channel:'Gate Smashers',        duration:'48m',    durationSeconds:2880,  topic:'Processes & Threads' },
    { id:3, title:'CPU Scheduling Algorithms',                              videoId:'BZos4pWN6xE', channel:'Gate Smashers',        duration:'52m',    durationSeconds:3120,  topic:'CPU Scheduling' },
    { id:4, title:'Memory Management in OS',                                videoId:'qdkBMv-dPnQ', channel:'Gate Smashers',        duration:'50m',    durationSeconds:3000,  topic:'Memory Management' },
    { id:5, title:'Deadlock in Operating Systems',                          videoId:'UVo9mGARkhQ', channel:'Neso Academy',         duration:'25m',    durationSeconds:1500,  topic:'Deadlock' },
    { id:6, title:'File Systems in OS',                                     videoId:'PQrDpCkr3_s', channel:'Gate Smashers',        duration:'40m',    durationSeconds:2400,  topic:'File Systems' },
    { id:7, title:'Virtual Memory – OS Concepts',                           videoId:'pj6qrCH5pLg', channel:'Neso Academy',         duration:'30m',    durationSeconds:1800,  topic:'Virtual Memory & Paging' },
  ],

  // CN-180: Computer Networks
  'CN-180': [
    { id:1, title:'Computer Networking Full Course',                        videoId:'IPvYjXCsTg8', channel:'freeCodeCamp',        duration:'9h 25m', durationSeconds:33900, topic:'Networking Fundamentals' },
    { id:2, title:'OSI Model Explained',                                    videoId:'vv4y_uOneC0', channel:'TechTerms',            duration:'13m',    durationSeconds:780,   topic:'OSI Model & TCP/IP' },
    { id:3, title:'IP Addressing and Subnetting',                           videoId:'rs-hRW3XMIU', channel:'Sunny Classroom',      duration:'55m',    durationSeconds:3300,  topic:'IP Addressing & Subnetting' },
    { id:4, title:'TCP vs UDP – Key Differences',                           videoId:'uwoD5YsGACg', channel:'TechTerms',            duration:'10m',    durationSeconds:600,   topic:'TCP vs UDP' },
    { id:5, title:'DNS Explained',                                          videoId:'72snZctFFtA', channel:'Techquickie',          duration:'6m',     durationSeconds:360,   topic:'DNS & HTTP' },
    { id:6, title:'Network Security – Full Course',                         videoId:'qiQR5rTSshw', channel:'freeCodeCamp',        duration:'3h 10m', durationSeconds:11400, topic:'Network Security' },
    { id:7, title:'HTTP Crash Course & Exploration',                        videoId:'iYM2zFP3Zn0', channel:'Traversy Media',       duration:'38m',    durationSeconds:2280,  topic:'HTTP / HTTPS' },
  ],

  // WEBDEV-190: Web Development (Full-Stack)
  'WEBDEV-190': [
    { id:1, title:'Web Development Full Course – 11 Hours',                 videoId:'nu_pCVPKzTk', channel:'freeCodeCamp',        duration:'11h',    durationSeconds:39600, topic:'Web Dev Overview' },
    { id:2, title:'HTML & CSS Full Course – Beginner to Pro',               videoId:'mU6anWqZJcc', channel:'SuperSimpleDev',       duration:'6h 31m', durationSeconds:23460, topic:'HTML & CSS' },
    { id:3, title:'JavaScript Full Course',                                 videoId:'PkZNo7MFNFg', channel:'freeCodeCamp',        duration:'3h 26m', durationSeconds:12360, topic:'JavaScript' },
    { id:4, title:'React Full Course',                                      videoId:'bMknfKXIFA8', channel:'freeCodeCamp',        duration:'4h 01m', durationSeconds:14460, topic:'React' },
    { id:5, title:'Node.js Full Course',                                    videoId:'Oe421EPjeBE', channel:'freeCodeCamp',        duration:'7h 40m', durationSeconds:27600, topic:'Node.js & Express' },
    { id:6, title:'Full-Stack Web App with MERN',                           videoId:'7CqJlxBYj-M', channel:'Traversy Media',       duration:'1h 00m', durationSeconds:3600,  topic:'Full-Stack MERN' },
    { id:7, title:'Responsive Web Design Certification – Full Course',      videoId:'srvUrASNj0s', channel:'freeCodeCamp',        duration:'4h 03m', durationSeconds:14580, topic:'Responsive Design' },
  ],

  // API-200: REST APIs
  'API-200': [
    { id:1, title:'REST API Crash Course – Introduction + Full Example',    videoId:'qbLc5a9LMkk', channel:'Caleb Curry',          duration:'52m',    durationSeconds:3120,  topic:'REST Fundamentals' },
    { id:2, title:'REST API Design Best Practices',                         videoId:'_7UQPve99r4', channel:'Web Dev Simplified',   duration:'20m',    durationSeconds:1200,  topic:'API Design Principles' },
    { id:3, title:'Build a REST API with Node.js & Express',                videoId:'l8WPWK9mS5M', channel:'Web Dev Simplified',   duration:'30m',    durationSeconds:1800,  topic:'Node REST API' },
    { id:4, title:'JWT Authentication – Node & Express',                    videoId:'mbsmsi7l3r4', channel:'Traversy Media',       duration:'1h 00m', durationSeconds:3600,  topic:'JWT Auth' },
    { id:5, title:'API Testing with Postman',                               videoId:'VywxIQ2ZXw4', channel:'freeCodeCamp',        duration:'2h 00m', durationSeconds:7200,  topic:'Testing APIs' },
    { id:6, title:'GraphQL Full Course',                                    videoId:'ed8SaKjLGnc', channel:'freeCodeCamp',        duration:'6h 28m', durationSeconds:23280, topic:'GraphQL & REST Comparison' },
    { id:7, title:'OpenAPI & Swagger Tutorial',                             videoId:'DsMdMiXOeHA', channel:'Traversy Media',       duration:'40m',    durationSeconds:2400,  topic:'API Documentation' },
  ],

  // GIT-205: Git & GitHub
  'GIT-205': [
    { id:1, title:'Git and GitHub for Beginners – Crash Course',            videoId:'RGOj5yH7evk', channel:'freeCodeCamp',        duration:'1h 08m', durationSeconds:4080,  topic:'Git Basics' },
    { id:2, title:'Git Branching and Merging – Detailed Tutorial',          videoId:'Q1kHG842HoI', channel:'The Net Ninja',        duration:'14m',    durationSeconds:840,   topic:'Branching & Merging' },
    { id:3, title:'Git Rebase vs Merge',                                    videoId:'0chZFIZLR_0', channel:'Academind',            duration:'15m',    durationSeconds:900,   topic:'Rebase & Merge Strategies' },
    { id:4, title:'GitHub Actions – Full Tutorial',                         videoId:'R8_veQiYBjI', channel:'TechWorld with Nana',  duration:'2h 11m', durationSeconds:7860,  topic:'CI/CD with GitHub Actions' },
    { id:5, title:'Git for Professionals – Tips & Tricks',                  videoId:'Uszj_k0DGsg', channel:'freeCodeCamp',        duration:'40m',    durationSeconds:2400,  topic:'Advanced Git' },
    { id:6, title:'How to Write Good Commit Messages',                      videoId:'OJqUWvl7VHk', channel:'Fireship',             duration:'5m',     durationSeconds:300,   topic:'Commit Conventions' },
    { id:7, title:'GitHub Pull Requests in 100 Seconds',                    videoId:'8lGpZkjnkt4', channel:'Fireship',             duration:'2m',     durationSeconds:120,   topic:'PR Workflow' },
  ],

  // TEST-215: Software Testing
  'TEST-215': [
    { id:1, title:'Software Testing Crash Course',                          videoId:'LdnlEdhc6Ys', channel:'freeCodeCamp',        duration:'2h 08m', durationSeconds:7680,  topic:'Testing Fundamentals' },
    { id:2, title:'Unit Testing in Python – Unittest Framework',            videoId:'6tNS--WetLI', channel:'Corey Schafer',        duration:'39m',    durationSeconds:2340,  topic:'Unit Testing' },
    { id:3, title:'Test-Driven Development – TDD in Python',                videoId:'ibVSPVz2LAA', channel:'freeCodeCamp',        duration:'1h 22m', durationSeconds:4920,  topic:'TDD' },
    { id:4, title:'Jest Crash Course – Unit Testing in JavaScript',         videoId:'7r4xVDI2vho', channel:'Traversy Media',       duration:'1h 10m', durationSeconds:4200,  topic:'Jest & JS Testing' },
    { id:5, title:'Cypress End-to-End Testing',                             videoId:'BQqzfHQkREo', channel:'freeCodeCamp',        duration:'2h 47m', durationSeconds:10020, topic:'E2E Testing' },
    { id:6, title:'API Testing with Postman',                               videoId:'VywxIQ2ZXw4', channel:'freeCodeCamp',        duration:'2h 00m', durationSeconds:7200,  topic:'Integration & API Testing' },
    { id:7, title:'Software Testing – ISTQB Foundation Course',             videoId:'J9ejsvs7e4k', channel:'Guru99',              duration:'3h 20m', durationSeconds:12000, topic:'ISTQB & Test Strategy' },
  ],

  // CLOUD-225: Cloud Computing
  'CLOUD-225': [
    { id:1, title:'Cloud Computing Full Course',                            videoId:'M988_fsOSWo', channel:'Simplilearn',          duration:'11h',    durationSeconds:39600, topic:'Cloud Fundamentals' },
    { id:2, title:'AWS Certified Cloud Practitioner – Full Course',         videoId:'SOTamWNgDKc', channel:'freeCodeCamp',        duration:'13h 58m',durationSeconds:50280, topic:'AWS Essentials' },
    { id:3, title:'Google Cloud Full Course',                               videoId:'IUU6OR8yHCc', channel:'Google Cloud',         duration:'7h 35m', durationSeconds:27300, topic:'GCP Fundamentals' },
    { id:4, title:'Microsoft Azure Full Course',                            videoId:'NKEFWyqJ5XA', channel:'freeCodeCamp',        duration:'11h 27m',durationSeconds:41220, topic:'Azure Essentials' },
    { id:5, title:'Serverless Computing Explained',                         videoId:'vxJobGtqKVM', channel:'IBM Technology',       duration:'4m',     durationSeconds:240,   topic:'Serverless & FaaS' },
    { id:6, title:'Terraform Full Course',                                  videoId:'SLB_c_ayRMo', channel:'freeCodeCamp',        duration:'2h 30m', durationSeconds:9000,  topic:'Infrastructure as Code' },
    { id:7, title:'Cloud Security Tutorial',                                videoId:'d_QLFRt0qdg', channel:'Simplilearn',          duration:'45m',    durationSeconds:2700,  topic:'Cloud Security' },
  ],

  // DOCKER-230: Docker & Containers
  'DOCKER-230': [
    { id:1, title:'Docker Tutorial for Beginners – Full Course',            videoId:'pTFZFxd5lg8', channel:'TechWorld with Nana',  duration:'3h 36m', durationSeconds:12960, topic:'Docker Basics' },
    { id:2, title:'Docker Compose Tutorial',                                videoId:'HG6yIjggzvY', channel:'TechWorld with Nana',  duration:'1h 56m', durationSeconds:6960,  topic:'Docker Compose' },
    { id:3, title:'Kubernetes Tutorial for Beginners – Full Course',        videoId:'X48VuDVv0do', channel:'TechWorld with Nana',  duration:'5h 59m', durationSeconds:21540, topic:'Kubernetes Basics' },
    { id:4, title:'Docker Networking',                                      videoId:'bKFMS5C4CG0', channel:'TechWorld with Nana',  duration:'27m',    durationSeconds:1620,  topic:'Container Networking' },
    { id:5, title:'Docker Security Best Practices',                         videoId:'JE2PJbbpjsM', channel:'TechWorld with Nana',  duration:'13m',    durationSeconds:780,   topic:'Container Security' },
    { id:6, title:'CI/CD with Docker and GitHub Actions',                   videoId:'R8_veQiYBjI', channel:'TechWorld with Nana',  duration:'2h 11m', durationSeconds:7860,  topic:'CI/CD Pipeline' },
    { id:7, title:'Docker & Kubernetes Full Course – DevOps',               videoId:'Wf2eSG3owoA', channel:'freeCodeCamp',        duration:'4h 20m', durationSeconds:15600, topic:'Full DevOps Workflow' },
  ],

  // SEC-240: Cybersecurity
  'SEC-240': [
    { id:1, title:'Cybersecurity Full Course for Beginners',                videoId:'hXSFdwIIsNU', channel:'freeCodeCamp',        duration:'15h 22m',durationSeconds:55320, topic:'Security Fundamentals' },
    { id:2, title:'Ethical Hacking Full Course',                            videoId:'3Kq1MIfTWCE', channel:'freeCodeCamp',        duration:'15h 00m',durationSeconds:54000, topic:'Ethical Hacking' },
    { id:3, title:'Network Security Full Course',                           videoId:'qiQR5rTSshw', channel:'freeCodeCamp',        duration:'3h 10m', durationSeconds:11400, topic:'Network Security' },
    { id:4, title:'Web Application Security – OWASP Top 10',               videoId:'_Z9RmSe-wSs', channel:'freeCodeCamp',        duration:'1h 20m', durationSeconds:4800,  topic:'OWASP & Web Security' },
    { id:5, title:'Cryptography Full Course',                               videoId:'AQDCe585Lnc', channel:'freeCodeCamp',        duration:'11h',    durationSeconds:39600, topic:'Cryptography' },
    { id:6, title:'Linux for Ethical Hackers – Full Course',                videoId:'lZAoFs75_cs', channel:'freeCodeCamp',        duration:'5h 03m', durationSeconds:18180, topic:'Linux & Penetration Testing' },
    { id:7, title:'Digital Forensics Full Course',                          videoId:'KmoHkb7YMnI', channel:'freeCodeCamp',        duration:'3h 43m', durationSeconds:13380, topic:'Digital Forensics' },
  ],

  // SD-250: System Design
  'SD-250': [
    { id:1, title:'System Design Interview – Full Course',                  videoId:'rnZNcLLFI9E', channel:'freeCodeCamp',        duration:'3h 30m', durationSeconds:12600, topic:'System Design Fundamentals' },
    { id:2, title:'Scalability & System Design for Developers',             videoId:'SqcXvc3ZmRU', channel:'Gaurav Sen',           duration:'1h 10m', durationSeconds:4200,  topic:'Scalability Patterns' },
    { id:3, title:'Designing a URL Shortener – System Design',              videoId:'fMZMm_0ZhK4', channel:'Gaurav Sen',           duration:'22m',    durationSeconds:1320,  topic:'URL Shortener Case Study' },
    { id:4, title:'CAP Theorem Simplified',                                 videoId:'BHqjEjzAicA', channel:'ByteByteGo',           duration:'6m',     durationSeconds:360,   topic:'CAP Theorem' },
    { id:5, title:'Database Sharding Explained',                            videoId:'hdxdhCpgYo8', channel:'ByteByteGo',           duration:'9m',     durationSeconds:540,   topic:'Sharding & Partitioning' },
    { id:6, title:'Load Balancers Explained',                               videoId:'K0Ta65OqQkY', channel:'ByteByteGo',           duration:'12m',    durationSeconds:720,   topic:'Load Balancing' },
    { id:7, title:'Microservices vs Monolith',                              videoId:'NdeTGlZ__Do', channel:'IBM Technology',        duration:'6m',     durationSeconds:360,   topic:'Architecture Patterns' },
  ],

  // AGILE-260: SDLC & Agile
  'AGILE-260': [
    { id:1, title:'Software Development Life Cycle (SDLC) – Full Course',   videoId:'i-QyW8D3ei0', channel:'Simplilearn',          duration:'1h',     durationSeconds:3600,  topic:'SDLC Models' },
    { id:2, title:'Agile Methodology – Full Course',                        videoId:'Z9QbYZh1YXY', channel:'freeCodeCamp',        duration:'3h 10m', durationSeconds:11400, topic:'Agile Fundamentals' },
    { id:3, title:'Scrum in Under 20 Minutes',                              videoId:'XU0llRltyFM', channel:'Axosoft',              duration:'17m',    durationSeconds:1020,  topic:'Scrum Framework' },
    { id:4, title:'Kanban vs Scrum',                                        videoId:'rIaz-l1Kf8w', channel:'Atlassian',            duration:'3m',     durationSeconds:180,   topic:'Kanban & Scrum Comparison' },
    { id:5, title:'Git Feature Branch Workflow',                            videoId:'Bc6WWbxDfqU', channel:'Atlassian',            duration:'7m',     durationSeconds:420,   topic:'Version Control in Agile' },
    { id:6, title:'CI/CD Pipeline Explained',                               videoId:'42UP1fxi2SY', channel:'IBM Technology',       duration:'8m',     durationSeconds:480,   topic:'CI/CD Integration' },
    { id:7, title:'Product Backlog Refinement – Agile',                     videoId:'HkiZ8WE-fGo', channel:'Scrum.org',            duration:'25m',    durationSeconds:1500,  topic:'Sprint Planning' },
  ],

  // DEBUG-270: Debugging
  'DEBUG-270': [
    { id:1, title:'Debugging Tips – How to Debug Your Code',                videoId:'gaminoBsQx0', channel:'Traversy Media',       duration:'20m',    durationSeconds:1200,  topic:'Debugging Fundamentals' },
    { id:2, title:'Chrome DevTools – Full Tutorial',                        videoId:'x4q86IjJFag', channel:'freeCodeCamp',        duration:'1h 47m', durationSeconds:6420,  topic:'Browser DevTools' },
    { id:3, title:'VS Code Debugging Tutorial',                             videoId:'2oFKNL7vYV8', channel:'Fireship',             duration:'8m',     durationSeconds:480,   topic:'IDE Debugger' },
    { id:4, title:'GDB Debugger Tutorial for C/C++',                        videoId:'bWH-nL7v5F4', channel:'CS Dojo',             duration:'15m',    durationSeconds:900,   topic:'GDB Debugger' },
    { id:5, title:'Python Debugging with pdb',                              videoId:'ChuU3NlYRLQ', channel:'Corey Schafer',        duration:'24m',    durationSeconds:1440,  topic:'Python Debugger' },
    { id:6, title:'How to Read Stack Traces',                               videoId:'o_iqpFwM7ok', channel:'Web Dev Simplified',   duration:'12m',    durationSeconds:720,   topic:'Stack Traces & Errors' },
    { id:7, title:'Logging Best Practices',                                 videoId:'jxmzY9soFXg', channel:'Corey Schafer',        duration:'20m',    durationSeconds:1200,  topic:'Logging & Monitoring' },
  ],

  // COMM-280: Communication & Interview Skills
  'COMM-280': [
    { id:1, title:'Technical Interview Prep – Full Course',                 videoId:'1qw5ITr3k9E', channel:'freeCodeCamp',        duration:'5h 11m', durationSeconds:18660, topic:'Interview Preparation' },
    { id:2, title:'How to Introduce Yourself in an Interview',              videoId:'kayOhGRcNt4', channel:'Jeff Su',              duration:'7m',     durationSeconds:420,   topic:'Self-Introduction' },
    { id:3, title:'Behavioural Interview Questions – STAR Method',          videoId:'0nN7Q7DrI68', channel:'Jeff Su',              duration:'11m',    durationSeconds:660,   topic:'Behavioural Questions' },
    { id:4, title:'How to Answer Technical Questions',                      videoId:'WnPLzgM3DtQ', channel:'CS Dojo',             duration:'16m',    durationSeconds:960,   topic:'Technical Q&A Skills' },
    { id:5, title:'Resume Writing for Software Engineers',                  videoId:'J5gy9iqjwXM', channel:'CS Dojo',             duration:'19m',    durationSeconds:1140,  topic:'Resume Building' },
    { id:6, title:'LinkedIn Profile Optimization for Developers',           videoId:'UY_pKXy6oec', channel:'Traversy Media',       duration:'23m',    durationSeconds:1380,  topic:'LinkedIn & Networking' },
    { id:7, title:'System Design Interview – How to Approach',              videoId:'0163cssT0-E', channel:'Exponent',             duration:'20m',    durationSeconds:1200,  topic:'System Design Interviews' },
  ],

  // ══════════════════════════════════════════════════════════════════════
  //  NEW SUBJECT COURSES — Java, Cloud, OS, DBMS
  // ══════════════════════════════════════════════════════════════════════

  // CPP-120 also covers Java — videos already included above via CPP-120
  // Adding a dedicated Java-focused entry reachable from skill tag 'java'
  'JAVA-290': [
    { id:1, title:'Java Full Course for Beginners',                         videoId:'GoXwIVyNvX0', channel:'Programming w/ Mosh', duration:'2h 30m', durationSeconds:9000,  topic:'Java Fundamentals' },
    { id:2, title:'Java OOP – Full Tutorial',                               videoId:'a199g9zqQfY', channel:'Amigoscode',           duration:'30m',    durationSeconds:1800,  topic:'OOP in Java' },
    { id:3, title:'Java Collections Framework',                             videoId:'GdAon80-0KA', channel:'Amigoscode',           duration:'38m',    durationSeconds:2280,  topic:'Collections & Generics' },
    { id:4, title:'Java Exception Handling',                                videoId:'1XAfapkBQjk', channel:'Programming w/ Mosh', duration:'30m',    durationSeconds:1800,  topic:'Exceptions & Error Handling' },
    { id:5, title:'Java Multithreading & Concurrency',                      videoId:'r_MbozD32eo', channel:'Amigoscode',           duration:'52m',    durationSeconds:3120,  topic:'Threads & Concurrency' },
    { id:6, title:'Spring Boot Tutorial for Beginners',                     videoId:'9SGDpanrc8U', channel:'Amigoscode',           duration:'2h 25m', durationSeconds:8700,  topic:'Spring Boot & REST APIs' },
    { id:7, title:'Java Design Patterns – Full Course',                     videoId:'v9ejT8FO-7I', channel:'freeCodeCamp',        duration:'1h 52m', durationSeconds:6720,  topic:'Design Patterns in Java' },
  ],

  // CLOUD-225 already exists above; adding a second entry for the 'cloud' skill tag
  'CLOUD-290': [
    { id:1, title:'Cloud Computing Full Course',                            videoId:'M988_fsOSWo', channel:'Simplilearn',          duration:'11h',    durationSeconds:39600, topic:'Cloud Fundamentals' },
    { id:2, title:'AWS Certified Cloud Practitioner – Full Course',         videoId:'SOTamWNgDKc', channel:'freeCodeCamp',        duration:'13h 58m',durationSeconds:50280, topic:'AWS Essentials' },
    { id:3, title:'What is Cloud Computing?',                               videoId:'M988_fsOSWo', channel:'Simplilearn',          duration:'11h',    durationSeconds:3600,  topic:'Cloud Service Models' },
    { id:4, title:'Serverless Computing Explained',                         videoId:'vxJobGtqKVM', channel:'IBM Technology',       duration:'4m',     durationSeconds:240,   topic:'Serverless & FaaS' },
    { id:5, title:'Terraform Full Course',                                  videoId:'SLB_c_ayRMo', channel:'freeCodeCamp',        duration:'2h 30m', durationSeconds:9000,  topic:'Infrastructure as Code' },
    { id:6, title:'Docker and Kubernetes – Full Course',                    videoId:'Wf2eSG3owoA', channel:'freeCodeCamp',        duration:'4h 20m', durationSeconds:15600, topic:'Containers & Orchestration' },
    { id:7, title:'Cloud Security Tutorial',                                videoId:'d_QLFRt0qdg', channel:'Simplilearn',          duration:'45m',    durationSeconds:2700,  topic:'Cloud Security' },
  ],
};

/**
 * Alternative video options for every module in the curated library.
 * Key: 'COURSE_CODE-moduleId'  (e.g. 'JS-201-1' for JS-201 module 1)
 * Value: array of 5 alternative videos from different channels.
 *
 * Each alternative carries the same shape fields needed by the player and
 * the track-video endpoint: { title, videoId, channel, duration, durationSeconds }
 *
 * The student must watch ≥90% of ANY ONE video (primary OR alternative) to
 * complete the module. Only the first completion per module earns credit.
 */
const ALTERNATIVES = {
  // ── WEB-101 ──────────────────────────────────────────────────────────────
  'WEB-101-1': [
    { title:'HTML Tutorial for Beginners',                 videoId:'it1rTvBcfRg', channel:'Programming w/ Mosh', duration:'1h 00m', durationSeconds:3600 },
    { title:'HTML Full Course',                            videoId:'mU6anWqZJcc', channel:'SuperSimpleDev',       duration:'6h 31m', durationSeconds:23460 },
    { title:'HTML Crash Course for Absolute Beginners',    videoId:'UB1O30fR-EE', channel:'Traversy Media',       duration:'1h 00m', durationSeconds:3600 },
    { title:'HTML for Beginners',                          videoId:'MDLn5-zSQQI', channel:'Bro Code',             duration:'1h 00m', durationSeconds:3600 },
    { title:'HTML & CSS – The VERY Basics',                videoId:'EiNiSFIPIQE', channel:'The Net Ninja',        duration:'30m',    durationSeconds:1800 },
  ],
  'WEB-101-2': [
    { title:'HTML Semantic Elements',                      videoId:'kX3TfdUqpuU', channel:'freeCodeCamp',         duration:'48m',    durationSeconds:2880 },
    { title:'Semantic HTML5',                              videoId:'dEBskaIVVOY', channel:'Traversy Media',       duration:'15m',    durationSeconds:900  },
    { title:'HTML5 Semantic Tags Explained',               videoId:'ZThjM3jPaUI', channel:'Web Dev Simplified',   duration:'12m',    durationSeconds:720  },
    { title:'Semantic HTML – Full Explanation',            videoId:'qy_v3OBjmLg', channel:'Kevin Powell',         duration:'20m',    durationSeconds:1200 },
    { title:'Learn HTML5 Semantic Elements',               videoId:'DCsvQaJrM68', channel:'Academind',            duration:'18m',    durationSeconds:1080 },
  ],
  'WEB-101-3': [
    { title:'CSS Crash Course for Absolute Beginners',     videoId:'yfoY53QXEnI', channel:'Traversy Media',       duration:'1h 25m', durationSeconds:5100 },
    { title:'CSS Tutorial for Beginners',                  videoId:'wRNinF7YQqQ', channel:'The Net Ninja',        duration:'4h 30m', durationSeconds:16200 },
    { title:'CSS Full Course for Beginners',               videoId:'G3e-cpL7ofc', channel:'Dave Gray',            duration:'11h 25m',durationSeconds:41100 },
    { title:'Learn CSS in 20 Minutes',                     videoId:'1PnVor36_40', channel:'Web Dev Simplified',   duration:'20m',    durationSeconds:1200 },
    { title:'CSS for Beginners',                           videoId:'nu_pCVPKzTk', channel:'SuperSimpleDev',       duration:'11h',    durationSeconds:39600 },
  ],
  'WEB-101-4': [
    { title:'Flexbox Tutorial – CSS Flexbox',              videoId:'tXIhdp5R7sc', channel:'The Net Ninja',        duration:'1h 00m', durationSeconds:3600 },
    { title:'Learn Flexbox in 15 Minutes',                 videoId:'fYq5PXgSsbE', channel:'Web Dev Simplified',   duration:'15m',    durationSeconds:900  },
    { title:'CSS Flexbox in 100 Seconds',                  videoId:'K74l26pE4YA', channel:'Fireship',             duration:'2m',     durationSeconds:120  },
    { title:'Flexbox Froggy & Tutorial',                   videoId:'u044iM9xsWU', channel:'Kevin Powell',         duration:'13m',    durationSeconds:780  },
    { title:'CSS Flexbox Crash Course',                    videoId:'o-vsmaehHCc', channel:'Dev Ed',               duration:'30m',    durationSeconds:1800 },
  ],
  'WEB-101-5': [
    { title:'CSS Grid Layout Crash Course',                videoId:'jV8B24rSN5o', channel:'Traversy Media',       duration:'40m',    durationSeconds:2400 },
    { title:'Learn CSS Grid the Easy Way',                 videoId:'rg7Fvvl3taU', channel:'Kevin Powell',         duration:'19m',    durationSeconds:1140 },
    { title:'CSS Grid Tutorial for Beginners',             videoId:'9zBsdzdE4sM', channel:'The Net Ninja',        duration:'1h 00m', durationSeconds:3600 },
    { title:'CSS Grid in 100 Seconds',                     videoId:'uuOXPWCh-6o', channel:'Fireship',             duration:'2m',     durationSeconds:120  },
    { title:'CSS Grid – From Basics to Advanced',          videoId:'t6CBKf8K_Ac', channel:'Web Dev Simplified',   duration:'25m',    durationSeconds:1500 },
  ],
  'WEB-101-6': [
    { title:'Git Tutorial for Beginners',                  videoId:'8JJ101D3knE', channel:'Programming w/ Mosh', duration:'1h 00m', durationSeconds:3600 },
    { title:'Git Tutorial for Beginners – Full Course',    videoId:'DVRQoVRzMIY', channel:'Traversy Media',       duration:'40m',    durationSeconds:2400 },
    { title:'Git for Beginners',                           videoId:'apGV9Kg7ics', channel:'The Net Ninja',        duration:'40m',    durationSeconds:2400 },
    { title:'Git & GitHub in Plain English',               videoId:'mJ-qvsxPHpY', channel:'No Starch Press',      duration:'1h 00m', durationSeconds:3600 },
    { title:'Complete Git Guide',                          videoId:'Uszj_k0DGsg', channel:'freeCodeCamp',         duration:'40m',    durationSeconds:2400 },
  ],
  'WEB-101-7': [
    { title:'Responsive Web Design Tutorial',              videoId:'ZYV6dYtz4HA', channel:'Traversy Media',       duration:'1h 00m', durationSeconds:3600 },
    { title:'Build a Responsive Website',                  videoId:'p0bGHP-PXD4', channel:'Kevin Powell',         duration:'2h 00m', durationSeconds:7200 },
    { title:'Responsive Design – From Beginner to Expert',videoId:'x4u1yp3Mskg', channel:'The Net Ninja',        duration:'1h 00m', durationSeconds:3600 },
    { title:'Learn Responsive Web Design',                 videoId:'bn-DQCifeQQ', channel:'Web Dev Simplified',   duration:'30m',    durationSeconds:1800 },
    { title:'CSS Responsive Layout Tutorial',              videoId:'aook54SsfhY', channel:'Dev Ed',               duration:'40m',    durationSeconds:2400 },
  ],
  // ── JS-201 ───────────────────────────────────────────────────────────────
  'JS-201-1': [
    { title:'JavaScript Tutorial for Beginners',           videoId:'W6NZfCO5SIk', channel:'Programming w/ Mosh', duration:'1h 00m', durationSeconds:3600 },
    { title:'JavaScript Full Course for Beginners',        videoId:'lfmg-EJ8gm4', channel:'Bro Code',             duration:'12h',    durationSeconds:43200 },
    { title:'JavaScript Crash Course for Beginners',       videoId:'hdI2bqOjy3c', channel:'Traversy Media',       duration:'1h 40m', durationSeconds:6000 },
    { title:'JavaScript Tutorial',                         videoId:'EerdGm-ehJQ', channel:'The Net Ninja',        duration:'9h 55m', durationSeconds:35700 },
    { title:'Learn JavaScript in 1 Hour',                  videoId:'W6NZfCO5SIk', channel:'Programming w/ Mosh', duration:'1h 00m', durationSeconds:3600 },
  ],
  'JS-201-2': [
    { title:'JavaScript ES6 Tutorial',                     videoId:'NCwa_xi0Uuc', channel:'The Net Ninja',        duration:'4h',     durationSeconds:14400 },
    { title:'JavaScript ES6 and Beyond',                   videoId:'NCwa_xi0Uuc', channel:'Traversy Media',       duration:'40m',    durationSeconds:2400 },
    { title:'Modern JavaScript from the Beginning',        videoId:'BI1o2H9z9fo', channel:'Traversy Media',       duration:'6h 31m', durationSeconds:23460 },
    { title:'JavaScript Modules Explained',                videoId:'qgRUr-YUk1Q', channel:'Web Dev Simplified',   duration:'13m',    durationSeconds:780  },
    { title:'ES6 Classes and OOP',                         videoId:'RBLIm5LMrmc', channel:'Academind',            duration:'40m',    durationSeconds:2400 },
  ],
  'JS-201-3': [
    { title:'JavaScript Promises in 10 Minutes',           videoId:'DHvZLI7Db8E', channel:'Web Dev Simplified',   duration:'10m',    durationSeconds:600  },
    { title:'Async JS Crash Course',                       videoId:'ZYb_ZU8LNxs', channel:'Traversy Media',       duration:'40m',    durationSeconds:2400 },
    { title:'Callbacks, Promises and Async Await',         videoId:'li7FzDHYZpc', channel:'Fireship',             duration:'4m',     durationSeconds:240  },
    { title:'JavaScript Async/Await',                      videoId:'V_Kr9OSfDeU', channel:'The Net Ninja',        duration:'30m',    durationSeconds:1800 },
    { title:'Mastering Async JS',                          videoId:'_8gHHBlbziw', channel:'Academind',            duration:'2h 00m', durationSeconds:7200 },
  ],
  'JS-201-4': [
    { title:'JavaScript Fetch API – Beginners Guide',      videoId:'ubykHUyNi_0', channel:'The Net Ninja',        duration:'30m',    durationSeconds:1800 },
    { title:'Fetch API in 6 Minutes',                      videoId:'c3qWHnJJbSY', channel:'Web Dev Simplified',   duration:'6m',     durationSeconds:360  },
    { title:'JavaScript Fetch and APIs',                   videoId:'N-vSiEDaJX0', channel:'Traversy Media',       duration:'25m',    durationSeconds:1500 },
    { title:'REST API Calls in JavaScript',                videoId:'cuEtnrL9-H0', channel:'The Net Ninja',        duration:'25m',    durationSeconds:1500 },
    { title:'Using Fetch API in JavaScript',               videoId:'drK3biqNxFk', channel:'Academind',            duration:'20m',    durationSeconds:1200 },
  ],
  'JS-201-5': [
    { title:'JavaScript DOM Manipulation',                 videoId:'5fb2aPlgoys', channel:'Traversy Media',       duration:'40m',    durationSeconds:2400 },
    { title:'JavaScript DOM Crash Course',                 videoId:'wiozYyXQEVk', channel:'The Net Ninja',        duration:'4h 00m', durationSeconds:14400 },
    { title:'DOM Manipulation for Beginners',              videoId:'y17RuWkWdn8', channel:'Web Dev Simplified',   duration:'33m',    durationSeconds:1980 },
    { title:'Learn DOM Manipulation',                      videoId:'NO5kUNxGIu0', channel:'Bro Code',             duration:'1h',     durationSeconds:3600 },
    { title:'JavaScript DOM in 18 Minutes',                videoId:'eaLKqoB9Fu0', channel:'Programming w/ Mosh', duration:'18m',    durationSeconds:1080 },
  ],
  'JS-201-6': [
    { title:'JavaScript Testing – Getting Started',        videoId:'FgnxcUQ5vho', channel:'Academind',            duration:'50m',    durationSeconds:3000 },
    { title:'Testing JavaScript with Jest',                videoId:'IPiUDhwnZxA', channel:'Traversy Media',       duration:'50m',    durationSeconds:3000 },
    { title:'Unit Testing in JS with Jest',                videoId:'ajiAl5UNzBU', channel:'The Net Ninja',        duration:'1h 20m', durationSeconds:4800 },
    { title:'JavaScript Unit Test Crash Course',           videoId:'7r4xVDI2vho', channel:'Traversy Media',       duration:'1h 10m', durationSeconds:4200 },
    { title:'Testing JavaScript Apps',                     videoId:'OVNjsIto9xM', channel:'Programming w/ Mosh', duration:'1h 30m', durationSeconds:5400 },
  ],
  'JS-201-7': [
    { title:'Git for JavaScript Developers',               videoId:'DVRQoVRzMIY', channel:'Traversy Media',       duration:'40m',    durationSeconds:2400 },
    { title:'Git Branches Tutorial',                       videoId:'FyAAIHHClqI', channel:'Programming w/ Mosh', duration:'30m',    durationSeconds:1800 },
    { title:'Git Workflow for Teams',                      videoId:'aJnFGMclhU8', channel:'The Net Ninja',        duration:'30m',    durationSeconds:1800 },
    { title:'Collaborating with Git & GitHub',             videoId:'MnUd31TvBoU', channel:'Academind',            duration:'1h 00m', durationSeconds:3600 },
    { title:'Git for Beginners',                           videoId:'apGV9Kg7ics', channel:'The Net Ninja',        duration:'40m',    durationSeconds:2400 },
  ],
  // ── REACT-301 ─────────────────────────────────────────────────────────────
  'REACT-301-1': [
    { title:'React JS Crash Course 2024',                  videoId:'LDB4uaJ87e0', channel:'Traversy Media',       duration:'2h 00m', durationSeconds:7200 },
    { title:'React Tutorial for Beginners',                videoId:'SqcXvc3ZmRU', channel:'Programming w/ Mosh', duration:'1h 00m', durationSeconds:3600 },
    { title:'Learn React in 2024',                         videoId:'RVFAyFWO4go', channel:'The Net Ninja',        duration:'5h 30m', durationSeconds:19800 },
    { title:'React in 100 Seconds',                        videoId:'Tn6-PIqc4UM', channel:'Fireship',             duration:'2m',     durationSeconds:120  },
    { title:'Full Modern React Tutorial',                  videoId:'j942wKiXFu8', channel:'The Net Ninja',        duration:'4h 00m', durationSeconds:14400 },
  ],
  'REACT-301-2': [
    { title:'useState Hook Tutorial',                      videoId:'4pO-HcG2igk', channel:'The Net Ninja',        duration:'30m',    durationSeconds:1800 },
    { title:'React State Management',                      videoId:'35lXWvCuM8o', channel:'Web Dev Simplified',   duration:'13m',    durationSeconds:780  },
    { title:'useState and useReducer',                     videoId:'kK_Wqx3RnHk', channel:'Academind',            duration:'40m',    durationSeconds:2400 },
    { title:'React Hooks Explained',                       videoId:'cF2lQ_gZeA8', channel:'Traversy Media',       duration:'50m',    durationSeconds:3000 },
    { title:'React State – Explained Simply',              videoId:'O6P86uwfdR0', channel:'Bro Code',             duration:'30m',    durationSeconds:1800 },
  ],
  'REACT-301-3': [
    { title:'React Router v6 Tutorial',                    videoId:'oTIJunBa6MA', channel:'The Net Ninja',        duration:'2h 00m', durationSeconds:7200 },
    { title:'React Router in 20 Minutes',                  videoId:'UWYOC8g5N_0', channel:'Web Dev Simplified',   duration:'20m',    durationSeconds:1200 },
    { title:'Client Side Routing in React',                videoId:'Jppuj4BnEoM', channel:'Academind',            duration:'50m',    durationSeconds:3000 },
    { title:'React Router DOM v6',                         videoId:'59IXY5IDrBA', channel:'Traversy Media',       duration:'30m',    durationSeconds:1800 },
    { title:'React Navigation Crash Course',               videoId:'zEQiNFAwDGo', channel:'Bro Code',             duration:'30m',    durationSeconds:1800 },
  ],
  'REACT-301-4': [
    { title:'React Context API Tutorial',                  videoId:'CI7EYWmRDJE', channel:'The Net Ninja',        duration:'30m',    durationSeconds:1800 },
    { title:'useContext Hook',                             videoId:'5LrDIWkK_Bc', channel:'Web Dev Simplified',   duration:'13m',    durationSeconds:780  },
    { title:'React Hooks Tutorial',                        videoId:'TNhaISOUy6Q', channel:'Programming w/ Mosh', duration:'1h 00m', durationSeconds:3600 },
    { title:'Custom Hooks in React',                       videoId:'6ThXsUwLWvc', channel:'Academind',            duration:'40m',    durationSeconds:2400 },
    { title:'React useEffect Hook',                        videoId:'0ZJgIjIuY7U', channel:'Bro Code',             duration:'30m',    durationSeconds:1800 },
  ],
  'REACT-301-5': [
    { title:'React Performance Optimization',              videoId:'shEVNmiz700', channel:'Web Dev Simplified',   duration:'13m',    durationSeconds:780  },
    { title:'useMemo and useCallback Explained',           videoId:'uojLJFt9SngA', channel:'The Net Ninja',       duration:'20m',    durationSeconds:1200 },
    { title:'Optimizing React Apps',                       videoId:'RcbmNMJNRyA', channel:'Academind',            duration:'48m',    durationSeconds:2880 },
    { title:'React Rendering Explained',                   videoId:'dtddkMEGSC0', channel:'Jack Herrington',      duration:'20m',    durationSeconds:1200 },
    { title:'Memoization in React',                        videoId:'3cYtpr-fyRY', channel:'Bro Code',             duration:'15m',    durationSeconds:900  },
  ],
  'REACT-301-6': [
    { title:'Custom React Hooks Tutorial',                 videoId:'6ThXsUwLWvc', channel:'Academind',            duration:'40m',    durationSeconds:2400 },
    { title:'Build Custom Hooks',                          videoId:'J-g9ZJha8FE', channel:'The Net Ninja',        duration:'35m',    durationSeconds:2100 },
    { title:'Custom Hooks in 10 Minutes',                  videoId:'Jl4q2b7X3oQ', channel:'Web Dev Simplified',   duration:'10m',    durationSeconds:600  },
    { title:'Writing Custom Hooks',                        videoId:'0c6znExIqRw', channel:'Fireship',             duration:'10m',    durationSeconds:600  },
    { title:'Advanced React Hooks',                        videoId:'y0HseYIAiPw', channel:'Traversy Media',       duration:'50m',    durationSeconds:3000 },
  ],
  'REACT-301-7': [
    { title:'Build a React App – Full Project',            videoId:'b9eMGE7QtTk', channel:'Traversy Media',       duration:'2h 00m', durationSeconds:7200 },
    { title:'React Project Tutorial for Beginners',        videoId:'XH5OW46yJmE', channel:'Programming w/ Mosh', duration:'1h 00m', durationSeconds:3600 },
    { title:'Build 15 React Projects',                     videoId:'a_7Z7C_JCyo', channel:'freeCodeCamp',         duration:'9h 00m', durationSeconds:32400 },
    { title:'React Full App Walkthrough',                  videoId:'dpw9EHDh2bM', channel:'The Net Ninja',        duration:'4h 00m', durationSeconds:14400 },
    { title:'React Capstone Project',                      videoId:'0riHps91AzE', channel:'Academind',            duration:'3h 00m', durationSeconds:10800 },
  ],
  // ── DATA-210 ──────────────────────────────────────────────────────────────
  'DATA-210-1': [
    { title:'Python Tutorial – Full Course',               videoId:'rfscVS0vtbw', channel:'freeCodeCamp',         duration:'4h 26m', durationSeconds:15960 },
    { title:'Python Crash Course for Beginners',           videoId:'JJmcL1N2KQs', channel:'Traversy Media',       duration:'1h 30m', durationSeconds:5400 },
    { title:'Python for Beginners',                        videoId:'t8pPdKYpowI', channel:'Programming w/ Mosh', duration:'6h 14m', durationSeconds:22440 },
    { title:'Learn Python in 1 Hour',                      videoId:'kqtD5dpn9C8', channel:'Programming w/ Mosh', duration:'1h 00m', durationSeconds:3600 },
    { title:'Python Full Course for Beginners',            videoId:'XKHEtdqhLK8', channel:'Bro Code',             duration:'12h',    durationSeconds:43200 },
  ],
  'DATA-210-2': [
    { title:'Pandas Tutorial for Beginners',               videoId:'ZyhVh-qRZPA', channel:'Corey Schafer',        duration:'2h 00m', durationSeconds:7200 },
    { title:'Data Analysis with Pandas',                   videoId:'e60ItwlZTKM', channel:'Keith Galli',           duration:'1h 00m', durationSeconds:3600 },
    { title:'Learn Pandas in 30 Minutes',                  videoId:'PcvsOaixUh8', channel:'Tech With Tim',         duration:'30m',    durationSeconds:1800 },
    { title:'Pandas Crash Course',                         videoId:'7eh4d9ejTnQ', channel:'Traversy Media',       duration:'40m',    durationSeconds:2400 },
    { title:'Pandas for Data Analysis',                    videoId:'2uvysYbKdjM', channel:'Krish Naik',            duration:'2h 00m', durationSeconds:7200 },
  ],
  'DATA-210-3': [
    { title:'SQL Tutorial – Full Course',                  videoId:'HXV3zeQKqGY', channel:'freeCodeCamp',         duration:'4h 20m', durationSeconds:15600 },
    { title:'Learn SQL in 60 Minutes',                     videoId:'p3qvj9hO_Bo', channel:'Web Dev Simplified',   duration:'60m',    durationSeconds:3600 },
    { title:'SQL for Beginners',                           videoId:'nWeW3sCmD2k', channel:'Amigoscode',            duration:'2h 00m', durationSeconds:7200 },
    { title:'MySQL Beginner Tutorial',                     videoId:'7S_tz1z_5bA', channel:'Programming w/ Mosh', duration:'3h 00m', durationSeconds:10800 },
    { title:'SQL Full Course',                             videoId:'vyBEGnkGEjQ', channel:'Simplilearn',           duration:'3h 30m', durationSeconds:12600 },
  ],
  'DATA-210-4': [
    { title:'Advanced SQL Queries',                        videoId:'NrBJmtD0kEw', channel:'Alex The Analyst',     duration:'1h 10m', durationSeconds:4200 },
    { title:'SQL Window Functions Tutorial',               videoId:'H6OTMoXjNiM', channel:'Alex The Analyst',     duration:'35m',    durationSeconds:2100 },
    { title:'SQL Joins Explained',                         videoId:'9yeOJ0ZMUYw', channel:'Programming w/ Mosh', duration:'30m',    durationSeconds:1800 },
    { title:'Complex SQL Queries',                         videoId:'1VoYLm9sMl4', channel:'Kudvenkat',             duration:'2h 00m', durationSeconds:7200 },
    { title:'SQL for Data Science',                        videoId:'M-55BmjOuXY', channel:'Alex The Analyst',     duration:'4h 00m', durationSeconds:14400 },
  ],
  'DATA-210-5': [
    { title:'Matplotlib Tutorial',                         videoId:'OZOOLe2imFo', channel:'Corey Schafer',        duration:'1h 00m', durationSeconds:3600 },
    { title:'Data Visualization with Python',              videoId:'a9UrKTVEeZA', channel:'freeCodeCamp',         duration:'2h 00m', durationSeconds:7200 },
    { title:'Seaborn Tutorial for Beginners',              videoId:'6GUZXDef2U0', channel:'Corey Schafer',        duration:'30m',    durationSeconds:1800 },
    { title:'Python Data Visualization',                   videoId:'GPVsHOlRBBI', channel:'Tech With Tim',         duration:'1h 00m', durationSeconds:3600 },
    { title:'Matplotlib Crash Course',                     videoId:'3Xc3CA655Y4', channel:'freeCodeCamp',         duration:'1h 00m', durationSeconds:3600 },
  ],
  'DATA-210-6': [
    { title:'Data Analysis Project Python',                videoId:'r-uOLxNrNk8', channel:'freeCodeCamp',         duration:'4h 02m', durationSeconds:14520 },
    { title:'End-to-End Data Science Project',             videoId:'fis26HvvDII', channel:'Krish Naik',            duration:'2h 00m', durationSeconds:7200 },
    { title:'Data Analysis with Python',                   videoId:'gpuSHLX6yvk', channel:'Corey Schafer',        duration:'2h 00m', durationSeconds:7200 },
    { title:'Python Data Analysis Course',                 videoId:'2uvysYbKdjM', channel:'Krish Naik',            duration:'3h 00m', durationSeconds:10800 },
    { title:'Exploratory Data Analysis',                   videoId:'xi0vhXFPegw', channel:'Tech With Tim',         duration:'1h 00m', durationSeconds:3600 },
  ],
  'DATA-210-7': [
    { title:'Python CSV Files Tutorial',                   videoId:'Uh2ebFW8OYM', channel:'Corey Schafer',        duration:'30m',    durationSeconds:1800 },
    { title:'Reading Files in Python',                     videoId:'4mX0uPQFLDU', channel:'Tech With Tim',         duration:'30m',    durationSeconds:1800 },
    { title:'Python File Handling',                        videoId:'aequTxAvQq4', channel:'Programming w/ Mosh', duration:'30m',    durationSeconds:1800 },
    { title:'Working with JSON in Python',                 videoId:'9N6a-VLBa2I', channel:'Corey Schafer',        duration:'25m',    durationSeconds:1500 },
    { title:'Python I/O Operations',                       videoId:'DmfgnrpM37A', channel:'Bro Code',             duration:'30m',    durationSeconds:1800 },
  ],
  // ── BACK-220 ──────────────────────────────────────────────────────────────
  'BACK-220-1': [
    { title:'Node.js Tutorial for Beginners',              videoId:'TlB_eWDSMt4', channel:'Programming w/ Mosh', duration:'1h 18m', durationSeconds:4680 },
    { title:'Node.js Full Course',                         videoId:'Oe421EPjeBE', channel:'freeCodeCamp',         duration:'7h 40m', durationSeconds:27600 },
    { title:'Node.js and Express Tutorial',                videoId:'G8uL0lFFoN0', channel:'The Net Ninja',        duration:'4h 00m', durationSeconds:14400 },
    { title:'Build Node.js REST API',                      videoId:'vjf2a9PbIjY', channel:'Traversy Media',       duration:'40m',    durationSeconds:2400 },
    { title:'Node.js for Beginners',                       videoId:'w-7RQ46RgxU', channel:'The Net Ninja',        duration:'1h 20m', durationSeconds:4800 },
  ],
  'BACK-220-2': [
    { title:'Express JS Tutorial',                         videoId:'G8uL0lFFoN0', channel:'The Net Ninja',        duration:'4h 00m', durationSeconds:14400 },
    { title:'Express in 15 Minutes',                       videoId:'SccSCuHhOw0', channel:'Web Dev Simplified',   duration:'15m',    durationSeconds:900  },
    { title:'Build a REST API with Express',               videoId:'l8WPWK9mS5M', channel:'Web Dev Simplified',   duration:'30m',    durationSeconds:1800 },
    { title:'Express Middleware Tutorial',                 videoId:'lY6icfhap2o', channel:'The Net Ninja',        duration:'40m',    durationSeconds:2400 },
    { title:'Node Express REST API',                       videoId:'0d7cIfiydAc', channel:'Traversy Media',       duration:'50m',    durationSeconds:3000 },
  ],
  'BACK-220-3': [
    { title:'MongoDB Crash Course',                        videoId:'2QQGWYe7IDU', channel:'Web Dev Simplified',   duration:'30m',    durationSeconds:1800 },
    { title:'MongoDB in 30 Minutes',                       videoId:'SnqPyqRh4r4', channel:'Traversy Media',       duration:'30m',    durationSeconds:1800 },
    { title:'MongoDB Tutorial for Beginners',              videoId:'J6mDkcqU_ZE', channel:'Programming w/ Mosh', duration:'30m',    durationSeconds:1800 },
    { title:'Learn MongoDB',                               videoId:'-bt_y4Loofg', channel:'The Net Ninja',        duration:'4h 00m', durationSeconds:14400 },
    { title:'MongoDB Full Course',                         videoId:'ExcRbA7fy5A', channel:'freeCodeCamp',         duration:'3h 10m', durationSeconds:11400 },
  ],
  'BACK-220-4': [
    { title:'Mongoose Tutorial',                           videoId:'WDrU305J1yw', channel:'The Net Ninja',        duration:'2h 00m', durationSeconds:7200 },
    { title:'Mongoose & Node.js',                          videoId:'5e1NEdfs4is', channel:'Traversy Media',       duration:'40m',    durationSeconds:2400 },
    { title:'MongoDB with Mongoose',                       videoId:'v0t42xBIYIs', channel:'Programming w/ Mosh', duration:'30m',    durationSeconds:1800 },
    { title:'Mongoose Schema & Models',                    videoId:'DZBGEVgL2eM', channel:'Traversy Media',       duration:'45m',    durationSeconds:2700 },
    { title:'MongoDB and Mongoose Crash Course',           videoId:'ofme2o29ngU', channel:'Academind',            duration:'50m',    durationSeconds:3000 },
  ],
  'BACK-220-5': [
    { title:'JWT Auth Tutorial',                           videoId:'7Q17ubqLfaM', channel:'Web Dev Simplified',   duration:'24m',    durationSeconds:1440 },
    { title:'Node.js Authentication',                      videoId:'0D5EEKH97NA', channel:'Traversy Media',       duration:'1h 00m', durationSeconds:3600 },
    { title:'JWT Authentication Explained',                videoId:'x5gLL8-M9Fo', channel:'The Net Ninja',        duration:'30m',    durationSeconds:1800 },
    { title:'Node Auth with JWT and MongoDB',              videoId:'Vr-QHtbmd38', channel:'Academind',            duration:'2h 00m', durationSeconds:7200 },
    { title:'Authentication & Authorization',              videoId:'b9eMGE7QtTk', channel:'Traversy Media',       duration:'50m',    durationSeconds:3000 },
  ],
  'BACK-220-6': [
    { title:'REST API Best Practices',                     videoId:'MiyhAnfd08c', channel:'Web Dev Simplified',   duration:'18m',    durationSeconds:1080 },
    { title:'API Design Principles',                       videoId:'_7UQPve99r4', channel:'Web Dev Simplified',   duration:'20m',    durationSeconds:1200 },
    { title:'RESTful API Design',                          videoId:'qVTAB8Z2VmA', channel:'Traversy Media',       duration:'30m',    durationSeconds:1800 },
    { title:'Node.js API Design',                          videoId:'2Smh3DQRXpg', channel:'Academind',            duration:'40m',    durationSeconds:2400 },
    { title:'REST vs GraphQL',                             videoId:'PTfZcN20fro', channel:'Academind',            duration:'20m',    durationSeconds:1200 },
  ],
  'BACK-220-7': [
    { title:'Node.js Full Tutorial',                       videoId:'qwfE7fSVaZM', channel:'freeCodeCamp',         duration:'8h 16m', durationSeconds:29760 },
    { title:'Complete Node.js Course',                     videoId:'Oe421EPjeBE', channel:'freeCodeCamp',         duration:'7h 40m', durationSeconds:27600 },
    { title:'Node.js and Express Masterclass',             videoId:'G8uL0lFFoN0', channel:'The Net Ninja',        duration:'4h 00m', durationSeconds:14400 },
    { title:'Node.js REST API',                            videoId:'0d7cIfiydAc', channel:'Traversy Media',       duration:'50m',    durationSeconds:3000 },
    { title:'Build a Full-Stack App',                      videoId:'7CqJlxBYj-M', channel:'Traversy Media',       duration:'1h 00m', durationSeconds:3600 },
  ],
  // ── DSA-110 ───────────────────────────────────────────────────────────────
  'DSA-110-1': [
    { title:'Data Structures Easy to Advanced',            videoId:'RBSGKlAvoiM', channel:'freeCodeCamp',         duration:'8h 00m', durationSeconds:28800 },
    { title:'Data Structures Crash Course',                videoId:'DuDz6B4cqVc', channel:'CS Dojo',              duration:'40m',    durationSeconds:2400 },
    { title:'Data Structures and Algorithms',              videoId:'oz9cEqFynHU', channel:'Programming w/ Mosh', duration:'2h 00m', durationSeconds:7200 },
    { title:'Algorithms and Data Structures Tutorial',     videoId:'8hly31xKli0', channel:'freeCodeCamp',         duration:'8h 26m', durationSeconds:30360 },
    { title:'Learn DSA with Python',                       videoId:'pkYVOmU3MgA', channel:'Bro Code',             duration:'5h 00m', durationSeconds:18000 },
  ],
  'DSA-110-2': [
    { title:'Big O Notation Explained',                    videoId:'V6mKVRU1evU', channel:'CS Dojo',              duration:'18m',    durationSeconds:1080 },
    { title:'Time Complexity of Algorithms',               videoId:'9TlHvipP5yA', channel:'CS Dojo',              duration:'18m',    durationSeconds:1080 },
    { title:'Big O Notation – Complete Guide',             videoId:'Mo4vesaut8g', channel:'freeCodeCamp',         duration:'1h 50m', durationSeconds:6600 },
    { title:'Algorithm Complexity Explained',              videoId:'itn09C2ZB9Y', channel:'Web Dev Simplified',   duration:'13m',    durationSeconds:780  },
    { title:'Big O for Coding Interviews',                 videoId:'v4cd1O4zkGw', channel:'HackerRank',           duration:'8m',     durationSeconds:480  },
  ],
  'DSA-110-3': [
    { title:'Sorting Algorithms Explained',                videoId:'g-SzeJ-BHOE', channel:'Reducible',            duration:'30m',    durationSeconds:1800 },
    { title:'Bubble Sort, Merge Sort, Quick Sort',         videoId:'kgBjXUE_Nwc', channel:'CS Dojo',              duration:'18m',    durationSeconds:1080 },
    { title:'Sorting Algorithms in JavaScript',            videoId:'ZZuD6iUe3Pc', channel:'Traversy Media',       duration:'30m',    durationSeconds:1800 },
    { title:'Merge Sort Algorithm',                        videoId:'4VqmGXwpLqc', channel:'Abdul Bari',            duration:'20m',    durationSeconds:1200 },
    { title:'Quick Sort Algorithm',                        videoId:'Hoixgm4-P4M', channel:'Abdul Bari',            duration:'18m',    durationSeconds:1080 },
  ],
  'DSA-110-4': [
    { title:'Binary Trees – Explained',                    videoId:'oSWTXtMglKE', channel:'CS Dojo',              duration:'15m',    durationSeconds:900  },
    { title:'Binary Search Tree – Full',                   videoId:'cySVml6e_Fc', channel:'CS Dojo',              duration:'18m',    durationSeconds:1080 },
    { title:'Tree Data Structures',                        videoId:'GyrpoMmxfQQ', channel:'freeCodeCamp',         duration:'2h 00m', durationSeconds:7200 },
    { title:'BST Insert and Search',                       videoId:'JnrbMQyGLiU', channel:'Programming w/ Mosh', duration:'30m',    durationSeconds:1800 },
    { title:'Binary Search Trees – Full',                  videoId:'fAAZixBzIAI', channel:'freeCodeCamp',         duration:'45m',    durationSeconds:2700 },
  ],
  'DSA-110-5': [
    { title:'Graph Data Structures Explained',             videoId:'tWVWeAqZ0WU', channel:'CS Dojo',              duration:'15m',    durationSeconds:900  },
    { title:'BFS and DFS Explained',                       videoId:'pcKY4hjDrxk', channel:'CS Dojo',              duration:'15m',    durationSeconds:900  },
    { title:'Graph Theory Crash Course',                   videoId:'oBt53YbR9Kk', channel:'freeCodeCamp',         duration:'5h 11m', durationSeconds:18660 },
    { title:'Dijkstra Algorithm – Short',                  videoId:'GazC3A4OQTE', channel:'Computerphile',        duration:'9m',     durationSeconds:540  },
    { title:'Graph Algorithms Crash Course',               videoId:'09_LlHjoEiY', channel:'freeCodeCamp',         duration:'7h 04m', durationSeconds:25440 },
  ],
  'DSA-110-6': [
    { title:'Dynamic Programming Tutorial',                videoId:'vYquumk4nWw', channel:'CS Dojo',              duration:'17m',    durationSeconds:1020 },
    { title:'DP for Beginners',                            videoId:'oBt53YbR9Kk', channel:'freeCodeCamp',         duration:'5h 11m', durationSeconds:18660 },
    { title:'Top DP Problems Explained',                   videoId:'oBZgXUPYLXM', channel:'Back To Back SWE',     duration:'1h 00m', durationSeconds:3600 },
    { title:'Dynamic Programming Patterns',                videoId:'DjYZk8nrXVY', channel:'NeetCode',             duration:'28m',    durationSeconds:1680 },
    { title:'Memoization and Tabulation',                  videoId:'OQ5jsbhAv_M', channel:'freeCodeCamp',         duration:'1h 00m', durationSeconds:3600 },
  ],
  'DSA-110-7': [
    { title:'Heaps Data Structure',                        videoId:'0wPlzMU-k00', channel:'CS Dojo',              duration:'15m',    durationSeconds:900  },
    { title:'Priority Queue Explained',                    videoId:'wptevk0bshY', channel:'Abdul Bari',            duration:'18m',    durationSeconds:1080 },
    { title:'Min Heap and Max Heap',                       videoId:'c1TpGp5VFRo', channel:'Back To Back SWE',     duration:'30m',    durationSeconds:1800 },
    { title:'Heap Data Structure Tutorial',                videoId:'B7hVxCmfPtM', channel:'Programming w/ Mosh', duration:'20m',    durationSeconds:1200 },
    { title:'Heap Sort Algorithm',                         videoId:'2DmK_H7IdTo', channel:'Abdul Bari',            duration:'15m',    durationSeconds:900  },
  // ── AI-315 ───────────────────────────────────────────────────────────────
  ],
  'AI-315-1': [
    { title:'Machine Learning Crash Course – Google',          videoId:'KNAWp2S3w94', channel:'Google Developers',   duration:'15h',    durationSeconds:54000 },
    { title:'Machine Learning for Beginners (Full Course)',     videoId:'9VC4Mfm0ALE', channel:'freeCodeCamp',        duration:'10h',    durationSeconds:36000 },
    { title:'Machine Learning Tutorial Python',                videoId:'gmvvaobm3AM', channel:'Tech With Tim',        duration:'30m',    durationSeconds:1800  },
    { title:'Intro to Machine Learning',                       videoId:'ukzFI9rgwfU', channel:'Sentdex',              duration:'30m',    durationSeconds:1800  },
    { title:'Machine Learning Specialization Overview',        videoId:'vStJoetOxJg', channel:'DeepLearning.AI',      duration:'2m',     durationSeconds:120   },
  ],
  'AI-315-2': [
    { title:'Scikit-Learn Tutorial for Beginners',             videoId:'0B5eIE_1vpU', channel:'Tech With Tim',        duration:'1h 30m', durationSeconds:5400  },
    { title:'Complete Scikit-Learn Tutorial',                  videoId:'rvVkVsG49uU', channel:'NeuralNine',           duration:'1h 00m', durationSeconds:3600  },
    { title:'Feature Engineering Tutorial',                    videoId:'i6_vPDtGkAA', channel:'Krish Naik',           duration:'1h 00m', durationSeconds:3600  },
    { title:'Feature Selection Methods in Python',             videoId:'rBuB9jVMnlc', channel:'Krish Naik',           duration:'50m',    durationSeconds:3000  },
    { title:'Scikit-Learn Pipelines',                          videoId:'irHhDMbw3xo', channel:'Corey Schafer',        duration:'30m',    durationSeconds:1800  },
  ],
  'AI-315-3': [
    { title:'StatQuest – Random Forest Explained',             videoId:'J4Wdy0Wc_xQ', channel:'StatQuest',            duration:'17m',    durationSeconds:1020  },
    { title:'Decision Trees Explained',                        videoId:'ZVR2Way4nwQ', channel:'StatQuest',            duration:'18m',    durationSeconds:1080  },
    { title:'Model Selection in Machine Learning',             videoId:'TJveOYsK6MY', channel:'Sentdex',              duration:'40m',    durationSeconds:2400  },
    { title:'Cross Validation Explained',                      videoId:'fSytzGwwBVw', channel:'StatQuest',            duration:'6m',     durationSeconds:360   },
    { title:'Overfitting and Underfitting',                    videoId:'dBLZg-RqoLg', channel:'StatQuest',            duration:'7m',     durationSeconds:420   },
  ],
  'AI-315-4': [
    { title:'Accuracy, Precision, Recall and F1',              videoId:'j6pOfkJPVEQ', channel:'Krish Naik',           duration:'18m',    durationSeconds:1080  },
    { title:'Confusion Matrix Explained',                      videoId:'Kdsp6soqA7o', channel:'StatQuest',            duration:'9m',     durationSeconds:540   },
    { title:'ROC and AUC Explained',                           videoId:'4jRBRDbJemM', channel:'StatQuest',            duration:'16m',    durationSeconds:960   },
    { title:'ML Model Evaluation Metrics',                     videoId:'LbX4X71-TFI', channel:'Krish Naik',           duration:'45m',    durationSeconds:2700  },
    { title:'How to Evaluate ML Models',                       videoId:'85dtiMz9tSo', channel:'DataSchool',           duration:'25m',    durationSeconds:1500  },
  ],
  'AI-315-5': [
    { title:'AI Fairness and Bias',                            videoId:'59bMh59JQDo', channel:'Google Developers',    duration:'30m',    durationSeconds:1800  },
    { title:'Responsible AI Practices',                        videoId:'UG_X_7g63rY', channel:'Google Developers',   duration:'35m',    durationSeconds:2100  },
    { title:'Ethics in AI',                                    videoId:'aGwYtUzMQUk', channel:'IBM Technology',       duration:'5m',     durationSeconds:300   },
    { title:'Algorithmic Bias in Machine Learning',            videoId:'gV0_raKR2UQ', channel:'MIT OpenCourseWare',   duration:'1h 15m', durationSeconds:4500  },
    { title:'Fairness in Machine Learning',                    videoId:'eBG0F9UkDrg', channel:'Computerphile',        duration:'13m',    durationSeconds:780   },
  ],
  'AI-315-6': [
    { title:'Data Preprocessing in Python',                    videoId:'ZoXI_RXE260', channel:'Krish Naik',           duration:'1h 00m', durationSeconds:3600  },
    { title:'Handling Missing Data in Python',                 videoId:'JLWe4oTPNLA', channel:'Corey Schafer',        duration:'30m',    durationSeconds:1800  },
    { title:'Data Cleaning in Python',                         videoId:'ysHiMVDaFoo', channel:'Alex The Analyst',     duration:'30m',    durationSeconds:1800  },
    { title:'Scaling and Normalisation',                       videoId:'0cwQ3g3hJGo', channel:'Krish Naik',           duration:'20m',    durationSeconds:1200  },
    { title:'Encoding Categorical Variables',                  videoId:'589nCGeWG1w', channel:'Krish Naik',           duration:'25m',    durationSeconds:1500  },
  ],
  'AI-315-7': [
    { title:'Flask for ML Model Deployment',                   videoId:'UbCWoMf80PY', channel:'Krish Naik',           duration:'55m',    durationSeconds:3300  },
    { title:'Deploy ML Model with Streamlit',                  videoId:'xl0N7tHiwlw', channel:'Data Professor',       duration:'30m',    durationSeconds:1800  },
    { title:'FastAPI for Machine Learning',                    videoId:'h5wLuVDr0oc', channel:'AssemblyAI',           duration:'25m',    durationSeconds:1500  },
    { title:'MLflow Model Tracking',                           videoId:'859OxXrt9z8', channel:'Weights & Biases',     duration:'45m',    durationSeconds:2700  },
    { title:'Deploying ML Models to Production',               videoId:'D_jVc4OqFVs', channel:'Krish Naik',           duration:'1h 00m', durationSeconds:3600  },
  ],
  // ── DEMO-101 (Introduction to Web Development Demo) ─────────────────────
  'DEMO-101-1': [
    { title:'HTML Tutorial for Beginners',                 videoId:'it1rTvBcfRg', channel:'Programming w/ Mosh', duration:'1h',     durationSeconds:3600  },
    { title:'HTML Crash Course for Absolute Beginners',    videoId:'UB1O30fR-EE', channel:'Traversy Media',       duration:'1h',     durationSeconds:3600  },
    { title:'HTML Full Course – Build a Website',          videoId:'mU6anWqZJcc', channel:'SuperSimpleDev',       duration:'6h 31m', durationSeconds:23460 },
    { title:'Learn HTML in 1 Hour',                        videoId:'MDLn5-zSQQI', channel:'Bro Code',             duration:'1h',     durationSeconds:3600  },
    { title:'HTML for Beginners Tutorial',                 videoId:'EiNiSFIPIQE', channel:'The Net Ninja',        duration:'30m',    durationSeconds:1800  },
  ],
  'DEMO-101-2': [
    { title:'CSS Crash Course for Absolute Beginners',     videoId:'yfoY53QXEnI', channel:'Traversy Media',       duration:'1h 25m', durationSeconds:5100  },
    { title:'CSS Tutorial for Beginners',                  videoId:'wRNinF7YQqQ', channel:'The Net Ninja',        duration:'4h 30m', durationSeconds:16200 },
    { title:'Learn CSS in 20 Minutes',                     videoId:'1PnVor36_40', channel:'Web Dev Simplified',   duration:'20m',    durationSeconds:1200  },
    { title:'CSS Full Course for Beginners',               videoId:'G3e-cpL7ofc', channel:'Dave Gray',            duration:'11h 25m',durationSeconds:41100 },
    { title:'CSS Basics',                                  videoId:'nu_pCVPKzTk', channel:'SuperSimpleDev',       duration:'11h',    durationSeconds:39600 },
  ],
  'DEMO-101-3': [
    { title:'JavaScript Tutorial for Beginners',           videoId:'W6NZfCO5SIk', channel:'Programming w/ Mosh', duration:'1h',     durationSeconds:3600  },
    { title:'JavaScript Crash Course for Beginners',       videoId:'hdI2bqOjy3c', channel:'Traversy Media',       duration:'1h 40m', durationSeconds:6000  },
    { title:'JavaScript Full Course for Beginners',        videoId:'lfmg-EJ8gm4', channel:'Bro Code',             duration:'12h',    durationSeconds:43200 },
    { title:'Learn JavaScript in 1 Hour',                  videoId:'W6NZfCO5SIk', channel:'Programming w/ Mosh', duration:'1h',     durationSeconds:3600  },
    { title:'JavaScript Tutorial for Beginners',           videoId:'EerdGm-ehJQ', channel:'The Net Ninja',        duration:'9h 55m', durationSeconds:35700 },
  ],
  // ── WEB-102 (Java Advanced) ───────────────────────────────────────────────
  'WEB-102-1': [
    { title:'Advanced Java Programming Tutorial',          videoId:'Ae-r8hsbPUo', channel:'freeCodeCamp',         duration:'10h',    durationSeconds:36000 },
    { title:'Java Advanced Concepts',                      videoId:'GoXwIVyNvX0', channel:'Programming w/ Mosh', duration:'2h 30m', durationSeconds:9000  },
    { title:'Java Collections Framework',                  videoId:'GdAon80-0KA', channel:'Amigoscode',            duration:'38m',    durationSeconds:2280  },
    { title:'Java Multithreading and Concurrency',         videoId:'r_MbozD32eo', channel:'Amigoscode',            duration:'52m',    durationSeconds:3120  },
    { title:'Java Design Patterns Full Course',            videoId:'v9ejT8FO-7I', channel:'freeCodeCamp',         duration:'1h 52m', durationSeconds:6720  },
  ],
};

/**
 * Returns the curated video modules for a given course code, with alternatives
 * merged into each module.  Shape of each returned module:
 *   { id, title, videoId, channel, duration, durationSeconds, topic,
 *     alternatives: [{ title, videoId, channel, duration, durationSeconds }] }
 *
 * The backend track-video endpoint accepts any videoId that is either the
 * primary videoId OR appears in the module's alternatives array.
 * Completion requires watching ≥90% of ANY ONE such video.
 */
function getCourseVideos(courseCode, skills = []) {
  const code = String(courseCode || '').toUpperCase().trim();
  const base = CURATED_LIBRARY[code];
  if (base) {
    return base.map(function (mod) {
      const alts = ALTERNATIVES[code + '-' + mod.id] || [];
      return Object.assign({}, mod, { alternatives: alts });
    });
  }

  const GENERIC = {
    html:       { title:'HTML & CSS Full Course',      videoId:'pQN-pnXPaVg', durationSeconds:7320  },
    css:        { title:'CSS Full Course',              videoId:'OXGznpKZ_sA', durationSeconds:22680 },
    javascript: { title:'JavaScript Full Course',       videoId:'PkZNo7MFNFg', durationSeconds:12360 },
    react:      { title:'React Full Course',            videoId:'bMknfKXIFA8', durationSeconds:14460 },
    nodejs:     { title:'Node.js Full Course',          videoId:'fBNz5xF-Kx4', durationSeconds:5400  },
    python:     { title:'Python Full Course',           videoId:'_uQrJ0TkZlc', durationSeconds:22440 },
    mongodb:    { title:'MongoDB Crash Course',         videoId:'pWbMFrVA3mc', durationSeconds:4200  },
    sql:        { title:'SQL Full Course',              videoId:'HXV3zeQKqGY', durationSeconds:15600 },
    git:        { title:'Git & GitHub Course',          videoId:'RGOj5yH7evk', durationSeconds:4080  },
    dsa:        { title:'DSA Full Course',              videoId:'8hly31xKli0', durationSeconds:30360 },
    java:       { title:'Java Full Course',             videoId:'GoXwIVyNvX0', durationSeconds:9000  },
    cloud:      { title:'Cloud Computing Full Course',  videoId:'M988_fsOSWo', durationSeconds:39600 },
    os:         { title:'Operating Systems Full Course',videoId:'mXw9ruZaxKs', durationSeconds:36000 },
    dbms:       { title:'DBMS Full Course',             videoId:'6Iu45VZZoBo', durationSeconds:36000 },
  };

  return (skills.length ? skills : ['javascript']).slice(0, 7).map((skill, i) => {
    const g = GENERIC[skill.toLowerCase()] || { title:`${skill} Tutorial`, videoId:'PkZNo7MFNFg', durationSeconds:3600 };
    const moduleId = i + 1;
    return { id:moduleId, title:g.title, videoId:g.videoId, channel:'freeCodeCamp',
             duration:'Full Course', durationSeconds:g.durationSeconds, topic:skill,
             alternatives: ALTERNATIVES[code + '-' + moduleId] || [] };
  });
}

// Legacy shim kept for courseAggregator.js backward compat
async function getCourses(skill) {
  const fallback = getCourseVideos('', [skill]);
  return fallback.map(v => ({ title:v.title, url:`https://www.youtube.com/watch?v=${v.videoId}`, thumbnail:'' }));
}


// ─── YouTube Data API v3 search ──────────────────────────────────────────────
//
// Design goals:
//   1. One API call per unique normalised query (cache TTL 24 h, shared across all students).
//   2. In-flight deduplication — concurrent identical queries share one pending Promise.
//   3. Quota-exhausted guard — once a 403 quota error is received, no further API
//      calls are made until midnight UTC; cached results are still served normally.
//   4. Single search.list call per cache miss — snippet already contains thumbnail,
//      title, channel.  A second videos.list call for contentDetails is skipped;
//      durationSeconds defaults to 0 (the 90%-gate falls back gracefully).
//   5. Fixed 25 results per request.  Pagination is handled by slicing the cached
//      array — no extra API call per page.
//   6. Next-page-token returned to the route so the caller can request the genuine
//      YouTube next page only when the student explicitly clicks Load More AND the
//      current slice is exhausted.

const PAGE_SIZE          = 25;          // results fetched per YouTube API call
const CACHE_TTL_MS       = 24 * 60 * 60 * 1000;  // 24 hours

// Shared result cache  { key → { ts, results, nextPageToken } }
const _searchCache  = new Map();

// In-flight promise map  { key → Promise }  — prevents duplicate simultaneous requests
const _inflight     = new Map();

// Quota guard.  Once set, all search calls return _error:'quota' immediately
// until this timestamp is reached (reset to midnight UTC on first quota hit).
let _quotaExhaustedUntil = 0;

/** Returns midnight UTC for today, as a Unix timestamp (ms). */
function _midnightUTC() {
  const d = new Date();
  d.setUTCHours(24, 0, 0, 0);
  return d.getTime();
}

/**
 * Normalise a search query:
 *   - trim whitespace
 *   - collapse internal whitespace runs to a single space
 *   - lowercase for cache-key purposes (original mixed-case is kept for the API request)
 */
function _normKey(q) {
  return q.trim().replace(/\s+/g, ' ').toLowerCase();
}

/**
 * searchYouTube(query, pageToken)
 *
 * query     – the search string to send to YouTube
 * pageToken – optional YouTube nextPageToken for genuine page 2+
 *
 * Returns:
 *   Array of video objects on success
 *   { _error, reason } on failure
 *
 * Cache key: normKey(query) + '|' + (pageToken || 'p1')
 * This means page 1 and page 2 are cached separately, but
 * multiple students requesting the same page hit the same entry.
 */
async function searchYouTube(query, pageToken) {
  // ── API key check (fast, no I/O) ─────────────────────────────────────────
  const apiKey = process.env.YOUTUBE_API_KEY;
  if (!apiKey) return { _error: 'not_configured' };

  // ── Cache lookup FIRST — serve cached results even during quota exhaustion ─
  const cacheKey = _normKey(query) + '|' + (pageToken || 'p1');
  const cached   = _searchCache.get(cacheKey);
  if (cached && Date.now() - cached.ts < CACHE_TTL_MS) {
    return { results: cached.results, nextPageToken: cached.nextPageToken || null };
  }

  // ── Quota guard — only blocks NEW API calls, not cached responses ─────────
  if (_quotaExhaustedUntil && Date.now() < _quotaExhaustedUntil) {
    return { _error: 'quota', reason: 'Daily quota exhausted. Resets at midnight UTC.' };
  }

  // ── In-flight deduplication ───────────────────────────────────────────────
  if (_inflight.has(cacheKey)) return _inflight.get(cacheKey);

  const promise = _doSearch(query, pageToken, apiKey, cacheKey);
  _inflight.set(cacheKey, promise);
  promise.finally(() => _inflight.delete(cacheKey));
  return promise;
}

async function _doSearch(query, pageToken, apiKey, cacheKey) {
  try {
    let url = 'https://www.googleapis.com/youtube/v3/search'
      + '?part=snippet'
      + '&q='              + encodeURIComponent(query.trim())
      + '&type=video'
      + '&relevanceLanguage=en'
      + '&maxResults='     + PAGE_SIZE
      + '&safeSearch=strict'
      + '&key='            + apiKey;
    if (pageToken) url += '&pageToken=' + encodeURIComponent(pageToken);

    const res = await fetch(url, { signal: AbortSignal.timeout(10000) });

    if (!res.ok) {
      const body   = await res.json().catch(() => ({}));
      const reason = body && body.error && body.error.message
        ? body.error.message
        : String(res.status);
      if (res.status === 403) {
        // Mark quota exhausted until midnight UTC — no more calls today
        _quotaExhaustedUntil = _midnightUTC();
        console.warn('[YouTube] Quota exhausted — suppressing API calls until midnight UTC.');
        return { _error: 'quota', reason };
      }
      if (res.status === 400) return { _error: 'invalid_key', reason };
      return { _error: 'api_error', reason };
    }

    const data          = await res.json();
    const rawItems      = data.items || [];
    const nextPageToken = data.nextPageInfo
      ? data.nextPageInfo.nextPageToken
      : (data.nextPageToken || null);

    const results = rawItems.map(function (item) {
      const vid  = item.id && item.id.videoId;
      const snip = item.snippet || {};
      const thumb = snip.thumbnails
        ? (snip.thumbnails.medium || snip.thumbnails.default || {}).url || ''
        : '';
      return {
        videoId:         vid  || '',
        title:           snip.title        || 'Untitled',
        channel:         snip.channelTitle || '',
        thumbnail:       thumb,
        durationSeconds: 0,      // not fetched — avoids second API call
        duration:        'Video',
        topic:           '',
      };
    }).filter(function (v) { return v.videoId; });

    _searchCache.set(cacheKey, { ts: Date.now(), results, nextPageToken });
    return { results, nextPageToken };
  } catch (err) {
    console.warn('[YouTube] searchYouTube error:', err.message);
    return { _error: 'network', reason: err.message };
  }
}

function isoToSeconds(iso) {
  if (!iso) return 0;
  const m = iso.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
  if (!m) return 0;
  return (Number(m[1] || 0) * 3600) + (Number(m[2] || 0) * 60) + Number(m[3] || 0);
}

function secondsToHuman(secs) {
  if (!secs) return 'Unknown';
  const h = Math.floor(secs / 3600);
  const m = Math.floor((secs % 3600) / 60);
  const s = secs % 60;
  if (h > 0) return h + 'h ' + m + 'm';
  if (m > 0) return m + 'm';
  return s + 's';
}

/** Expose quota state so the route can include it in the response. */
function isQuotaExhausted() {
  return _quotaExhaustedUntil > 0 && Date.now() < _quotaExhaustedUntil;
}

module.exports = { getCourseVideos, getCourses, CURATED_LIBRARY, searchYouTube, isQuotaExhausted };
