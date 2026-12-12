import minorUrlShortenerImg from '@/src/assets/images/minor_url_shortener_1797095459832.jpg';
import minorPasswordVaultImg from '@/src/assets/images/minor_password_vault_1797095460282.jpg';
import minorMarkdownNotesImg from '@/src/assets/images/minor_markdown_notes_1797095460666.jpg';
import minorPomodoroTimerImg from '@/src/assets/images/minor_pomodoro_timer_1797095460226.jpg';
import minorUnitConverterImg from '@/src/assets/images/minor_unit_converter_1797095460012.jpg';
import minorQuizFlashcardsImg from '@/src/assets/images/minor_quiz_flashcards_1797095461260.jpg';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'minor' | 'major';
  overview: string;
  problemStatement: string;
  objective: string;
  proposedSolution: string;
  techStack: string[];
  keyFeatures: string[];
  contribution: string;
  status: 'In Progress' | 'Prototype Completed' | 'Conceptual Design' | 'Completed';
  isSample: true;
  githubUrl: string;
  liveDemoUrl: string;
  accentColor: string;
  iconName: string;
  image: string;
}

export interface CertificateItem {
  id: string;
  title: string;
  category: string;
  description: string;
  topics: string[];
  isSample: true;
  accentColor: string;
  issueDate?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  description: string;
  color: string;
  skills: {
    name: string;
    level: number;
    icon: string;
    tag: string;
  }[];
}

export const PORTFOLIO_INFO = {
  name: "Anushree Koparde",
  brand: "Anushree",
  role: "AI Engineer & Machine Learning Developer",
  heroLabel: "AI ENGINEER · ML & GENAI",
  heroHeading: "Hello, I'm Anushree.",
  heroTagline: "An AI Engineer Building Intelligent Systems from Idea to Production.",
  heroDescription: "Specializing in machine learning, large language models, computer vision, and full-stack AI applications that turn complex data into joyful, real-world products.",
  githubUrl: "https://github.com/anushreekoparde-source",
  linkedinUrl: "https://www.linkedin.com/in/anushree-koparde-274943297/",
  email: "anushreekoparde@gmail.com",
  location: "India (Editable)",
  educationStatus: "B.Tech / Undergraduate (CS · AI & ML Focus)",
  university: "Affiliated University / College (Editable)",
  graduationYear: "2026 (Editable)",
  aboutBio: "An aspiring AI Engineer & Computer Science student focused on machine learning pipelines, NLP & LLM workflows, computer vision systems, and scalable AI web products. Passionate about bridging applied model research with clean, dependable software engineering.",
  careerGoals: "Focused on building reliable, human-centered, and production-ready AI systems—combining applied machine learning, RAG & LLM orchestration, computer vision, and modern full-stack delivery.",
  originalPhotoPath: "/assets/aistudio/file_00000000a230821086936934a745aa1c_caf822df.png"
};

export const MINOR_PROJECTS: ProjectItem[] = [
  {
    id: "minor-1",
    title: "DNS Lookup Tool",
    subtitle: "Domain Name Resolution & Network Diagnostic Utility",
    category: "minor",
    overview: "A lightweight utility engineered to query Domain Name System (DNS) servers, resolve hostnames to IP addresses, and inspect resource records (A, AAAA, MX, CNAME, TXT).",
    problemStatement: "Understanding network routing and diagnosing DNS propagation latency can be complex without an accessible, intuitive diagnostic visualization.",
    objective: "Provide developers with a clean interface to query DNS records in real-time, benchmark response times, and verify zone records.",
    proposedSolution: "Constructed a client-server tool that interfaces with DNS socket resolvers, presenting record breakdowns with visual latency graphs.",
    techStack: ["Python", "Socket Programming", "DNS Protocol", "React"],
    keyFeatures: [
      "Multi-record query support (A, AAAA, MX, CNAME, NS, TXT)",
      "Latency and response duration benchmark in milliseconds",
      "Historical query caching and exportable report",
      "Interactive WHOIS lookup helper"
    ],
    contribution: "Implemented DNS packet parser logic, record validation, and designed the intuitive user interface.",
    status: "Prototype Completed",
    isSample: true,
    githubUrl: "https://github.com/anushreekoparde-source",
    liveDemoUrl: "https://github.com/anushreekoparde-source",
    accentColor: "from-blue-600 to-blue-800",
    iconName: "Globe",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "minor-2",
    title: "Weather Forecast Application",
    subtitle: "Real-Time Meteorological Dashboard with Dynamic Visuals",
    category: "minor",
    overview: "A responsive weather application delivering real-time forecasts, atmospheric metrics, and interactive multi-day meteorological charts.",
    problemStatement: "Many generic weather portals are cluttered with distracting advertisements and offer poor mobile responsiveness for quick daily planning.",
    objective: "Deliver a clean, aesthetic, fast-loading forecast dashboard that adapts its visual theme according to current atmospheric parameters.",
    proposedSolution: "Connected to trusted meteorological REST APIs with client-side geolocation, caching, and responsive charts.",
    techStack: ["JavaScript", "React", "OpenWeatherMap API", "Tailwind CSS"],
    keyFeatures: [
      "Live temperature, humidity, wind velocity, and UV index",
      "7-day predictive meteorological forecast",
      "City search with intelligent autocomplete",
      "Dynamic weather graphics reflecting rain, clear skies, or cloud cover"
    ],
    contribution: "Architected asynchronous API fetch lifecycle, state management, and custom responsive weather displays.",
    status: "Prototype Completed",
    isSample: true,
    githubUrl: "https://github.com/anushreekoparde-source",
    liveDemoUrl: "https://github.com/anushreekoparde-source",
    accentColor: "from-blue-700 to-amber-400",
    iconName: "SunCloud",
    image: "https://images.unsplash.com/photo-1592210454359-9043f067919b?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "minor-3",
    title: "Student Management System",
    subtitle: "Centralized Academic Record & Attendance Platform",
    category: "minor",
    overview: "A relational database-backed application engineered to streamline student enrollment, track course grading, and monitor attendance records.",
    problemStatement: "Manual record-keeping in educational institutions leads to data redundancy, lost paperwork, and inefficient report generation.",
    objective: "Automate student registration, provide role-based access for faculty, and generate structured academic performance metrics.",
    proposedSolution: "Created a full-stack CRUD application with normalized SQL database schemas, input validation, and PDF report export capability.",
    techStack: ["Java / Python", "MySQL", "JDBC / SQLAlchemy", "HTML5/CSS3"],
    keyFeatures: [
      "Comprehensive CRUD operations for student and course records",
      "Automated GPA calculation and grade transcript generator",
      "Attendance percentage monitoring with low-attendance warnings",
      "Data export to CSV and formatted printable summaries"
    ],
    contribution: "Designed database entity-relationship schema, wrote SQL queries, and built authentication workflows.",
    status: "Prototype Completed",
    isSample: true,
    githubUrl: "https://github.com/anushreekoparde-source",
    liveDemoUrl: "https://github.com/anushreekoparde-source",
    accentColor: "from-blue-600 to-yellow-400",
    iconName: "GraduationCap",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "minor-4",
    title: "To-Do List Application",
    subtitle: "Task Orchestrator with Priority Matrix & Persistence",
    category: "minor",
    overview: "A productivity tool that helps students and professionals organize everyday deliverables through category tagging, due-date tracking, and progress metrics.",
    problemStatement: "Basic task lists often lack prioritization frameworks, leading to cognitive fatigue and missed milestone deadlines.",
    objective: "Help users prioritize tasks using the Eisenhower Matrix (urgent vs important) with fluid state management.",
    proposedSolution: "Built a responsive web app using local storage persistence, clean micro-interactions, and visual progress streaks.",
    techStack: ["TypeScript", "React", "Local Storage API", "Tailwind CSS"],
    keyFeatures: [
      "Eisenhower quadrant categorization (Urgent/Important)",
      "Due date countdowns with color-coded urgency indicators",
      "Persistent offline storage with zero login friction",
      "Productivity statistics and completed task archiving"
    ],
    contribution: "Engineered state management with reducer pattern and designed modern micro-animations.",
    status: "Completed",
    isSample: true,
    githubUrl: "https://github.com/anushreekoparde-source",
    liveDemoUrl: "https://github.com/anushreekoparde-source",
    accentColor: "from-blue-600 to-amber-400",
    iconName: "CheckSquare",
    image: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "minor-5",
    title: "URL Shortener & Analytics",
    subtitle: "Custom Short Link Generator with Click Telemetry",
    category: "minor",
    overview: "A fast link-shortening web utility generating compact URLs with custom aliases, QR code export, and click-through timeline tracking.",
    problemStatement: "Long query-heavy URLs are difficult to share cleanly in presentations, academic reports, and social profiles.",
    objective: "Deliver deterministic Base62 short link generation backed by lightweight click counters and instant QR code previews.",
    proposedSolution: "Implemented Base62 hash encoding in Node.js with collision checks, redirect middleware, and a clean analytics summary view.",
    techStack: ["TypeScript", "Node.js", "Express.js", "React", "Tailwind CSS"],
    keyFeatures: [
      "Deterministic Base62 short-code generation with custom alias support",
      "Instant SVG/PNG QR code export for generated links",
      "Click count and timestamp summary breakdown",
      "One-click clipboard copy with expiration rules"
    ],
    contribution: "Engineered the Base62 encoder, Express redirect router, and interactive link analytics cards.",
    status: "Prototype Completed",
    isSample: true,
    githubUrl: "https://github.com/anushreekoparde-source",
    liveDemoUrl: "https://github.com/anushreekoparde-source",
    accentColor: "from-blue-600 to-blue-800",
    iconName: "Link2",
    image: minorUrlShortenerImg
  },
  {
    id: "minor-6",
    title: "Password Strength & Vault Checker",
    subtitle: "Client-Side Entropy Analyzer & Passphrase Generator",
    category: "minor",
    overview: "A privacy-first security utility evaluating password entropy in bits, flagging common dictionary patterns, and generating memorable passphrases.",
    problemStatement: "Users frequently reuse predictable passwords without understanding brute-force crack times or entropy metrics.",
    objective: "Provide real-time cryptographic strength feedback locally in the browser without transmitting credentials over the network.",
    proposedSolution: "Built a zero-network entropy estimator using Shannon entropy, pattern matching, and Web Crypto random generation.",
    techStack: ["TypeScript", "React", "Web Crypto API", "Tailwind CSS"],
    keyFeatures: [
      "Real-time Shannon entropy calculation and estimated crack time",
      "Detection of sequential keys, repeated patterns, and common substitutions",
      "Cryptographically random password & diceware passphrase generator",
      "100% client-side execution with zero external API calls"
    ],
    contribution: "Authored the entropy scoring module and implemented Web Crypto random passphrase generation.",
    status: "Completed",
    isSample: true,
    githubUrl: "https://github.com/anushreekoparde-source",
    liveDemoUrl: "https://github.com/anushreekoparde-source",
    accentColor: "from-blue-700 to-yellow-400",
    iconName: "ShieldCheck",
    image: minorPasswordVaultImg
  },
  {
    id: "minor-7",
    title: "Markdown Notes & Previewer",
    subtitle: "Split-Pane Developer Documentation & Note Editor",
    category: "minor",
    overview: "A distraction-free split-screen Markdown editor featuring live HTML rendering, syntax-highlighted code blocks, and local document persistence.",
    problemStatement: "Switching between raw markdown files and rendered documentation slows down technical note-taking and README drafting.",
    objective: "Offer an instant live-preview writing environment with clean typography, word counters, and export shortcuts.",
    proposedSolution: "Combined an accessible textarea editor with a sanitized Markdown AST parser and downloadable HTML/MD export.",
    techStack: ["React", "TypeScript", "Markdown AST", "Local Storage", "Tailwind CSS"],
    keyFeatures: [
      "Synchronized split-pane editor and live formatted preview",
      "Support for GitHub-flavored tables, checklists, and fenced code blocks",
      "Live reading time and character/word statistics",
      "One-click export to .md or print-ready HTML"
    ],
    contribution: "Built the split-pane sync layout, parser pipeline, and local document autosave.",
    status: "Completed",
    isSample: true,
    githubUrl: "https://github.com/anushreekoparde-source",
    liveDemoUrl: "https://github.com/anushreekoparde-source",
    accentColor: "from-yellow-400 to-blue-600",
    iconName: "FileText",
    image: minorMarkdownNotesImg
  },
  {
    id: "minor-8",
    title: "Pomodoro Focus Timer",
    subtitle: "Structured Deep-Work Session & Break Tracker",
    category: "minor",
    overview: "A minimalist focus timer structured around customizable 25/5 Pomodoro intervals with gentle audio chimes and daily session logs.",
    problemStatement: "Unstructured study sessions often lead to burnout or frequent context-switching distractions.",
    objective: "Encourage sustained deep-work sprints with clear visual progress rings and subtle acoustic interval cues.",
    proposedSolution: "Developed an accurate drift-compensated timer hook using Web Audio API tones and persistent daily session history.",
    techStack: ["React", "TypeScript", "Web Audio API", "Tailwind CSS"],
    keyFeatures: [
      "Drift-free countdown engine for Focus, Short Break, and Long Break",
      "Gentle Web Audio chime notifications on phase transitions",
      "Custom interval presets (25/5, 50/10) and daily focus tally",
      "Task label binding for active study blocks"
    ],
    contribution: "Implemented timestamp-based drift correction and synthesized clean acoustic chime alerts.",
    status: "Completed",
    isSample: true,
    githubUrl: "https://github.com/anushreekoparde-source",
    liveDemoUrl: "https://github.com/anushreekoparde-source",
    accentColor: "from-blue-600 to-yellow-400",
    iconName: "Timer",
    image: minorPomodoroTimerImg
  },
  {
    id: "minor-9",
    title: "Unit & Currency Converter",
    subtitle: "Multi-Domain Engineering & Exchange Conversion Utility",
    category: "minor",
    overview: "A precision conversion tool supporting length, mass, temperature, data storage, and live international currency calculations.",
    problemStatement: "Engineers and students waste time jumping between cluttered search pages for reliable metric, binary, and currency conversions.",
    objective: "Consolidate scientific and financial unit conversions into a clean, instant two-way input interface.",
    proposedSolution: "Constructed a deterministic factor-graph conversion engine with tabular precision formatting and fallback exchange rates.",
    techStack: ["JavaScript", "React", "Exchange Rate API", "Tailwind CSS"],
    keyFeatures: [
      "Bidirectional live calculation across 60+ scientific & data units",
      "Support for binary (KiB/MiB) vs decimal (KB/MB) storage units",
      "Quick swap toggle with full-precision copy support",
      "Offline cached conversion tables for zero-latency access"
    ],
    contribution: "Designed the unit factor registry, precision rounding utilities, and keyboard-friendly interface.",
    status: "Prototype Completed",
    isSample: true,
    githubUrl: "https://github.com/anushreekoparde-source",
    liveDemoUrl: "https://github.com/anushreekoparde-source",
    accentColor: "from-blue-600 to-blue-800",
    iconName: "ArrowLeftRight",
    image: minorUnitConverterImg
  },
  {
    id: "minor-10",
    title: "Quiz & Flashcard Engine",
    subtitle: "Interactive CS Concept Revision & Timed Quiz Runner",
    category: "minor",
    overview: "A lightweight study tool offering timed multiple-choice computer science quizzes alongside flip-card active recall decks.",
    problemStatement: "Passive reading of lecture PDFs fails to test real-time conceptual recall before technical interviews and exams.",
    objective: "Provide a fast, zero-friction quiz runner with instant answer explanations and topic-wise score summaries.",
    proposedSolution: "Built a JSON-driven question bank renderer with animated card flips, timer checkpoints, and mistake review mode.",
    techStack: ["React", "TypeScript", "Tailwind CSS", "JSON Schema"],
    keyFeatures: [
      "Topic decks covering DBMS, OS, Computer Networks, and DSA",
      "Instant answer verification with detailed technical explanations",
      "Timed mock quiz mode with end-of-round accuracy breakdown",
      "Flagged-question bookmarking for targeted revision"
    ],
    contribution: "Curated CS question schemas and built the interactive flip-card and scoring state machine.",
    status: "Prototype Completed",
    isSample: true,
    githubUrl: "https://github.com/anushreekoparde-source",
    liveDemoUrl: "https://github.com/anushreekoparde-source",
    accentColor: "from-yellow-400 to-blue-600",
    iconName: "HelpCircle",
    image: minorQuizFlashcardsImg
  },
  {
    id: "minor-11",
    title: "Expense Splitter Utility",
    subtitle: "Group Bill Settlement & Debt Simplification Calculator",
    category: "minor",
    overview: "A practical calculator helping roommates and student project groups split shared bills and minimize settlement transfers.",
    problemStatement: "Group trips and shared expenses create tangled who-owes-whom chains that are tedious to reconcile manually.",
    objective: "Calculate minimal cash-flow settlements using greedy net-balance matching for instant clarity.",
    proposedSolution: "Applied a greedy min-cash-flow settlement algorithm in TypeScript with itemized uneven split ratios.",
    techStack: ["TypeScript", "React", "Algorithms", "Tailwind CSS"],
    keyFeatures: [
      "Equal, percentage, and exact-amount expense splitting modes",
      "Greedy debt-simplification reducing total transfer count",
      "Participant net balance breakdown with itemized ledger",
      "Shareable plain-text settlement summary export"
    ],
    contribution: "Implemented the greedy debt-minimization graph algorithm and interactive ledger UI.",
    status: "Prototype Completed",
    isSample: true,
    githubUrl: "https://github.com/anushreekoparde-source",
    liveDemoUrl: "https://github.com/anushreekoparde-source",
    accentColor: "from-blue-600 to-blue-700",
    iconName: "Receipt",
    image: ""
  },
  {
    id: "minor-12",
    title: "JSON Formatter & Validator",
    subtitle: "Developer Payload Linter, Minifier & Tree Inspector",
    category: "minor",
    overview: "A browser-based developer tool for validating, formatting, minifying, and inspecting deeply nested JSON API payloads.",
    problemStatement: "Debugging raw minified API responses without indentation or line-specific syntax error markers slows down backend integration.",
    objective: "Provide an instant, clean JSON workstation with collapsible tree nodes, error line pointers, and one-click minification.",
    proposedSolution: "Built a resilient parser wrapper displaying exact syntax error positions alongside an interactive collapsible JSON tree.",
    techStack: ["TypeScript", "React", "JSON Schema", "Tailwind CSS"],
    keyFeatures: [
      "Instant pretty-print (2/4 spaces) and whitespace minification",
      "Line-and-column syntax error diagnostics on malformed input",
      "Collapsible tree viewer with key-path copy support",
      "Sample API payload presets for quick testing"
    ],
    contribution: "Built the recursive tree node visualizer and diagnostic error pointer parser.",
    status: "Completed",
    isSample: true,
    githubUrl: "https://github.com/anushreekoparde-source",
    liveDemoUrl: "https://github.com/anushreekoparde-source",
    accentColor: "from-blue-700 to-yellow-500",
    iconName: "Braces",
    image: ""
  }
];

export const MAJOR_PROJECTS: ProjectItem[] = [
  {
    id: "major-1",
    title: "Smart Study Buddy",
    subtitle: "AI-Powered Adaptive Learning Assistant",
    category: "major",
    overview: "An intelligent study platform that analyzes lecture notes, generates personalized revision flashcards, quizzes students on weak concepts, and summarizes dense academic textbooks.",
    problemStatement: "Students spend hours creating flashcards and practice exams manually instead of engaging in high-retention active recall and spaced repetition.",
    objective: "Accelerate academic comprehension by automatically generating interactive study pathways tailored to individual student weaknesses.",
    proposedSolution: "Integrated modern natural language processing models with spaced-repetition algorithms (SuperMemo SM-2) and an interactive flashcard UI.",
    techStack: ["React", "Python FastAPI", "Natural Language Processing", "PostgreSQL", "Tailwind CSS"],
    keyFeatures: [
      "Automated summary & key-takeaway extraction from lecture slides",
      "Algorithmic spaced repetition flashcards with SM-2 scheduling",
      "Interactive mock quiz generation with immediate explanations",
      "Visual knowledge mastery graph displaying topic proficiency"
    ],
    contribution: "Co-designed the frontend interface and integrated prompt engineering pipelines for structured quiz generation.",
    status: "Conceptual Design",
    isSample: true,
    githubUrl: "https://github.com/anushreekoparde-source",
    liveDemoUrl: "https://github.com/anushreekoparde-source",
    accentColor: "from-blue-600 to-blue-800",
    iconName: "Brain",
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "major-2",
    title: "AI-Based Resume Analyzer",
    subtitle: "Automated ATS Resume Parsing & Skill Alignment Engine",
    category: "major",
    overview: "A recruitment-readiness tool that parses PDF resumes, benchmarks skill match rates against job descriptions, and provides actionable recommendations to beat Applicant Tracking Systems.",
    problemStatement: "Job seekers often face high rejection rates due to formatting errors or missing industry keywords that ATS algorithms screen out before human recruiters review them.",
    objective: "Empower applicants with clear, objective scoring metrics, missing skill detection, and readability improvements.",
    proposedSolution: "Utilized PDF text parsing, semantic similarity embeddings, and keyword frequency extraction to produce a comprehensive resume audit report.",
    techStack: ["Python", "PyPDF2 / PDFMiner", "TF-IDF / Embeddings", "React", "Chart.js"],
    keyFeatures: [
      "PDF parsing with extraction of skills, education, and experience",
      "Job description alignment score with missing keyword highlights",
      "Action verb strength and formatting audit checklist",
      "One-click suggestions for stronger bullet point phrasing"
    ],
    contribution: "Built the resume upload and visualization portal, including interactive comparison radars.",
    status: "Prototype Completed",
    isSample: true,
    githubUrl: "https://github.com/anushreekoparde-source",
    liveDemoUrl: "https://github.com/anushreekoparde-source",
    accentColor: "from-blue-700 to-amber-400",
    iconName: "FileSearch",
    image: "https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "major-3",
    title: "Indian Sign Language Recognition System",
    subtitle: "Real-Time Computer Vision Gesture Translator",
    category: "major",
    overview: "An assistive technology platform converting Indian Sign Language (ISL) hand gestures into real-time spoken audio and text, bridging communication barriers for the deaf and hard of hearing.",
    problemStatement: "Millions of deaf and speech-impaired citizens face communication barriers in educational institutions, banks, and healthcare facilities.",
    objective: "Deliver a low-latency, webcam-based recognition prototype capable of translating ISL alphabet and common phrase gestures.",
    proposedSolution: "Leveraged MediaPipe for 21 3D hand landmark detection, coupled with machine learning classifiers trained on normalized keypoints.",
    techStack: ["Python", "OpenCV", "MediaPipe Hands", "TensorFlow / Scikit-Learn", "Flask"],
    keyFeatures: [
      "Real-time 30 FPS hand landmark detection from consumer webcams",
      "Dynamic gesture classification for ISL alphabets and common expressions",
      "Audio speech synthesis output for two-way conversation",
      "Practice module with interactive feedback for learners"
    ],
    contribution: "Curated dataset collection of hand gesture landmarks, trained classification models, and tuned inference latency.",
    status: "Prototype Completed",
    isSample: true,
    githubUrl: "https://github.com/anushreekoparde-source",
    liveDemoUrl: "https://github.com/anushreekoparde-source",
    accentColor: "from-blue-600 to-yellow-400",
    iconName: "Hand",
    image: "https://images.unsplash.com/photo-1534531173927-aeb928ec5bb0?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "major-4",
    title: "Smart Attendance Management System",
    subtitle: "Facial Biometrics & Geo-Fenced Student Presence System",
    category: "major",
    overview: "An automated classroom attendance system combining facial recognition biometrics with campus geo-fencing to eliminate proxy attendance and save instructional lecture time.",
    problemStatement: "Traditional roll calls consume 10-15 minutes of lecture time, while RFID card scanners are vulnerable to student buddy-punching.",
    objective: "Provide instantaneous, tamper-resistant attendance verification that automatically synchronizes with college administration servers.",
    proposedSolution: "Engineered a dual-verification workflow: campus perimeter GPS validation paired with face detection embeddings and liveness checks.",
    techStack: ["Python", "DeepFace / OpenCV", "React", "MongoDB", "Express.js"],
    keyFeatures: [
      "Sub-second face recognition with anti-spoofing liveness checks",
      "Configurable GPS polygon geo-fencing for physical lecture halls",
      "Real-time analytics dashboard for faculty and administrators",
      "Automated alerts for consecutive absentees"
    ],
    contribution: "Implemented facial embedding comparisons and designed the administration dashboard.",
    status: "In Progress",
    isSample: true,
    githubUrl: "https://github.com/anushreekoparde-source",
    liveDemoUrl: "https://github.com/anushreekoparde-source",
    accentColor: "from-blue-700 to-amber-400",
    iconName: "UserCheck",
    image: "https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "major-5",
    title: "Personal Finance Tracker",
    subtitle: "ML Budget Forecasting & Expense Anomaly Dashboard",
    category: "major",
    overview: "A personal wealth and expense management application featuring ML-based spending classification, recurring subscription tracking, and predictive budget forecasting.",
    problemStatement: "Individuals struggle with financial discipline due to fragmented bank statements and tedious manual spreadsheets.",
    objective: "Make financial tracking effortless and insightful with visual budget targets, anomaly alerts, and predictive balance modeling.",
    proposedSolution: "Constructed an interactive web portal with automated expense categorization, recurring transaction schedules, and Scikit-Learn linear forecasting.",
    techStack: ["Python", "Scikit-Learn", "React", "TypeScript", "Chart.js"],
    keyFeatures: [
      "Categorized expense logging with receipt upload tags",
      "Dynamic monthly budget gauges with over-budget alerts",
      "Monthly savings trajectory forecast using linear regression",
      "Subscription recurrence tracker with renewal reminders"
    ],
    contribution: "Built interactive chart dashboards and budget alert calculation engines.",
    status: "Prototype Completed",
    isSample: true,
    githubUrl: "https://github.com/anushreekoparde-source",
    liveDemoUrl: "https://github.com/anushreekoparde-source",
    accentColor: "from-blue-600 to-blue-800",
    iconName: "Wallet",
    image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "major-6",
    title: "Online Learning Management System",
    subtitle: "AI-Assisted Virtual Classroom with Adaptive Quizzes",
    category: "major",
    overview: "A modern education portal supporting interactive course curricula, AI-generated lesson summaries, adaptive mastery quizzes, and learner progress analytics.",
    problemStatement: "Legacy LMS platforms are often clunky, unintuitive, and fail to personalize revision difficulty for students learning at different paces.",
    objective: "Create a lightweight, intelligent virtual academy environment with adaptive recommendations and role-based dashboards for instructors and students.",
    proposedSolution: "Architected a modular full-stack application combining NLP content indexing, adaptive quiz pacing, and structured progress tracking.",
    techStack: ["Python FastAPI", "NLP / Embeddings", "React", "PostgreSQL", "Tailwind CSS"],
    keyFeatures: [
      "Structured video lessons with timestamped notes and bookmarking",
      "Interactive assessment sandbox with instant validation",
      "Instructor analytics on student progression and completion rates",
      "Automated completion certification"
    ],
    contribution: "Developed student course player interface and assessment submission workflows.",
    status: "In Progress",
    isSample: true,
    githubUrl: "https://github.com/anushreekoparde-source",
    liveDemoUrl: "https://github.com/anushreekoparde-source",
    accentColor: "from-amber-400 to-blue-600",
    iconName: "BookOpen",
    image: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "major-7",
    title: "Healthcare Appointment Management System",
    subtitle: "Smart Triage Scheduling & Clinic Coordination Portal",
    category: "major",
    overview: "A healthcare administration system coordinating AI-assisted symptom intake triage, specialist scheduling, medical history records, and no-show risk prediction.",
    problemStatement: "Patients endure long clinic wait times while clinics suffer from schedule gaps caused by unnotified no-shows and manual department routing.",
    objective: "Streamline clinic scheduling through smart intake routing, real-time calendar synchronization, and automated reminders.",
    proposedSolution: "Engineered a scheduling engine pairing predictive no-show scoring and symptom-to-specialty matching with conflict-free slot reservation.",
    techStack: ["Python", "Scikit-Learn", "React", "MySQL", "FastAPI"],
    keyFeatures: [
      "Real-time calendar slot reservation with double-booking prevention",
      "Doctor specialty search, credentials, and clinic location mapping",
      "Digital prescription repository accessible to patients via patient portal",
      "Automated appointment reminders reducing clinic no-shows"
    ],
    contribution: "Built calendar reservation UI, time-slot conflict detection algorithms, and API endpoints.",
    status: "Conceptual Design",
    isSample: true,
    githubUrl: "https://github.com/anushreekoparde-source",
    liveDemoUrl: "https://github.com/anushreekoparde-source",
    accentColor: "from-blue-600 to-blue-800",
    iconName: "Stethoscope",
    image: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: "major-8",
    title: "Intelligent Career Guidance System",
    subtitle: "Skill-Based Career Pathway Recommendation Platform",
    category: "major",
    overview: "A decision-support system analyzing student academic marks, extracurricular interests, technical proficiencies, and career goals to suggest optimal roadmaps.",
    problemStatement: "Undergraduate students often face career uncertainty due to lack of personalized mentorship and industry insights.",
    objective: "Offer data-grounded career recommendations paired with curated learning milestones, required certifications, and skill expectations.",
    proposedSolution: "Combined rule-based decision trees with machine learning collaborative filtering trained on professional trajectory profiles.",
    techStack: ["Python", "Flask", "React", "Pandas", "Scikit-Learn"],
    keyFeatures: [
      "Adaptive skill assessment questionnaire",
      "Top career roadmap recommendations with milestone checklists",
      "Skill gap identification with recommended free learning resources",
      "Interactive market demand and competency visualizations"
    ],
    contribution: "Created the interactive career roadmap generator and integrated recommendation scoring models.",
    status: "Prototype Completed",
    isSample: true,
    githubUrl: "https://github.com/anushreekoparde-source",
    liveDemoUrl: "https://github.com/anushreekoparde-source",
    accentColor: "from-amber-400 to-blue-600",
    iconName: "Compass",
    image: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=800&q=80"
  }
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "ai-ml",
    title: "AI & Machine Learning",
    description: "Core ML modeling, deep neural networks, computer vision, and NLP architectures.",
    color: "from-blue-600 to-blue-800",
    skills: [
      { name: "PyTorch & TensorFlow", level: 84, icon: "Brain", tag: "Deep Learning & Training" },
      { name: "Scikit-Learn", level: 88, icon: "Cpu", tag: "Classical ML & Pipelines" },
      { name: "OpenCV & MediaPipe", level: 82, icon: "Eye", tag: "Real-Time Computer Vision" },
      { name: "NLP & Transformers", level: 85, icon: "MessageSquare", tag: "Embeddings & Text Models" },
      { name: "LangChain & RAG", level: 80, icon: "Sparkles", tag: "LLM Orchestration & Retrieval" }
    ]
  },
  {
    id: "languages",
    title: "Programming Languages",
    description: "Core languages powering AI research, backend inference APIs, and product interfaces.",
    color: "from-blue-700 to-amber-400",
    skills: [
      { name: "Python", level: 92, icon: "Code2", tag: "AI/ML, NumPy & Pandas" },
      { name: "TypeScript", level: 84, icon: "FileCode", tag: "Type-Safe AI Web Apps" },
      { name: "JavaScript", level: 88, icon: "Braces", tag: "Modern ES6+ / Async" },
      { name: "Java & C++", level: 78, icon: "Terminal", tag: "DSA & Systems Performance" },
      { name: "SQL", level: 84, icon: "Database", tag: "Analytical Queries" }
    ]
  },
  {
    id: "backend",
    title: "AI APIs & Backend",
    description: "High-throughput inference servers, REST endpoints, and asynchronous orchestration.",
    color: "from-blue-600 to-yellow-400",
    skills: [
      { name: "Python FastAPI / Flask", level: 86, icon: "Cpu", tag: "Model Serving & APIs" },
      { name: "Node.js & Express.js", level: 80, icon: "Server", tag: "Application Gateways" },
      { name: "RESTful & Streaming APIs", level: 85, icon: "Share2", tag: "SSE / Token Streaming" },
      { name: "Prompt Engineering", level: 88, icon: "Workflow", tag: "Structured Outputs & Eval" }
    ]
  },
  {
    id: "database",
    title: "Data & Vector Stores",
    description: "Relational schemas, vector similarity indexing, and structured data pipelines.",
    color: "from-blue-700 to-amber-400",
    skills: [
      { name: "PostgreSQL & pgvector", level: 80, icon: "HardDrive", tag: "Relational + Vector Search" },
      { name: "FAISS / ChromaDB", level: 78, icon: "Database", tag: "Semantic Embeddings Index" },
      { name: "MySQL & SQLite", level: 84, icon: "Archive", tag: "Structured Persistence" },
      { name: "MongoDB", level: 74, icon: "FileJson", tag: "Document & Metadata Store" }
    ]
  },
  {
    id: "frontend",
    title: "Frontend & MLOps Tools",
    description: "Interactive AI dashboards, experiment tracking, and reproducible deployments.",
    color: "from-blue-600 to-blue-800",
    skills: [
      { name: "React & Tailwind CSS", level: 88, icon: "Layers", tag: "AI Product Interfaces" },
      { name: "Git & GitHub", level: 88, icon: "GitBranch", tag: "Version Control & CI" },
      { name: "Jupyter & Colab", level: 90, icon: "Monitor", tag: "Experimentation & EDA" },
      { name: "Docker (Basics)", level: 70, icon: "Container", tag: "Containerized Inference" }
    ]
  }
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: "cert-1",
    title: "Python for Data Science & AI",
    category: "Programming",
    description: "Vectorized computing with NumPy, tabular pipelines in Pandas, functional paradigms, and clean modular Python for ML.",
    topics: ["NumPy & Pandas", "Data Pipelines", "OOP in Python", "Async Inference"],
    isSample: true,
    accentColor: "from-blue-600 to-blue-800",
    issueDate: "Sample Verification"
  },
  {
    id: "cert-2",
    title: "Generative AI & LLM Engineering",
    category: "AI & Data",
    description: "Transformer architectures, prompt design, structured tool calling, Retrieval-Augmented Generation (RAG), and evaluation.",
    topics: ["Transformer Attention", "RAG Pipelines", "Vector Embeddings", "LLM Evaluation"],
    isSample: true,
    accentColor: "from-blue-700 to-amber-400",
    issueDate: "Sample Verification"
  },
  {
    id: "cert-3",
    title: "FastAPI & AI Web Engineering",
    category: "Web Engineering",
    description: "Building high-throughput Python inference backends, Pydantic validation, streaming responses, and React AI interfaces.",
    topics: ["FastAPI & Pydantic", "Token Streaming", "REST Integration", "Responsive UI"],
    isSample: true,
    accentColor: "from-blue-600 to-yellow-400",
    issueDate: "Sample Verification"
  },
  {
    id: "cert-4",
    title: "Deep Learning & Neural Networks",
    category: "AI & Data",
    description: "Backpropagation, CNNs, RNNs/LSTMs, regularization techniques, and training optimization with PyTorch.",
    topics: ["PyTorch Tensors", "CNNs & Transfer Learning", "Adam & BatchNorm", "Loss Optimization"],
    isSample: true,
    accentColor: "from-blue-700 to-amber-400",
    issueDate: "Sample Verification"
  },
  {
    id: "cert-5",
    title: "Database Management & Vector Search",
    category: "Databases",
    description: "Relational SQL modeling (1NF-BCNF), indexing strategies, ACID compliance, and semantic cosine-similarity retrieval.",
    topics: ["Relational Algebra", "pgvector Indexing", "Query Optimization", "ACID Transactions"],
    isSample: true,
    accentColor: "from-blue-600 to-blue-800",
    issueDate: "Sample Verification"
  },
  {
    id: "cert-6",
    title: "Supervised Machine Learning & Regression",
    category: "AI & Data",
    description: "Feature engineering, gradient descent, decision trees, ensemble boosting, cross-validation, and precision-recall tuning.",
    topics: ["Gradient Descent", "XGBoost & Trees", "Cross-Validation", "ROC-AUC Metrics"],
    isSample: true,
    accentColor: "from-amber-400 to-blue-600",
    issueDate: "Sample Verification"
  },
  {
    id: "cert-7",
    title: "Cloud AI & MLOps Foundations",
    category: "Infrastructure",
    description: "Model packaging with Docker, GPU/CPU inference scaling, CI/CD for ML pipelines, and cloud deployment workflows.",
    topics: ["Docker Containers", "Model Serving", "Cloud Endpoints", "Pipeline Monitoring"],
    isSample: true,
    accentColor: "from-blue-600 to-blue-800",
    issueDate: "Sample Verification"
  },
  {
    id: "cert-8",
    title: "AI Safety, Security & Privacy",
    category: "Security",
    description: "Prompt injection mitigation, PII redaction, OWASP LLM Top 10 defenses, and secure API authentication patterns.",
    topics: ["OWASP LLM Top 10", "Prompt Guardrails", "TLS/Auth Tokens", "Data Privacy"],
    isSample: true,
    accentColor: "from-blue-700 to-amber-400",
    issueDate: "Sample Verification"
  },
  {
    id: "cert-9",
    title: "Computer Vision with OpenCV & MediaPipe",
    category: "AI & Data",
    description: "Real-time image preprocessing, 21-point hand landmark extraction, facial embeddings, and low-latency webcam inference.",
    topics: ["OpenCV Pipelines", "MediaPipe Landmarks", "Face Embeddings", "FPS Optimization"],
    isSample: true,
    accentColor: "from-blue-600 to-yellow-400",
    issueDate: "Sample Verification"
  },
  {
    id: "cert-10",
    title: "Data Structures & Algorithms",
    category: "Computer Science Core",
    description: "Algorithmic problem solving across graphs, trees, heaps, dynamic programming, and asymptotic complexity analysis.",
    topics: ["Big O Asymptotics", "Graph Traversals", "Trees & Heaps", "Dynamic Programming"],
    isSample: true,
    accentColor: "from-blue-700 to-amber-400",
    issueDate: "Sample Verification"
  }
];

export const SAMPLE_RESUME = {
  header: {
    name: "ANUSHREE KOPARDE",
    title: "AI Engineer & Machine Learning Developer",
    email: "anushreekoparde@gmail.com",
    github: "github.com/anushreekoparde-source",
    linkedin: "linkedin.com/in/anushree-koparde-274943297",
    location: "India (Editable Location)"
  },
  professionalSummary: "Aspiring AI Engineer and Computer Science undergraduate specializing in applied machine learning, Natural Language Processing (LLMs/RAG), and real-time computer vision. Experienced in building end-to-end intelligent systems combining Python model pipelines (PyTorch, Scikit-Learn, OpenCV) with clean FastAPI backends and interactive React frontends.",
  education: [
    {
      institution: "Bachelor of Technology / Engineering in Computer Science (AI & ML Focus – Sample)",
      university: "Affiliated University / College (Editable)",
      period: "2022 – 2026 (Editable)",
      cgpa: "8.6 / 10.0 (Sample – Editable)",
      coursework: "Machine Learning, Artificial Intelligence, Data Structures & Algorithms, Database Management Systems, Computer Vision, Operating Systems"
    },
    {
      institution: "Higher Secondary Certificate (HSC) (Sample)",
      board: "State / Central Board of Secondary Education (Editable)",
      period: "2020 – 2022 (Editable)",
      percentage: "88.4% (Sample – Editable)"
    }
  ],
  technicalSkills: {
    languages: "Python, TypeScript, JavaScript, SQL, C++, Java",
    webTechnologies: "PyTorch, TensorFlow, Scikit-Learn, OpenCV, MediaPipe, LangChain, FastAPI, React, Tailwind CSS",
    databases: "PostgreSQL (pgvector), FAISS, MySQL, MongoDB, SQLite",
    toolsAndPlatforms: "Git, GitHub, Jupyter, Docker (Basics), Linux, Postman, VS Code",
    coreConcepts: "Supervised/Unsupervised ML, Deep Learning, NLP & RAG, Computer Vision, Data Structures & Algorithms"
  },
  selectedProjects: [
    {
      title: "Smart Study Buddy (AI Learning & RAG Concept)",
      tech: "Python FastAPI, NLP, Embeddings, React, PostgreSQL",
      points: [
        "Engineered an adaptive AI study assistant extracting structured summaries, concept maps, and spaced-repetition flashcards from lecture notes.",
        "Implemented SM-2 memory scheduling paired with semantic topic retrieval to target individual knowledge gaps.",
        "Built interactive quiz generation endpoints with immediate step-by-step reasoning explanations."
      ]
    },
    {
      title: "AI-Based Resume Analyzer (NLP & ATS Engine)",
      tech: "Python, Embeddings / TF-IDF, PyPDF2, React, Chart.js",
      points: [
        "Built an automated ATS scoring engine parsing PDF resumes and computing semantic skill alignment against job descriptions.",
        "Visualized competency gaps and missing domain keywords under 2 seconds per document."
      ]
    },
    {
      title: "Indian Sign Language Recognition System (Computer Vision)",
      tech: "Python, OpenCV, MediaPipe Hands, TensorFlow, Flask",
      points: [
        "Trained a real-time 30 FPS hand-landmark gesture classifier translating ISL signs into live text and synthesized speech."
      ]
    }
  ],
  certifications: [
    "Generative AI & LLM Engineering (Sample – Editable)",
    "Deep Learning & Neural Networks (Sample – Editable)",
    "Computer Vision with OpenCV & MediaPipe (Sample – Editable)",
    "Supervised Machine Learning & Regression (Sample – Editable)",
    "Python for Data Science & AI (Sample – Editable)"
  ],
  leadershipAndActivities: [
    "Active builder in AI/ML hackathons, Kaggle-style challenges, and technical symposiums.",
    "Student mentor for Python, machine learning fundamentals, and algorithmic problem solving.",
    "Contributor to campus workshops exploring responsible AI and applied computer vision."
  ]
};
