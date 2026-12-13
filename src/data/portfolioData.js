import mimoKioskImg from "../assets/projects/mimo-kiosk.jpg";
import cropnowWsisImg from "../assets/projects/cropnow-wsis.jpg";
import aetherscanAiImg from "../assets/projects/aetherscan-ai.jpg";
import accidentDetectionImg from "../assets/projects/accident-detection.jpg";
import womenSafetySosImg from "../assets/projects/women-safety-sos.jpg";

// ============================================================
// portfolioData.js — Centralized configuration for Huzaifa's Portfolio
// All external links, personal info, and content in one place.
// ============================================================

export const personalInfo = {
  name: "Huzaifa",
  firstName: "Mohamed Huzaifa S",
  brandName: "Md Huzaif",
  title: "Software Engineer · Full-Stack, Backend & AI",
  location: "Bengaluru, Karnataka",
  phone: "+91 8807698945",
  emails: {
    primary: "shuzaifasamee@gmail.com",
    secondary: "",
  },
  portfolioUrl: "http://www.shuzaifa.tech",
  summary:
    "MCA graduate and Software Engineer with 1 year of internship experience in full-stack development, backend engineering, RESTful API integration, AI-powered applications, and hardware-software integration. Skilled in Python, Java, JavaScript, Node.js, Express.js, FastAPI, Flask, SQL, and cloud technologies. Experienced in developing scalable backend services, integrating third-party APIs, and building web applications. Seeking Software Engineer, Backend Developer, or AI Engineer opportunities.",
  resumeUrl: "/Huzaifa_Resume.pdf",
};

export const socialLinks = {
  github: "https://github.com/shuzaifa23",
  linkedin: "https://www.linkedin.com/in/contact-mohamed-huzaifa-s-/",
  instagram: "https://www.instagram.com/s.huzaifa2?igsh=cGEyb3JjZmVyNWV3",
  whatsapp: "https://wa.me/918807698945?text=Hello%20Huzaifa%2C%20I%20came%20across%20your%20portfolio%20and%20would%20like%20to%20connect%20with%20you%20regarding%20a%20professional%20opportunity%2E",
  email: "shuzaifasamee@gmail.com",
};

export const heroContent = {
  badge: "1 Year Internship Experience · MCA Graduate · Bengaluru",
  greeting: "Hi, I'm Mohamed Huzaifa S",
  titleHighlight: "Software Engineer · Full-Stack, Backend & AI",
  subtitle:
    "MCA graduate & Software Engineer with 1 year of hands-on internship experience building scalable backend services, full-stack web apps, AI-powered systems, and hardware-software integrations.",
  ctaPrimary: { text: "View My Work", href: "#projects" },
  ctaSecondary: {
    text: "Contact Me",
    href: "mailto:shuzaifasamee@gmail.com?subject=Inquiry – Portfolio&body=Hello Huzaifa,%0D%0A%0D%0AI came across your portfolio and would like to discuss an opportunity with you.%0D%0A%0D%0ALooking forward to hearing from you.%0D%0ABest Regards,",
  },
  ctaResume: { text: "Download Resume", href: "/Huzaifa_Resume.pdf" },
};

export const aboutContent = {
  heading: "Hello!",
  bio: `Hi, my name is <span class="text-black text-xl font-black mx-1 tracking-wide uppercase">Huzaifa</span>, an MCA graduate and Software Engineer based in Bengaluru, Karnataka, with <span class="inline-block bg-black/20 text-white font-black px-2.5 py-0.5 rounded-lg border border-white/25 mx-0.5">1 Year of Internship Experience</span> in full-stack development, backend engineering, RESTful API integration, AI-powered applications, and Raspberry Pi hardware-software integration.`,
  techStack: ["Python", "Node.js", "FastAPI", "React.js", "PostgreSQL"],
};

// Process Data (Software Dev & AI Integration Workflow)
export const skillsContent = {
  badge: "My Process",
  heading: "Crafting Scalable Full-Stack, Backend & AI Systems",
  description: "",
  cards: [
    {
      number: "01",
      title: "Understand & Define",
      text: "Analyzing requirements across full-stack web apps, backend services, AI workflows, and hardware-software integrations."
    },
    {
      number: "02",
      title: "Design Data & APIs",
      text: "Architecting relational and geospatial schemas in MySQL, Oracle SQL, PostgreSQL/PostGIS, Supabase, and Firebase alongside clean RESTful APIs."
    },
    {
      number: "03",
      title: "Build Full-Stack & Backend",
      text: "Developing responsive React.js/Vite frontends and scalable backend services with Node.js, Express.js, Python, FastAPI, and Flask."
    },
    {
      number: "04",
      title: "Integrate AI & Hardware",
      text: "Integrating ML/LSTM models, YOLO & OpenCV vision, Google Gemini API, Cashfree payments, and Raspberry Pi + CUPS printer workflows."
    },
    {
      number: "05",
      title: "Test, Optimize & Deploy",
      text: "Debugging end-to-end workflows, enforcing kiosk and API validation, and deploying reliable production builds on Linux and Vercel."
    }
  ],
  endText: "Ready to deploy!"
};

// Technical Skills (No percentage bars)
export const technicalSkills = {
  categories: [
    {
      title: "Programming Languages",
      skills: ["Python", "Java", "JavaScript", "TypeScript", "HTML", "CSS"]
    },
    {
      title: "Backend & Frameworks",
      skills: ["Node.js", "Express.js", "FastAPI", "Flask", "RESTful APIs", "React.js", "Vite"]
    },
    {
      title: "AI / ML & Computer Vision",
      skills: ["YOLO", "OpenCV", "Scikit-learn", "LSTM", "TF-IDF", "Google Gemini API"]
    },
    {
      title: "Databases",
      skills: ["MySQL", "Oracle SQL", "PostgreSQL", "PostGIS", "Firebase", "Supabase"]
    },
    {
      title: "Tools & Infrastructure",
      skills: ["Git", "GitHub", "VS Code", "Vercel", "Raspberry Pi", "CUPS", "Linux"]
    },
    {
      title: "Integrations & Engineering",
      skills: ["Cashfree Payment Gateway", "Telegram API", "Static Code Analysis", "Kiosk-Binding Validation", "Hardware-Software Integration", "Testing & Debugging"]
    }
  ]
};

// Projects Data (Omit misleading View Code buttons, show View GitHub Profile instead)
export const projects = [
  {
    id: "mimo-smart-printing-kiosk",
    number: "01",
    year: "8 MONTHS",
    category: "MIMO · FULL-STACK & IOT",
    gradient: "from-[#5A67D8] via-[#6B5CE7] to-[#7E4BC4]",
    image: mimoKioskImg,
    badge: "🖨️ Full-Stack & Hardware Integration",
    title: "MIMO Smart Printing Kiosk & Cloud Platform",
    description:
      "Developed frontend interfaces for the MIMO web application and smart printing kiosk screens, alongside backend services and RESTful APIs in Node.js, Express.js, and Python (FastAPI). Maintained Raspberry Pi Linux kiosk services, integrated CUPS printer management, Cashfree payment gateway, Supabase, Firebase, and Vercel, and implemented kiosk-binding validation for secure real-time print-job synchronization.",
    techTags: ["Node.js", "Express.js", "FastAPI", "Raspberry Pi", "CUPS", "Linux", "Supabase", "Firebase", "Cashfree", "Vercel"],
    links: {
      github: null,
      githubProfile: "https://github.com/shuzaifa23",
      demo: null,
    },
    isFlagship: true,
  },
  {
    id: "cropnow-wsis-platform",
    number: "02",
    year: "4 MONTHS",
    category: "CROPNOW · FULL-STACK & AI",
    gradient: "from-[#4EA8FF] via-[#1AC8FA] to-[#00E5FF]",
    image: cropnowWsisImg,
    badge: "🌍 Geospatial & Gemini AI",
    title: "Water Sector Intelligence System (WSIS) & Assessment Platform",
    description:
      "Contributed to CropNow's Water Sector Intelligence System (WSIS) using Node.js, Express.js, TypeScript, PostgreSQL, and PostGIS for water intelligence and geospatial data workflows. Built AI-powered functionality with the Google Gemini API, enhanced the WSIS Assessment platform in React.js and Vite, and implemented responsive brochure and branding interfaces for CropNow, AkashBhumi, and AltTech.",
    techTags: ["Node.js", "Express.js", "TypeScript", "PostgreSQL", "PostGIS", "React.js", "Vite", "Google Gemini API"],
    links: {
      github: null,
      githubProfile: "https://github.com/shuzaifa23",
      demo: null,
    },
    isFlagship: true,
  },
  {
    id: "aetherscan-vulnerability-detection",
    number: "03",
    year: "2026",
    category: "AI SECURITY",
    gradient: "from-[#FF6B8B] via-[#FF9966] to-[#FFD15C]",
    image: aetherscanAiImg,
    badge: "🛡️ AI & Deep Learning Flagship",
    title: "AI-Based Code Vulnerability Detection System (AetherScan)",
    description:
      "Developed an AI-powered system to detect software vulnerabilities using static analysis, machine learning, and deep learning. Implemented TF-IDF, SGD Classifier, and LSTM models within an ensemble-based architecture to reduce false positives and improve detection accuracy, and built a security dashboard displaying risk scores, severity levels, and recommended fixes—validated using MSR and SARD datasets.",
    techTags: ["Python", "TF-IDF", "SGD Classifier", "LSTM", "Ensemble Learning", "Static Analysis"],
    links: {
      github: null,
      githubProfile: "https://github.com/shuzaifa23",
      demo: null,
    },
    isFlagship: false,
  },
  {
    id: "accident-detection-alert",
    number: "04",
    year: "2025",
    category: "COMPUTER VISION",
    gradient: "from-[#10B981] via-[#059669] to-[#0EA5E9]",
    image: accidentDetectionImg,
    badge: "🚗 Computer Vision & Web API",
    title: "AI-Based Accident Detection and Alert System",
    description:
      "Developed a real-time accident detection system using YOLO and OpenCV. Built a Flask web application for live and recorded video analysis and integrated the Telegram API to send instant alert notifications—designed to work without IoT devices or manual monitoring.",
    techTags: ["Python", "YOLO", "OpenCV", "Flask", "Telegram API", "Real-Time Detection"],
    links: {
      github: null,
      githubProfile: "https://github.com/shuzaifa23",
      demo: null,
    },
    isFlagship: false,
  },
  {
    id: "women-safety-sos",
    number: "05",
    year: "2026",
    category: "PYTHON SYSTEMS",
    gradient: "from-[#A855F7] via-[#EC4899] to-[#F97316]",
    image: womenSafetySosImg,
    badge: "🐍 Python Development",
    title: "Women Safety System (Python)",
    description:
      "Built a terminal-based SOS alert system using Python with automatic logging of time and location details, designed to work offline without internet connectivity or mobile applications.",
    techTags: ["Python", "SOS Systems", "Offline Applications", "Automated Logging", "Safety Technology"],
    links: {
      github: null,
      githubProfile: "https://github.com/shuzaifa23",
      demo: null,
    },
    isFlagship: false,
  },
];

// Certificates Data (Resume-only fallback integration)
export const certificates = {
  featured: [
    {
      name: "Microsoft Certified: Azure AI Fundamentals",
      issuer: "Microsoft",
      icon: "☁️",
      link: null, // Indicates no physical file exists (listed on resume fallback)
      verifyLink: null,
      desc: "Microsoft Certified in Azure AI Fundamentals with strong interest in AI and cloud technologies, validating foundational machine learning, computer vision, NLP, and Azure AI workloads."
    },
    {
      name: "Code to Cloud: DevOps and Deployment Bootcamp",
      issuer: "MeVi Technologies",
      icon: "🚢",
      link: null,
      verifyLink: null,
      desc: "Comprehensive technical bootcamp covering concepts of DevOps pipelines, continuous integration, containerization, and modern application deployment workflows."
    },
    {
      name: "Build Your Portfolio Website with AngularJS",
      issuer: "Coursera Project Network",
      icon: "⚛️",
      link: null,
      verifyLink: null,
      desc: "Guided project credential validating hands-on application of AngularJS directives, controller configurations, and interactive developer portfolio structure."
    },
  ]
};

// Education Data
export const educationList = [
  {
    institution: "Reva University, Bangalore",
    degree: "Master of Computer Applications (MCA)",
    duration: "2024 – 2026",
    location: "Bengaluru, Karnataka",
    gpa: "MCA Graduate"
  },
  {
    institution: "Vidya Mandir College",
    degree: "Bachelor of Computer Applications (BCA)",
    duration: "2021 – 2024",
    location: "Hosur, Tamil Nadu",
    gpa: "Degree Completed"
  }
];

// Experience Data
export const experienceList = [
  {
    organization: "MIMO",
    role: "Software Engineering Intern",
    duration: "8 Months",
    location: "Bengaluru, Karnataka",
    responsibilities: [
      "Developed and enhanced frontend interfaces for the MIMO web application and smart printing kiosk screens.",
      "Built backend services and RESTful APIs using Node.js, Express.js, and Python (FastAPI) to support printing operations and application workflows.",
      "Developed and maintained Raspberry Pi-based kiosk backend services, including Linux system configuration, service management, and hardware integration.",
      "Integrated CUPS (Common UNIX Printing System) with backend services to manage printer configurations, execute print jobs, and track printing status.",
      "Implemented communication between Raspberry Pi kiosks and cloud backend services for real-time print-job management and status synchronization.",
      "Integrated Cashfree payment gateway, Supabase, Firebase, and Vercel for payment processing, database operations, storage, and deployment.",
      "Implemented kiosk-binding validation to prevent print codes and jobs from being accessed by unauthorized kiosks.",
      "Debugged, tested, and optimized frontend, backend, and device-level workflows to improve system reliability."
    ],
    tech: ["Node.js", "Express.js", "Python", "FastAPI", "RESTful APIs", "Raspberry Pi", "CUPS", "Linux", "Supabase", "Firebase", "Cashfree", "Vercel"]
  },
  {
    organization: "CropNow",
    role: "Software Engineering Intern",
    duration: "4 Months",
    location: "Bengaluru, Karnataka",
    responsibilities: [
      "Contributed to the development of a Water Sector Intelligence System (WSIS) using Node.js, Express.js, TypeScript, PostgreSQL, and PostGIS.",
      "Developed and maintained backend APIs and application workflows for water intelligence and geospatial data management.",
      "Worked on AI-powered application functionality using Google Gemini API.",
      "Developed and enhanced frontend components for the WSIS Assessment platform using React.js and Vite.",
      "Implemented responsive brochure interfaces and branding components for CropNow, AkashBhumi, and AltTech.",
      "Worked on database integration, application testing, debugging, and deployment verification to improve application functionality and reliability."
    ],
    tech: ["Node.js", "Express.js", "TypeScript", "PostgreSQL", "PostGIS", "React.js", "Vite", "Google Gemini API"]
  }
];

export const footerContent = {
  taglines: [
    "Software Engineer · Full-Stack & Backend",
    "Node.js, Express.js, Python & FastAPI",
    "AI-Powered Apps & Hardware Integration",
  ],
  credential: "MCA Graduate · Reva University",
  copyright: `Software Designed & Developed by Huzaifa © ${new Date().getFullYear()} Built with React .`,
};

// EmailJS Configuration
export const emailjsConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID || "YOUR_EMAILJS_SERVICE_ID",
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID || "YOUR_EMAILJS_TEMPLATE_ID",
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY || "YOUR_EMAILJS_PUBLIC_KEY",
};
