export const projectsData = [
  {
    name: "Medico | AI Healthcare Navigation",
    description:
      "Built a symptom-to-care workflow that asks follow-up questions, checks urgency, recommends a specialty, and helps users compare nearby hospitals by estimated cash cost, distance, and reputation.",
    impact: "Connected symptom routing and hospital discovery in one guided experience, with an evaluation harness for checking routing quality.",
    github_link: "https://github.com/SidharthaPulluri/Medico",
    demo: "https://carematch-india.vercel.app",
    tech: ["Python", "Naive Bayes", "Gemini", "Hugging Face", "Google Maps / Places"],
  },
  {
    name: "First Move | Hidden Invitations",
    description:
      "Created a web app that hides an invitation and reveal photo inside a downloadable PNG. Recipients upload the image and answer a personal question to unlock the message.",
    impact: "Turned a personal invitation into an interactive sharing experience with encrypted content, custom covers, and a responsive reveal screen.",
    github_link: "",
    demo: "https://first-move-ashen.vercel.app",
    tech: ["Python", "FastAPI", "JavaScript", "AES-GCM", "Vercel"],
  },
  {
    name: "TuneVault | Offline Android Music Player",
    description:
      "Built a native Android music player that finds songs on the device and in selected folders, then organizes albums, playlists, search, and playback in an offline listening experience.",
    impact: "Shipped an app and download website for listening to a personal music library without an account or streaming service.",
    github_link: "",
    demo: "https://tunevault-offline.vercel.app",
    tech: ["Kotlin", "Jetpack Compose", "Media3 / ExoPlayer", "MediaStore", "Material 3"],
  },
  {
    name: "Nestly | QR Container Organizer",
    description:
      "Created a container organization app with printable QR labels that open a focused view of each container and its contents.",
    impact: "Connected physical storage to a searchable digital inventory, making it easier to locate and manage stored items.",
    github_link: "",
    demo: "https://nestly-qr.vercel.app",
    tech: ["React", "TypeScript", "Vite", "Supabase", "QR Codes"],
  },
  {
    name: "Rule-Based Data Visualisation Tool",
    description:
      "Built an upload-first analytics workspace for structured files that explains datasets, recommends charts, surfaces insights, and exports dashboards using deterministic rules instead of AI or machine learning.",
    impact: "Turned raw CSV, TSV, Excel, and JSON uploads into guided analysis flows with clearer onboarding, safer chart defaults, and repeatable outputs for non-technical users.",
    github_link: "https://github.com/SidharthaPulluri/data-visualisation-tool",
    demo: "https://data-visualisation-tool.vercel.app",
    tech: ["Python", "Flask", "Pandas", "Matplotlib", "Rule-Based Analytics", "Vercel"],
  },
  {
    name: "Sidhartha Utilities | Everyday Web Tools",
    description:
      "Built a small hub of free browser tools: a gym interval timer, a Pomodoro timer, a random number generator and a to-do list, plus links to the Data Visualisation Tool and First Move.",
    impact: "Gave quick everyday tasks fast, responsive pages that work on phones and desktops, with no sign-up.",
    github_link: "https://github.com/SidharthaPulluri/My-Utilities",
    demo: "https://sidhartha-utilities.vercel.app",
    tech: ["HTML", "CSS", "JavaScript", "React", "Vercel"],
  },
  {
    name: "YouTube Shorts Story Generator",
    description:
      "Built an end-to-end story-to-video pipeline that turns raw text into short-form vertical videos with AI narration, timed captions, and optional YouTube upload preparation for repeatable content production.",
    impact: "Packaged a repeatable workflow for faster short-form content creation and publishing readiness.",
    github_link: "https://github.com/SidharthaPulluri/Yt-shorts-story-generator",
    demo: "",
    tech: ["Python", "Flask", "Edge TTS", "Automation", "YouTube API"],
  },
  {
    name: "Medicinal Leaf Recognition System",
    description:
      "Built a medicinal plant identification workflow around computer vision modeling, explainability, and therapeutic knowledge retrieval for practical species recognition in Indian medicinal plants.",
    impact: "Extended the work into a coauthored journal publication on BiFPNet-based medicinal leaf identification with explainable AI and therapeutic usage support.",
    github_link: "",
    demo: "",
    paper_link: "https://doi.org/10.1080/1206212X.2025.2608641",
    tech: ["PyTorch", "EfficientNet", "BiFPN", "Computer Vision", "Gradio"],
  },
  {
    name: "GPT-Powered Conversational AI Chatbot",
    description:
      "Designed a conversational AI backend centered on transformer-based generation, stateful user sessions, and scalable assistant-style APIs for multi-turn interaction experiences.",
    impact: "Structured for session-aware conversations and backend scalability rather than one-off prompt responses.",
    github_link: "",
    demo: "",
    tech: ["Transformers", "Flask", "Redis", "JWT", "NLP"],
  },
  {
    name: "Returnly | QR Lost and Found Platform",
    description:
      "Built and deployed a QR-powered lost-and-found platform that gives owners secure dashboards, persistent item tracking, and finder-friendly recovery flows for real-world item return scenarios.",
    impact: "Shipped a live recovery flow that supports real scans, owner actions, and finder submissions in production.",
    github_link: "https://github.com/SidharthaPulluri/Qr-Returnly-site",
    demo: "https://qr-returnly.vercel.app",
    tech: ["Python", "Flask", "Postgres", "QR Codes", "Vercel"],
  },
  {
    name: "Sidhartha Utilities | Everyday Web Tools",
    description:
      "Created a multi-utility web platform with a responsive task manager, REST-backed persistence, and clear create, update, and completion workflows.",
    impact: "Integrated full-stack task handling into a deployed multi-utility product instead of keeping it as an isolated demo.",
    github_link: "https://github.com/SidharthaPulluri/My-Utilities",
    demo: "https://sidhartha-utilities.vercel.app",
    tech: ["React", "Vite", "Node.js", "REST API", "Vercel"],
  },
  {
    name: "YouTube Shorts Remote Panel",
    description:
      "Published a browser-based remote panel for the YouTube Shorts workflow, providing a web entry point for the content production tools.",
    impact: "Made the remote panel accessible through a dedicated website.",
    github_link: "",
    demo: "https://yt-shorts-remote-panel.vercel.app",
    tech: ["Web Application", "Vercel"],
  },
  {
    name: "Reddit Stories to TTS Automation",
    description:
      "Automated the conversion of story-style content into narrated audio by combining text preparation, speech generation, and repeatable batch processing for hands-off media creation.",
    impact: "Reduced manual narration prep by turning content generation into a reusable automated pipeline.",
    github_link: "",
    demo: "",
    tech: ["Python", "Web Scraping", "gTTS", "Automation"],
  },
  {
    name: "Ayurvedic Herb Scraper",
    description:
      "Built a structured scraping workflow around the Planet Ayurveda herbs directory to turn medicinal herb pages into analysis-ready CSV datasets for search, labeling, and downstream ML exploration.",
    impact: "Created cleaner research data inputs for later analysis and ML experimentation.",
    github_link: "https://github.com/SidharthaPulluri/Ayurvedic-herb-scraper",
    demo: "",
    tech: ["Python", "Web Scraping", "Data Extraction"],
  },
];
