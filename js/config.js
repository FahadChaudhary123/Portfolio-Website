/* =============================================================
   CONFIG  —  This is the ONLY file you need to edit.
   Change the values below and the whole site updates.
   ============================================================= */

const CONFIG = {
  /* ---------- Identity ---------- */
  name:      "Muhammad Fahad Taj",
  initials:  "MFT",
  role:      "Associate Software Engineer",
  location:  "Lahore, Pakistan",
  available: true,

  roles: [
    "Associate Software Engineer",
    "MERN Stack Developer",
    "Next.js Developer",
    "AI Agent Builder",
    "Full-Stack Engineer"
  ],

  tagline: "MERN Stack and Next.js developer building scalable, secure full-stack " +
           "applications — from role-based auth and REST APIs to responsive, " +
           "pixel-perfect interfaces — and now agentic AI with Python and Gemini.",

  /* ---------- GitHub ---------- */
  github: "FahadChaudhary123",

  featured: ["carewell-clinic", "gemini-agent-lab", "AI_Voice_agent", "Learning-Management-System", "Furniro"],
  hidden:   ["FahadChaudhary123"],
  showForks: false,
  maxProjects: 12,

  // Which GitHub stat tiles to show in the About section.
  // Flip any of these to true/false — hidden tiles are removed entirely.
  showStats: {
    repos:     true,
    stars:     false,
    followers: false,
    languages: true
  },

  /* ---------- Contact ---------- */
  email:  "webbyfahad@gmail.com",
  phone:  "0323-9596000",
  resume: "assets/resume.pdf",
  photo:  "assets/profile.jpg",   // shown in About; GitHub avatar is only a fallback

  socials: {
    github:   "https://github.com/FahadChaudhary123",
    linkedin: "https://linkedin.com/in/muhammad-fahad-taj-57941627b",
    twitter:  "",
    leetcode: ""
  },

  /* ---------- Contact form delivery ----------
     Two options. Pick either one; the form detects which you used.

     A) Web3Forms - fastest, ~60 seconds
        1. Open https://web3forms.com, enter webbyfahad@gmail.com
        2. They email you an access key (a UUID). Paste it below.
        3. Leave formEndpoint as the api.web3forms.com URL.
        Free tier: 250 messages/month. The key is visible in page source
        by design - that is how it works without a server.

     B) Google Apps Script - free, no third party, no visible key
        1. Follow the steps in google-apps-script/Code.gs
        2. Paste the deployment /exec URL into formEndpoint below
        3. Leave formAccessKey empty
        Messages arrive from your own Google account, and can also be
        logged to a Google Sheet. Gmail limit: 100 emails/day.

     Leave both empty and the form falls back to opening the visitor's
     own mail client, which many desktop browsers cannot do. */
  formAccessKey: "",
  formEndpoint:  "https://api.web3forms.com/submit",

  /* ---------- About ---------- */
  bio: [
    "I'm an Associate Software Engineer at Ayshx, working across the MERN stack " +
    "on real estate web applications — most recently designing and shipping a " +
    "Provident Fund module for financial tracking, end to end.",
    "Before that I built a Learning Management System and a full-stack e-commerce " +
    "app during internships at IIFA TECH, and sharpened my front-end eye converting " +
    "designs into pixel-perfect UI at Integriti. I care about clean code, secure " +
    "APIs and interfaces that feel fast.",
    "Lately I've been building AI agents from scratch in Python on the Gemini API: a " +
    "multi-agent research team with RAG, human approval and evals, a bilingual " +
    "English/Urdu voice assistant, and an AI receptionist that books real clinic " +
    "appointments over the website and WhatsApp. All three are live on Vercel."
  ],

  facts: [
    { label: "Role",      value: "Associate Software Engineer" },
    { label: "Company",   value: "Ayshx" },
    { label: "Location",  value: "Lahore, Pakistan" },
    { label: "Education", value: "BS Software Engineering, UMT" }
  ],

  /* ---------- Skills ---------- */
  skills: {
    "Frontend": ["React.js", "Next.js", "React Native", "Redux", "JavaScript (ES6+)", "HTML5", "CSS3", "Tailwind CSS"],
    "Backend":  ["Node.js", "Express.js", "NestJS", "REST APIs", "JWT Auth", "BullMQ", "Redis"],
    "Database": ["MongoDB", "MongoDB Atlas", "PostgreSQL"],
    "AI / Agents": ["Agentic AI", "AI Automation", "n8n", "WhatsApp Cloud API", "Python", "Gemini API", "OpenAI", "Tool Calling", "Multi-Agent Systems", "RAG", "Speech-to-Text / TTS", "Evals"],
    "Tools":    ["Git", "GitHub", "Bitbucket", "Docker", "Postman", "Figma", "Vercel", "VS Code"],
    "Practice": ["Agile", "Debugging", "API Integration", "Problem-Solving", "Manual Testing"]
  },

  /* ---------- Experience timeline ---------- */
  experience: [
    {
      role:    "Associate Software Engineer",
      company: "Ayshx — Full-Time",
      period:  "March 2026 — Present",
      points: [
        "Work as a MERN Stack Developer on real estate web applications.",
        "Designed and implemented a Provident Fund feature for financial tracking.",
        "Developed full-stack modules using MongoDB, Express.js, React.js and Node.js.",
        "Performed manual testing to ensure system reliability and bug-free deployment.",
        "Working on agentic AI: building AI agents in Python with LLM APIs, tool calling and the core agent loop.",
        "Exploring AI agents that act as coding assistants and code reviewers, and AI automation to speed up development work."
      ],
      stack: ["MongoDB", "Express.js", "React.js", "Node.js", "Agentic AI", "AI Automation"]
    },
    {
      role:    "Software Engineer Intern",
      company: "Integriti — Lahore, Pakistan",
      period:  "January 2026 — February 2026",
      points: [
        "Gained hands-on experience in CMS and WordPress customization.",
        "Implemented responsive carousels and sliders using modern HTML, CSS and JavaScript best practices.",
        "Converted web flow designs into pixel-perfect UI with accurate spacing, typography and layout consistency.",
        "Learned and applied Shopify Liquid templating — sections, blocks and dynamic data rendering."
      ],
      stack: ["WordPress", "Shopify Liquid", "HTML5", "CSS3", "JavaScript"]
    },
    {
      role:    "MERN | Next.js Intern",
      company: "IIFA TECH — Lahore, Pakistan",
      period:  "August 2025 — November 2025",
      points: [
        "Collaborated on a Learning Management System with user authentication, course management and video modules.",
        "Built secure Node.js and Express.js APIs with JWT authentication, improving data integrity and system security.",
        "Implemented React Hook Form for efficient backend data handling, reducing validation errors by 25%.",
        "Engineered a full-stack e-commerce and news application using REST APIs and MongoDB for real-time data synchronization."
      ],
      stack: ["Next.js", "React", "Node.js", "Express.js", "MongoDB", "JWT"]
    }
  ],

  /* ---------- Education ---------- */
  education: [
    {
      degree: "BS Software Engineering",
      school: "University of Management and Technology, Lahore",
      period: "2021 — 2025",
      note:   "GPA 3.1 / 4.0"
    }
  ],

  /* ---------- Selected work ----------
     Hand-picked projects. If `repo` matches one of your GitHub repositories
     the card automatically gains a live source link, star count and topics.
     `demo` adds a live-site button. `status` shows a small label instead. */
  projects: [
    {
      title: "CareWell Clinic — AI Receptionist (Website + WhatsApp)",
      description: "AI receptionist for a demo family clinic in Lahore. Patients chat on the website or WhatsApp in English, Urdu or Roman Urdu: it answers questions, checks real free slots and books, lists and cancels appointments in Google Calendar and Google Sheets, with no double bookings. It never gives medical advice and sends emergencies straight to 1122. One Gemini agent with function calling serves both channels, with model fallback and timeouts, a staff bookings page, and n8n workflows for Telegram, reminders and human handoff.",
      stack: ["Gemini API", "Function Calling", "WhatsApp Cloud API", "Google Calendar API", "Google Sheets API", "n8n", "Vercel"],
      repo: "carewell-clinic",
      demo: "https://clinic.fahadtaj.com"
    },
    {
      title: "Gemini Agent Lab — AI Agents from Scratch",
      description: "AI agents built from zero in Python, stage by stage: a tool-calling chat agent with memory, async parallel tools, plan-and-execute, a web and PDF research agent, RAG with conversation compaction, a multi-agent team checked by a critic, and a production agent with traces, rate limits, human approval and evals. Deployed on Vercel with login and Upstash Redis.",
      stack: ["Python", "Gemini API", "RAG", "Multi-Agent", "Upstash Redis", "Vercel"],
      repo: "gemini-agent-lab",
      demo: "https://agent.fahadtaj.com"
    },
    {
      title: "AI Voice Agent — English / Urdu",
      description: "Bilingual voice assistant: speech recognition, Gemini and gTTS, with text, push-to-talk and hands-free modes, a wake word, barge-in interruption with echo detection, optional offline Whisper and learning from corrections. Runs as a desktop app and in the browser.",
      stack: ["Python", "Gemini API", "Speech Recognition", "gTTS", "Whisper", "Flask"],
      repo: "AI_Voice_agent",
      demo: "https://voice.fahadtaj.com"
    },
    {
      title: "Brim Cola — 3D Product Website",
      description: "Concept product site for a fictional cola brand. A real-time 3D can built in three.js with condensation on the label, a full-screen colour wipe between four flavours, floating ice and fruit, and a scroll story where the can travels through the page into a four-can lineup. One HTML file, no build step.",
      stack: ["Three.js", "WebGL", "JavaScript", "CSS", "Responsive"],
      status: "Concept design",
      repo: "", demo: "/brim"
    },
    {
      title: "Kore Glide — Cinematic 3D Product Reveal",
      description: "Scroll-driven 3D product page for a concept running shoe. The camera flies around a real-time sneaker in a dark studio with a reflective floor, and changing colourway bursts the shoe into 30,000 glowing particles that reform in the new colour (surface sampling and a custom shader). Built with three.js, no build step.",
      stack: ["Three.js", "WebGL", "GLSL Shaders", "JavaScript", "Responsive"],
      status: "Concept design",
      repo: "kore-glide-3d", demo: "/kore"
    },
    {
      title: "Ivory & Oak — Dental Clinic Website",
      description: "Demo website for a modern dental practice, built to win clinic clients. Online booking in four taps that flips into an appointment card with an add-to-calendar file, an interactive tooth-shade guide that previews whitening on a real smile, treatment cards with clear prices, a same-day emergency call-out, opening hours that highlight today, and a sticky call/book bar on phones.",
      stack: ["HTML", "CSS", "JavaScript", "Accessibility", "Responsive"],
      status: "Client demo",
      repo: "", demo: "/dental"
    },
    {
      title: "ZERO/KNOT — Streetwear Hoodie Drop",
      description: "Concept streetwear drop site, inspired by real shop fittings. Eight heavyweight hoodies hang on a chrome rail against a pegboard wall: drag the rail and every hanger swings, hover for a price tag, and tap one to take it down into a big swinging hang-tag with sizes, stock and an add-to-fitting-room counter. Opens with a zipper intro. Real product photos, cut out with AI background removal, five colourways re-dyed in code. Fully responsive.",
      stack: ["JavaScript", "CSS", "Spring Physics", "AI Image Processing", "Responsive"],
      status: "Concept design",
      repo: "", demo: "/zeroknot"
    },
    {
      title: "Quellume Nº 7 — 3D Fragrance Website",
      description: "Concept perfume site built on raw WebGL2 with no libraries. The whole page is a real-time fluid simulation, so moving the cursor stirs coloured perfume vapour. A raymarched liquid-glass sculpture refracts the vapour behind it and melts from a single drop into the bottle as you scroll, then into citrus orbs, rose petals and amber crystals for the three notes. A Spray button sends a plume of scent across the screen.",
      stack: ["WebGL2", "GLSL Raymarching", "Fluid Simulation", "JavaScript", "Responsive"],
      status: "Concept design",
      repo: "", demo: "/quellume"
    },
    {
      title: "Amaanat — School Management SaaS",
      description: "Full-stack SaaS platform connecting schools and parents, with role-based authentication, student management and real-time communication between parents and school staff.",
      stack: ["Next.js", "MongoDB", "Express.js", "React.js", "Node.js"],
      status: "In progress",
      repo: "", demo: "https://amaanat.fahadtaj.com"
    },
    {
      title: "Learning Management System",
      description: "Full-stack LMS with user authentication, instructor dashboards, course management and video modules. Secure Express APIs with JWT, media handled through Cloudinary.",
      stack: ["MERN", "Redux", "Cloudinary", "JWT"],
      repo: "Learning-Management-System",
      demo: "https://learning-management-system-three-ashy.vercel.app"
    },
    {
      title: "Real Estate Platform",
      description: "Company project at Ayshx. Built the Provident Fund feature end-to-end for financial tracking and performed manual testing across the site to ensure reliability.",
      stack: ["MongoDB", "Express.js", "React.js", "Node.js"],
      status: "Company project",
      repo: "", demo: ""
    },
    {
      title: "AI Content Creation Platform",
      description: "Full-stack AI content generation tool with user authentication, dashboards and AI management modules built on the OpenAI API.",
      stack: ["Next.js", "OpenAI", "Tailwind CSS"],
      status: "Private repo",
      repo: "", demo: ""
    },
    {
      title: "Personality Trait Detection System",
      description: "Final Year Project. AI-powered app predicting user personality traits from text using NLP and the Big Five model, with real-time analysis.",
      stack: ["React", "Python", "Hugging Face", "NLP"],
      status: "Final Year Project",
      repo: "", demo: ""
    },
    {
      title: "Emotion Detection System",
      description: "CNN-based emotion recognition model wired into a React web interface for real-time analysis from live input.",
      stack: ["React", "Node.js", "CNN", "Python"],
      status: "Academic project",
      repo: "", demo: ""
    },
    {
      title: "Mini E-commerce Web App",
      description: "Complete e-commerce platform with JWT authentication, full CRUD on products and a dynamic shopping cart backed by REST APIs.",
      stack: ["MongoDB", "Express.js", "React.js", "Node.js", "JWT"],
      status: "Private repo",
      repo: "", demo: ""
    },
    {
      title: "Furniro — Furniture Storefront",
      description: "Responsive furniture e-commerce storefront with an Express API, a persistent guest cart, unit and Playwright end-to-end tests, performance budgets and automated SEO checks.",
      stack: ["React 19", "Vite", "Tailwind CSS", "Express", "Playwright"],
      repo: "Furniro", demo: ""
    },
    {
      title: "Positivus — Marketing Site",
      description: "Responsive marketing landing page built from a Figma design, focused on precise spacing, typography and layout consistency across breakpoints.",
      stack: ["HTML5", "CSS3", "Responsive"],
      repo: "Positivus",
      demo: "https://positivus.fahadtaj.com"
    },
    {
      title: "Authentication Module",
      description: "Reusable authentication flow covering registration, login and protected routes with JSON Web Tokens.",
      stack: ["JavaScript", "Node.js", "JWT"],
      repo: "Authentication", demo: ""
    },
    {
      title: "Traveler React App",
      description: "Responsive travel planner with an efficient component structure and smooth client-side navigation via React Router.",
      stack: ["React", "React Router"],
      status: "Practice project",
      repo: "", demo: ""
    }
  ]
};
