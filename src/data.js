// Single source of truth for site content.
// Merged from the previous site plus the software and teaching resumes.

export const profile = {
  name: "Samyak Mehta",
  first: "Samyak",
  last: "Mehta",
  role: "Full Stack Developer",
  tagline:
    "I build fast, reliable web platforms end to end. Currently shipping institutional trading products at BitGo.",
  email: "samyak.mt@gmail.com",
  github: "https://github.com/samyakk123",
  linkedin: "https://www.linkedin.com/in/samyak-m",
  resumes: [
    { label: "Software resume", href: "/resume/Samyak_Mehta_Resume_Software.pdf" },
    { label: "Teaching resume", href: "/resume/Samyak_Mehta_Resume_Teaching.pdf" },
  ],
};

export const highlights = [
  { value: "50%", label: "faster real-time data delivery at BitGo" },
  { value: "300%", label: "load-time improvement on large menu tables" },
  { value: "4", label: "courses taught as a U of T TA" },
  { value: "3.73", label: "cGPA on a 4.0 scale" },
];

export const education = {
  degree: "Honours Bachelor of Science",
  field: "Computer Science (Specialist, Software Engineering) and Statistics (Major)",
  school: "University of Toronto",
  dates: "Sept 2019 – Apr 2023",
  gpa: "cGPA 3.73 / 4.0",
};

export const skills = [
  {
    group: "Languages",
    items: ["TypeScript", "JavaScript", "Ruby", "Python", "Java", "C", "SQL", "HTML", "CSS", "Shell"],
  },
  {
    group: "Frameworks & tools",
    items: [
      "React", "Angular", "Vue.js", "Ruby on Rails", "Sidekiq", "Spring Boot", "NestJS", "GraphQL",
      "MongoDB", "PostgreSQL", "Firebase", "Docker", "AWS Lambda", "Figma", "Jira", "GitHub",
    ],
  },
  {
    group: "Concepts",
    items: [
      "RESTful APIs", "WebSockets", "Agile (Scrum)", "Unit & integration testing", "JUnit",
      "CI/CD (Jenkins)", "Terraform",
    ],
  },
];

export const experience = [
  {
    role: "Full Stack Developer",
    org: "BitGo",
    dates: "Sept 2024 – Present",
    current: true,
    bullets: [
      "Re-architected product representation around platform-independent symbols, enabling BitGo to support non-standard and tokenized assets while maintaining consistent market data, trading, and UI experiences across the platform.",
      "Accelerated real-time trading workflows by optimizing WebSocket data preloading and caching, improving data delivery speed by 50% and reducing latency by 3 seconds across orderbooks, order forms, and live market data.",
      "Improved trading responsiveness through on-demand data loading and React Query caching with optimistic updates, so users see changes instantly without waiting for API responses.",
      "Expanded trading capabilities by delivering end-to-end support for Request for Quote (RFQ) and tokenized equities, enabling the platform to support new institutional trading products.",
    ],
    tags: ["React", "React Query", "WebSockets", "TypeScript"],
  },
  {
    role: "Software Developer",
    org: "Stealth Startup",
    dates: "",
    bullets: [
      "Built a full-stack solution enabling admins to modify user permissions, including a backend API, approval handler, and a frontend React Query mutation for seamless role management.",
      "Optimized user authentication, reducing signup time by integrating three efficient authentication methods.",
      "Reduced page load times by implementing bulk pending approvals to avoid N+1 query problems across multiple approval types.",
    ],
    tags: ["React Query", "Authentication", "API design"],
  },
  {
    role: "Full Stack Developer",
    org: "Compass Digital",
    dates: "Mar 2024 – Sept 2024",
    bullets: [
      "Developed an improved paginated table for large menu groups, achieving a 300% improvement in load times.",
      "Integrated inline price editing with tag filtering, cutting operator price-update time by 50% in Vue.js.",
      "Designed and implemented a GraphQL bulk API call system that reduced requests per page load by 40%, speeding up loads.",
    ],
    tags: ["Vue.js", "GraphQL"],
  },
  {
    role: "Software Developer",
    org: "Altus Group",
    dates: "May 2023 – Jan 2024",
    bullets: [
      "Developed and optimized SQL-based APIs in Python, streamlining user validation, status checks, and event message processing.",
      "Implemented AWS Lambda functions that supported critical production updates and multi-environment testing.",
      "Strengthened security with JWT token auth and improved backend performance by optimizing user API calls in GraphQL.",
    ],
    tags: ["Python", "SQL", "AWS Lambda", "GraphQL", "JWT"],
  },
  {
    role: "Full Stack Developer Intern",
    org: "Shopify",
    dates: "May 2022 – Sept 2022",
    bullets: [
      "Automated charge creation for merchant-facing fees, streamlining billing and saving the billing ops team 25% of their time in Ruby on Rails.",
      "Revamped the merchant-facing UX with GraphQL and React, creating a new UI and improving the overall experience.",
      "Designed and implemented a new validation process ahead of BFCM (Black Friday, Cyber Monday), for smoother transactions for merchants and their customers.",
    ],
    tags: ["Ruby on Rails", "React", "GraphQL"],
  },
  {
    role: "Software Developer Intern",
    org: "Cineplex Digital Media",
    dates: "Jan 2022 – Apr 2022",
    bullets: [
      "Collaborated on the LCBO Kiosk machine, implementing features, updating content, and fixing bugs with React and Electron.",
      "Integrated a map feature so users can easily locate store locations for individual products.",
      "Managed testing, QA, and project scoping across different countries and languages, ensuring clear communication and successful delivery.",
    ],
    tags: ["React", "Electron"],
  },
  {
    role: "Open-Source Developer, MLH Fellowship",
    org: "Meta",
    dates: "Feb 2022 – Apr 2022",
    bullets: [
      "Developed disjointed time buckets in Python and Terraform for clustering information together, useful for retro-actioning and viewing representative media.",
      "Performed benchmark testing in PyTest and with AWS Lambda to maximize efficiency at minimal memory cost.",
      "Created a custodian Lambda in Python and AWS that automates the HMA process over timed intervals, eliminating the need for user intervention.",
    ],
    tags: ["Python", "Terraform", "AWS Lambda", "PyTest"],
  },
];

export const teaching = [
  {
    role: "Teaching Assistant",
    org: "University of Toronto",
    dates: "2019 – 2023",
    bullets: [
      "Selected as a TA across 4 courses: Introduction to Programming (CSCA20, 4 terms), Engineering Large Software Systems (CSCD01), Introduction to Databases (CSCC43), and Introduction to Graph Theory (MATC32).",
      "Recognized as a top-performing TA and invited to a select pool prioritized for future appointments.",
      "Led tutorials, office hours, and 1-on-1 instruction for students across varying levels of CS experience, and assisted with marking.",
      "In CSCD01, guided students through real issues in open-source libraries (NumPy, Pandas, scikit-learn) and graded software design and implementation for efficiency and clean code.",
      "Simplified complex programming and CS concepts through practical examples, debugging, and hands-on guidance.",
    ],
    tags: ["CSCA20", "CSCD01", "CSCC43", "MATC32"],
  },
  {
    role: "Academic Representative",
    org: "AMACSS, University of Toronto",
    orgHref: "https://www.amacss.org/",
    dates: "2020 – 2021",
    bullets: [
      "Led midterm and final exam review seminars for first-year students, breaking down challenging CSM concepts.",
      "Held weekly office hours, providing individualized academic support across first-year CSM courses.",
      "Collaborated with student representatives to organize and deliver academic events for the CSM community.",
    ],
    link: {
      label: "Watch the MATA31 (Calculus 1) review seminar",
      href: "https://www.youtube.com/watch?v=bFNTCCG0ox8&t=1435s",
    },
    tags: [],
  },
];

export const earlier = [
  {
    role: "Full Stack Developer",
    org: "University of Toronto",
    bullets: [
      "Reduced Firebase database calls by 60% by batch-updating existing NoSQL queries.",
      "Leveraged Google Cloud APIs to capture, process, and analyze voice input using machine learning.",
      "Developed IELTS training modules with React and Styled Components, used by 400+ international university students.",
    ],
    tags: ["React", "Firebase", "Google Cloud"],
  },
  {
    role: "Developer Intern",
    org: "FundSERV Inc.",
    bullets: [
      "Automated manual client forms, improving efficiency by 20% by refining catalog items used by 200+ FundSERV members.",
      "Configured virtual machine infrastructure with SQL to connect internal developer service portals.",
      "Built JavaScript API integrations to transfer confidential client data across platforms including Salesforce and ServiceNow.",
    ],
    tags: ["JavaScript", "SQL", "ServiceNow", "Salesforce"],
  },
  {
    role: "Frontend Developer",
    org: "MEIO (Medical Education Initiative Organization)",
    bullets: [
      "Cut page load time from seconds to instant by migrating from old university servers to GitHub Pages.",
      "Designed and built new UI screens for upcoming events using Figma, Bootstrap and jQuery.",
      "Ran weekly demos over Microsoft Teams for 20+ organization executives.",
    ],
    tags: ["Figma", "Bootstrap", "jQuery"],
  },
  {
    role: "Camp Counselor",
    org: "YMCA",
    orgHref: "https://ymcagta.org/camps-and-outdoor-education/join-our-camps-and-outdoor-education-team",
    bullets: [
      "Taught campers a range of outdoor activities and ensured safe use and return of equipment.",
      "Co-led groups of children, organizing and managing activities, with weekly plans and reports to keep programming fresh.",
    ],
    tags: [],
  },
  {
    role: "Youth in Policing Initiative (YIPI)",
    org: "Toronto Police, Division 41",
    orgHref: "http://www.torontopolice.on.ca/yipi/",
    bullets: [
      "Set up, ran, and presented community events, and helped officers organize information and build presentations.",
      "Visited daycares and schools to inform students and parents about available services and programs.",
    ],
    tags: [],
  },
];

export const projects = [
  {
    title: "DrawHub",
    blurb:
      "A collaborative drawing platform where multiple contributors draw on one canvas with real-time updates.",
    bullets: [
      "Built on NestJS and an Nx monorepo with WebSocket live updates.",
      "Email notifications to contributors via Redis, NestJS queues and SendGrid.",
      "Stitching feature that behaves like GitHub's fork.",
    ],
    tags: ["NestJS", "React", "TypeScript", "Socket.io", "MongoDB", "Redis", "AWS S3", "OAuth", "Docker", "Kubernetes"],
    github: "https://github.com/navn-r/drawhub",
  },
  {
    title: "UImpactify",
    blurb: "An online e-learning platform built with a team of 7 using Agile and daily scrums.",
    bullets: [
      "Create and delete courses and assessments, upload files, and search for employment.",
      "Version control, Jira, and Scrum throughout development.",
    ],
    tags: ["Angular", "Node", "MongoDB", "Socket.io", "Chart.js", "GridFS", "Figma", "Jira"],
    github: "https://github.com/Samyakk123/U-Impactify",
    live: "https://uimpactify.herokuapp.com/",
  },
  {
    title: "Connect 4",
    blurb: "Player-vs-player and player-vs-AI Connect 4 with multiple difficulty levels.",
    bullets: [
      "Minimax with alpha-beta pruning picks the best moves.",
      "Difficulties tuned for every type of player.",
    ],
    tags: ["Java", "Swing", "Minimax"],
    github: "https://github.com/Samyakk123/Connect-4",
    live: "https://www.dropbox.com/s/1kxzexp4036xide/Connect%20Four.exe?dl=0",
    liveLabel: "Download",
  },
  {
    title: "Spotify API Clone",
    blurb: "A music service backend with social features.",
    bullets: [
      "Upload and favourite songs, follow and unfollow other profiles.",
      "Build playlists and query songs based on who you follow.",
    ],
    tags: ["Java", "Spring Boot", "MongoDB", "Neo4j"],
    github: "https://github.com/Samyakk123/Spotify-API-Clone",
  },
  {
    title: "Mock Linux Shell",
    blurb: "A mock file system mimicking the Linux shell, built in a group of three.",
    bullets: [
      "Applied OOP design patterns with low coupling.",
      "Agile workflow with daily scrums.",
    ],
    tags: ["Java", "OOP", "Scrum"],
    github: "https://github.com/Samyakk123/Mock-Linux-Shell",
  },
  {
    title: "Goblin Fighter",
    blurb: "An interactive side-scroller with auto-generated waves of enemies and lasers.",
    bullets: [
      "Custom-designed classes for wave generation and projectiles.",
      "Green-screen capture used to randomize playable characters.",
    ],
    tags: ["Python", "PyCharm", "GUI"],
    github: "https://github.com/Samyakk123/Goblin-fighters",
  },
];
