/**
 * ALL EDITABLE CONTENT LIVES HERE.
 * - Text beginning with "[Placeholder" is shown dimmed/italic so you can spot what is still unedited.
 * - Files: put them in public/assets/ and type just the file name (e.g. "resume.pdf").
 *   Full URLs (https://…, mailto:…) also work. Leave "" to show a clearly marked "not set" item.
 */
export type Link = { label: string; target: string };
export type Project = {
  slug: string;
  slot?: boolean; // true = empty placeholder slot
  title: string;
  category: string;
  status: string;
  summary: string;
  stack: string[];
  thumbnail: string; // file name in public/assets, or "" for generated placeholder
  links: Link[];
  note?: string;
  sections: { heading: string; body: string }[];
  contributions: string[];
  results: string[];
  gallery: string[]; // file names in public/assets; empty slots show placeholders
};

export const site = {
  handle: "Kenzeirekt",
  status: { show: true, text: "Currently building and learning." },
  hero: {
    eyebrow: "Technical portfolio",
    headline: "Building systems, exploring intelligence, and turning ideas into working software.",
    sub: "Computer Science student focused on AI/ML, software engineering, and data systems. I enjoy taking ideas from experimentation to implementation.",
  },
  links: {
    github: "https://github.com/Kenzeirekt",
    linkedin: "", // [CONFIG] LinkedIn URL
    email: "", // [CONFIG] e.g. "mailto:you@example.com"
    creative: "", // [CONFIG] separate art portfolio URL
    instagram: "", // [CONFIG] only if it links to your art portfolio
    resume: "", // [CONFIG] e.g. "resume.pdf" placed in public/assets
  },
  about: {
    paragraphs: [
      "Growing up with computers, I have always had a fascination for technical things. Primarily, I learnt all I could about the windows OS by the time i was 8 years old, like watching youtube, working around in internet explorer, accessing settings, and tweaking stuff most kids at my age didnt know to do.",
      "Further on, my interests grew for coding, understanding, learning, and now -- in creating scalable systems that can be put to use for multiple cases. Blending my own experience and faced problems in lifestyle and tech, and also listening to other peoples' problems, i come up with ideas to solve and mitigate those issues, while also delivering ample functionality and quality of life.",
      "My fascination for tech is further amplified by my love for art, which helps me to understand and sketch out the problems I face, and draw ideas from more fields of work.",
    ],
    facts: [
      { label: "Degree", value: "B.Tech. Computer Science and Engineering" },
      { label: "Specialisation", value: "Artificial Intelligence & Machine Learning" },
      { label: "Minor", value: "Computer Vision" },
      { label: "Institute", value: "Sikkim Manipal Institute of Technology" },
      { label: "Expected graduation", value: "May 2028" },
    ],
    photo: "about-photo.jpeg", // optional file name; "" shows a placeholder
  },
  // level: "Learning" | "Working" | "Familiar" — adjust honestly.
  skills: [
    { group: "Programming", items: [["Python", "Working"], ["SQL", "Working"], ["C", "Familiar"], ["C++", "Familiar"]] },
    { group: "Machine Learning / Computer Vision", items: [["PyTorch", "Working"], ["Vision Transformers", "Working"], ["Attention U-Net", "Familiar"], ["Image processing", "Familiar"], ["Computer vision", "Familiar"]] },
    { group: "Software Development", items: [["React", "Working"], ["TypeScript", "Working"], ["Tauri", "Learning"], ["Rust", "Learning"], ["Vite", "Working"]] },
    { group: "Databases", items: [["SQLite", "Working"], ["MySQL", "Working"], ["PostgreSQL", "Learning"]] },
    { group: "Tools", items: [["Git", "Working"], ["GitHub", "Working"], ["Docker", "Learning"], ["Linux / CLI", "Working"], ["VS Code", "Working"]] },
  ] as { group: string; items: [string, string][] }[],
  projects: [
    {
      slug: "asterix-studio",
      title: "Asterix Studio — Desktop Digital Art Workstation",
      category: "Independent Software Development / Desktop Application",
      status: "Working prototype / Ongoing",
      summary:
        "An independently developed desktop digital art workstation inspired by Krita and Clip Studio Paint, built for comics and manga workflows. AI-assisted colourisation is planned, not yet implemented.",
      stack: ["React", "TypeScript", "Tauri", "Rust", "Konva", "Zustand", "Vite"],
      thumbnail: "asterix-studio-thumbnail.jpg",
      links: [{ label: "GitHub repository", target: "https://github.com/Kenzeirekt/Asterix-studio-prototype-0" }],
      note: "The public repository is an older snapshot and may not reflect the newest working build.",
      sections: [
        { heading: "Problem", body: "Manual coloring of old comic pages and manga take time and labour, and require alot of dedication." },
        { heading: "Approach", body: "I decided to make a workstation similar to photoshop or clip studio paint, but with additional AI tools to assist specifically in manga coloring, to make the process much faster and less time consuming." },
        { heading: "Technical implementation", body: "Implemented using Konva, TypeScript, and currently in prototype phase." },
        { heading: "Planned direction", body: "Longer-term plan: integrate AI-assisted comic and manga colourisation, potentially supporting multiple models and configurable parameters. No AI models are implemented yet." },
      ],
      contributions: [
        "Independently designed and developed the application",
        "Current features: interactive drawing canvas, brush tools, colouring, layer management, colour controls, desktop build",
      ],
      results: ["[Placeholder] Add measurable outcomes only if you have them (e.g. what works, performance, user feedback)."],
      gallery: ["", "", ""],
    },
    {
      slug: "brain-mri",
      title: "AI-Based Brain Tumour Classification and Segmentation",
      category: "Academic Machine Learning / Computer Vision Project",
      status: "Academic team project",
      summary:
        "A brain MRI analysis prototype combining a four-class tumour classification pipeline (Vision Transformer) with a separate segmentation pipeline (Attention U-Net). A decision-support research prototype, not a clinically validated diagnostic product.",
      stack: ["Python", "PyTorch", "FastAPI", "React"],
      thumbnail: "mri-project-thumbnail.png",
      links: [{ label: "Repository / report", target: "" }],
      sections: [
        { heading: "Problem", body: "A scalable system with a user interface and customizability and AI assisted segmentation and classification of live MRI scans to help in medical imaging work" },
        { heading: "Classification pipeline", body: "Vision Transformer (ViT) on the Kaggle Brain MRI dataset: 7,023 images across four classes — glioma, meningioma, pituitary tumour, and no tumour." },
        { heading: "Segmentation pipeline", body: "Attention U-Net on BraTS 2020: 369 patient volumes." },
        { heading: "System implementation", body: "Image preprocessing, brain-region cropping and CLAHE; model training and evaluation; saved weights with a reusable inference service; FastAPI backend and React dashboard." },
      ],
      contributions: [
        "My individual contribution: located and adapted an existing open-source Vision Transformer implementation, fine-tuned it and trained the model for MRI classification",
        "Introduced the BraTS dataset to support segmentation after limitations were found with the initial approach",
        "Contributed to experimentation, implementation, debugging and integration",
        "Not claimed: the ViT architecture itself, or personal implementation of the Attention U-Net",
      ],
      results: [
        "Team result — classification test accuracy: 87.3% (best reported: 88.0%)",
        "Team result — segmentation Dice 0.924, IoU 0.860",
        "These are team project results, not solely individual results.",
      ],
      gallery: ["", ""],
    },
    {
      slug: "valorant-warehouse",
      title: "VALORANT Esports Data Warehouse",
      category: "Data Engineering Project",
      status: "Planned / In development",
      summary:
        "A planned data engineering project using esports match and player statistics to practise ingestion, cleaning, validation, relational modelling, ETL and SQL analytics. Not yet complete.",
      stack: ["Python", "PostgreSQL", "SQL", "Docker", "Git", "pytest"],
      thumbnail: "valorant-data-thumbnail.jpg",
      links: [{ label: "GitHub repository", target: "" }],
      sections: [
        { heading: "Concept", body: "Demonstrate data ingestion, data cleaning, data validation, relational database design, ETL pipelines, SQL analytics, data modelling, testing and reproducible execution." },
        { heading: "Data sources", body: "[Placeholder] Add the real data source(s) once chosen." },
        { heading: "Schema / architecture", body: "[Placeholder] Add your schema or pipeline diagram once designed." },
        { heading: "Progress log", body: "[Placeholder] Update this as development progresses." },
      ],
      contributions: ["[Placeholder] Describe what you have built so far."],
      results: ["[Placeholder] No results yet — add only real outcomes."],
      gallery: ["", ""],
    },
    // ---- EMPTY SLOTS: fill these in when your next two projects are ready (set slot: false) ----
    {
      slug: "stockwise-framework", slot: true,
      title: "Stockwise Framework - for Digante Resorts Mandarmoni", category: "Database and Data Engineering", status: "Completed",
      summary: "A scalable opensource framework for an Inventory Management system built for Digante Resorts Mandarmoni, for efficient logging, intake, and reconcilation of inventory stock and items.",
      stack: ["JavaScript", "CSS", "PostgreSQL"], thumbnail: "stockwise-thumbnail.jpg", links: [{ label: "[Placeholder] Link label", target: "" }],
      sections: [
        { heading: "Problem", body: "Managing inventory stock in a Resort, mainly due to grocery or supplies intake being erratic and not everything is verifiable by the managers thus leaving inconsistencies in the handwritten logs." },
        { heading: "Approach", body: "Started with a simple Intake (submit all info) -> Reconcilation (verify and reconcile with invoice) pipeline, which i further improved and added features upon according to the requirement of the owner." },
        { heading: "Technical implementation", body: "Started with basic JSON storage for testing, then deployed in Supabase and using PostgreSQL for scalable key pair database, and Vercel for the frontend. Built as a mono repository containing the webapp + capacitor for the mobile apk for release." },
      ],
      contributions: ["Independently designed and developed"], results: ["Currently working app named Stockwise"], gallery: ["", ""],
    },
    {
      slug: "check-in-page", slot: true,
      title: "Digante Resorts Check-in page", category: "Data engineering and logging", status: "Completed",
      summary: "A lightweight check-in page for Digante Resorts Mandarmoni, that logs user details with identity and address proof, and can be viewed and exported as a spreadsheet for modification by admins.",
      stack: ["TypeScript", "CSS", "PostgreSQL"], thumbnail: "check-in-thumbnail.jpg", links: [{ label: "[Placeholder] Link label", target: "" }],
      sections: [
        { heading: "Problem", body: "Alot of check-ins and check-outs or confirmed bookings were not being logged and were unverifiable by the managers." },
        { heading: "Approach", body: "Created a simple check-in booking page based on room number and accomodation, with entry boxes according to the manager's requirements - then further improved functionality and logging data, viewing, and data exporting and storage, access, and security." },
        { heading: "Technical implementation", body: "Implemented using Typescript and CSS for frontend, ui, and backend, and PostgreSQL for database through Supabase." },
      ],
      contributions: ["Independently designed and developed"], results: ["Working webapp page"], gallery: ["", ""],
    },
  ] as Project[],
  research: {
    intro: "[Placeholder] One or two sentences on your academic and research interests.",
    items: [
      { title: "AI-Based Brain Tumour Classification and Segmentation", tag: "Academic team project", text: "[Placeholder] One-line summary of the academic work.", project: "brain-mri" },
      { title: "AI-assisted colourisation of black-and-white cartoons", tag: "Planned research", text: "[Placeholder] Optional: describe the idea. No publication or formal research appointment is claimed.", project: "" },
    ],
  },
  experience: [
    { type: "Independent", title: "Asterix Studio development", text: "[Placeholder] What you learned and built while developing it independently." },
    { type: "Academic", title: "Mentorship and research collaboration", text: "[Placeholder] Describe the discussions or collaboration with your academic mentor." },
    { type: "Team", title: "Brain MRI team project", text: "[Placeholder] Your role and contributions within the team." },
    { type: "Planned", title: "Colourisation research / data engineering project", text: "[Placeholder] What you intend to explore next." },
  ],
  exploring: ["Data engineering", "Database architecture", "ETL pipelines", "Distributed data systems", "Machine learning engineering", "Software architecture"],
  contact: {
    intro: "[Placeholder] A short, friendly note about what you'd like people to reach out about.",
  },
};
