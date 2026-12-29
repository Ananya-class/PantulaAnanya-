// ============================================================
//  EDIT YOUR PORTFOLIO HERE. You rarely need any other file.
//  Keep the quotes and commas. Save, then refresh the browser.
// ============================================================
const CONTENT = {
  name: "Pantula Ananya",
  greeting: "Hi, I'm Pantula Ananya! 👋",
  headline: "Final-year B.Tech IT · AI & Full-Stack Developer · Campus Leader",
  intro: "I build AI and full-stack web apps, with patience, enthusiasm and an eye for precision.",
  traits: ["🎤 Passionate Singer", "🗓️ Organiser & Scheduler", "🧠 AI & Deep Learning Researcher", "🤝 Empathetic Leader"],

  // Cartoon avatar. To use your real Bitmoji, save it in this folder
  // and write its file name here, e.g. "bitmoji.png".
  avatarImage: "",
  // What the avatar says, one line per tap.
  avatarLines: [
    "Tap me again!",
    "I'm a National Winner at NISM-SEBI NFLQ 2026.",
    "Ask me about InfoBridge AI.",
    "I head our Student Activity Council.",
    "Scroll down to see my work.",
    "I love singing and hosting too! 🎤"
  ],

  photos: [
    { label: "At work",  src: "photo-work.jpg",   alt: "Ananya in a black blazer" },
    { label: "Off duty", src: "photo-casual.jpg", alt: "Ananya taking a selfie at a cafe" }
  ],

  email: "ananyaanu151@gmail.com",
  phone: "+91 8499811978",            // set to "" to hide your number
  linkedin: "https://www.linkedin.com/in/pantula-ananya-910112221/",
  github: "https://github.com/Ananya-class",
  resume: "https://drive.google.com/file/d/1MH6iHaqg6OsqCy3uxF9UT9BQB6i48jRg/view?usp=sharing",                         // set to "" to hide the button

  // To add a project, copy one { ... } block. Paste repo or demo links
  // into "code" and "live"; an empty "" hides that link.
  // "colors" sets each first page: [background, highlight]. For a first-page
  // picture, save a screenshot here and add: shot: "file-name.jpg"
  projects: [
    { title: "SkillSwap",
      about: "A peer-to-peer skill exchange for university students: verified profiles, mentor topics and learning goals, peer matching and real-time chat.",
      tech: ["TypeScript", "Web technologies"], code: "https://github.com/Ananya-class/Skillswap",
      live: "https://skillswap-y7i7.netlify.app/",
      shot: "shot-skillswap.jpg" },
    { title: "SALT2SOURCE",
      about: "A responsive web app to discover, explore and track clean-water resources and sustainable desalination methods.",
      tech: ["TypeScript", "Responsive web"],
      code: "https://github.com/Ananya-class/SALT2SOURCE.CSP",
      live: "",
      shot: "shot-salt2source.jpg" },
    { title: "Neon Snake",
      about: "A neon-styled browser snake game with score keeping and a built-in music player, created with Google AI Studio.",
      tech: ["TypeScript", "React", "Google AI Studio"],
      code: "https://github.com/Ananya-class/GEN-AI-GAME",
      live: "https://gen-ai-game.netlify.app/",
      shot: "shot-game.jpg" },
    { title: "InfoBridge AI",
      about: "A retrieval-augmented (RAG) platform that brings PDFs, text and CSV files, images and GitHub repositories into session-isolated workspaces, to prevent hallucinations and scattered data.",
      tech: ["Python", "FastAPI", "LangGraph", "Qdrant", "HTML"],
      code: "https://github.com/Ananya-class/Infobridge-AI",
      live: "https://infobridge-ai.netlify.app/",
      shot: "shot-infobridge.jpg" },
    { title: "Lung Cancer Detection",
      about: "Separate models for lung CT scans, ECG images and patient surveys, using ResNet50 features and Functional Link ANNs (FLANN). Test accuracy: about 98% on surveys, 77% on ECGs and 75% on CT scans.",
      tech: ["Python", "TensorFlow", "ResNet50", "FLANN", "Jupyter"],
      code: "https://github.com/Ananya-class/Lung-cancer-Prediction", live: "",
      demo: "lung", colors: ["#fff0f2", "#a81c45"] }
  ],
  
  designs: [
    {
      title: "Office Life Doodle Sheet",
      tool: "Adobe Express / Illustration",
      tag: "Editorial & Stickers",
      src: "image1.jpg.jpeg",
      alt: "Warm peach doodle sheet showing office expressions, ideas, gifts, and celebrations"
    },
    {
      title: "HOT DEALS Sale Collage",
      tool: "Adobe Express",
      tag: "Campaign & Fashion",
      src: "image2.jpg.jpeg",
      alt: "Fashion sale poster collage with red badge, editorial portraits, and dress sketches"
    },
    {
      title: "WINE Editorial Graphic",
      tool: "Adobe Express",
      tag: "Typography & Poster",
      src: "image3.jpg.jpeg",
      alt: "Monochrome poster combining serif WINE typography, wine glass, and high heels"
    },
    {
      title: "Polaroid & Doodle Scrapbook",
      tool: "Adobe Express",
      tag: "Social Collage",
      src: "image4.jpg.jpeg",
      alt: "Soft blue scrapbook collage with tilted Polaroid frames and hand-drawn hearts and birds"
    }
  ],

  experience: [
    { when: "2026 to now", role: "Community Growth Intern", org: "Student Tribe",
      about: "Leading campus outreach for Student Tribe: introducing students to the community, encouraging them to take part and helping it grow on campus." },
    { when: "2025 to 2026", role: "Generative AI Labs & Workflow Intern", org: "Google Skills / L4G",
      about: "Built prompt-based AI workflows through hands-on generative AI labs, writing and refining prompts so that tasks could be carried out in clear, repeatable steps." },
    { when: "2023 to 2024", role: "AIML Intern", org: "AICTE",
      about: "Trained machine learning and neural network models using Python and TensorFlow, gaining practical experience in preparing data, training models and checking their results." }
  ],

  achievements: [
    { title: "National Winner", detail: "NISM-SEBI NFLQ 2026, college round" },
    { title: "1st Prize, Tech Talk", detail: "For an IoT-BCI project" },
    { title: "National Round, CII Conference", detail: "Participated with the BioVault project" }
  ],

  leadership: [
    { badge: "🏛️", role: "President", org: "Student Activity Council (SAC)",
      about: "Leading the entire institute's student body at Vignan's Institute of Engineering for Women. Previously Secretary and Joint Secretary over 3 years." },
    { badge: "🚀", role: "Executive Chair & Student Chapter Chair", org: "Young Indians (Yi) Yuva, Visakhapatnam · Executive Council Member, CII",
      about: "Spearheaded a campus ideathon with 400+ registrations." },
    { badge: "💻", role: "Volunteer", org: "Google Developer Group (GDG) Vizag",
      about: "Active community volunteer supporting DevFest Vizag 2026 outreach, sponsor and partner coordination (speaking with multiple companies) and developer events. Also took part in the 5-day Prompt to Product Workshop at Ratan Tata Innovation Hub." },
    { badge: "📣", role: "Campus Ambassador", org: "Student Tribe",
      about: "Also a part-time Community Growth Intern." },
    { badge: "🛡️", role: "Child Safety Ambassador", org: "", about: "" }
  ],

  events: [
    { badge: "🎪", name: "TechRitz 2K26", about: "Managed 36+ student auction stalls, Garba Night and 25+ technical and cultural competitions, plus sponsor outreach and event design." },
    { badge: "📅", name: "Campus and institutional events", about: "Yuvtarang 2K26, Engineers' Day, Anti-Ragging Week, Climate Satyagraha Workshop, International Yoga Day and institutional felicitation ceremonies." },
    { badge: "🎶", name: "Culturals and singing", about: "Performed and hosted across college fests and Garba nights." }
  ],

  education: [
    { when: "2023 to 2027", course: "B.Tech, Information Technology", place: "Vignan's Institute of Engineering for Women", score: "CGPA 8.67" },
    { when: "2021 to 2023", course: "Intermediate", place: "Narayana Junior College", score: "94%" }
  ],

  skills: {
    "Languages": "Java, C, Python, SQL, TypeScript, HTML, CSS",
    "Frameworks and libraries": "React, React Native, Node.js, Tailwind CSS, FastAPI, Spring, Keras, TensorFlow, Pandas, NumPy",
    "Databases": "MySQL, MongoDB, Qdrant (vector database)",
    "AI and LLMs": "Agentic AI, RAG, LangChain, LangGraph, Ollama",
    "AI tools": "Gemini, Claude, Copilot, Adobe Firefly",
    "Design tools": "Adobe Photoshop, Canva, Stitch",
    "Cloud and developer tools": "Google Cloud, Firebase, Astra, Git",
    "Core and delivery": "OOP, Data Structures and Algorithms, Agile Scrum, REST APIs, CI/CD"
  },

  certifications: [
    "Programming in Java, IIT Kharagpur (NPTEL)",
    "SQL, Infosys Springboard",
    "Prompt Engineering, Google Skills",
    "Generative AI, GeeksforGeeks"
  ]
};
