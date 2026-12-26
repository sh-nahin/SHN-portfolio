// ------------------------------------------------------------------
// All portfolio content lives in this one file. Edit text here and the
// whole site updates. Lines marked "EDIT" need your real details.
// ------------------------------------------------------------------

export const profile = {
  name: "Safayet Hossain Nahin",
  designation: "Full Stack Developer",
  subDesignation: "Applied ML / NLP researcher",
  intro:
    "I build responsive web apps with React, Node.js and Laravel, and I research applied machine learning. One paper is published in IEEE and three are under review.",
  email: "safayetnahin.cse@gmail.com",
  phone: "01521-559329",
  phoneHref: "+8801521559329",
  whatsapp: "8801521559329",
  github: "https://github.com/sh-nahin",
  linkedin: "https://www.linkedin.com/in/safayet-hossain-nahin/",
  facebook: "", // EDIT: paste your Facebook profile URL, or leave empty to hide
  twitter: "", // EDIT: paste your X/Twitter URL, or leave empty to hide
  resume: "/SAFAYET_HOSSAIN_NAHIN.pdf",
  // Formspree-free: messages are delivered by FormSubmit to this email.
  formEndpoint: "https://formsubmit.co/ajax/safayetnahin.cse@gmail.com",
};

export const about = {
  journey:
    "I studied Computer Science and Engineering at Daffodil International University. I started with programming fundamentals in C++ and Python, then moved into the web with JavaScript, React, Node.js and Laravel, and earned a Laravel certificate from the National Cyber Security Agency. Along the way, research pulled me towards machine learning and NLP, which led to my first IEEE paper.",
  work:
    "I like work where a clear idea becomes something people can use: a clean interface on top of a well-designed database, or a research model wrapped in a working app. I care about readable code and honest evaluation.",
  outside:
    "Away from the keyboard I volunteer with the Red Crescent Society, running workshops on first aid and disaster preparedness, and I helped lead coding workshops and hackathons at my university's Computer & Programming Club.",
  hobbies: ["Youth volunteering", "Teaching and workshops", "Reading research papers", "Trying new tools"], // EDIT: add your real hobbies (sports, painting, photography...)
  // EDIT: rewrite this in your own words so it sounds like you.
  personality:
    "Friends would call me calm, curious and team-first. I would rather ask one more question early than fix a wrong assumption late.",
};

export const skillGroups = [
  {
    key: "frontend",
    title: "Frontend",
    skills: [
      { name: "React", level: 90 },
      { name: "JavaScript (ES6+)", level: 90 },
      { name: "TypeScript", level: 80 },
      { name: "Tailwind CSS", level: 100 },
      { name: "HTML & CSS", level: 100 },
    ],
  },
  {
    key: "backend",
    title: "Backend and Database",
    skills: [
      { name: "Node.js", level: 72 },
      { name: "Laravel / PHP", level: 70 },
      { name: "REST API", level: 80 },
      { name: "MySQL", level: 82 },
      { name: "SQL & Database Design", level: 75 },
    ],
  },
  {
    key: "ai",
    title: "AI and Data",
    skills: [
      { name: "Python", level: 88 },
      { name: "Machine Learning", level: 80 },
      { name: "NLP (BERT, PyTorch)", level: 76 },
      { name: "Scikit-learn", level: 78 },
      { name: "Power BI", level: 65 },
    ],
  },
  {
    key: "tools",
    title: "Core and Tools",
    skills: [
      { name: "C++", level: 80 },
      { name: "Data Structures & Algorithms", level: 78 },
      { name: "Git & GitHub", level: 100 },
      { name: "Google Workspace", level: 100 },
      { name: "Documentation & Reporting", level: 100 },
    ],
  },
];
// EDIT: the percentages are my estimate from your CV. Adjust them to how you rate yourself.

export const stats = [
  { value: "1", label: "IEEE paper published" },
  { value: "3", label: "Papers under review" },
  { value: "5", label: "Projects built" },
  { value: "3.52", label: "CGPA out of 4.00" },
];

export const quote = "Turning curiosity into working software, and working software into honest research.";
export const interests = ["Full-stack web", "Applied ML and NLP", "Research", "Teaching and workshops", "Volunteering"];

export const education = [
  {
    title: "BSc in Computer Science and Engineering",
    place: "Daffodil International University",
    result: "CGPA 3.52 / 4.00",
    note: "",
  },
  {
    title: "Higher Secondary Certificate, Science",
    place: "Govt. Science College",
    result: "GPA 5.00 / 5.00",
    note: "",
  },
];

export const certificates = [
  {
    title: "Web Development with Laravel",
    place: "National Cyber Security Agency (NCSA)",
    result: "Certificate ID 7459",
  },
];

export const experience = [
  {
    role: "Strategy & Operations Associate",
    org: "GC ServiceX",
    period: "Jan 2026 – Present",
    points: [
      "Helped plan strategies and organize activities to reach business goals.",
      "Coordinated tasks and responsibilities so work moved smoothly.",
      "Took ownership of challenges and explored new ideas to get things done.",
    ],
  },
  {
    role: "Data Analyst",
    org: "StudyIn",
    period: "May 2026 – Jul 2026",
    points: [
      "Collected, structured and maintained datasets from multiple sources.",
      "Cleaned and formatted raw data for analysis and reporting.",
      "Ran validation checks to catch errors, duplicates and inconsistencies.",
      "Prepared organized reports and task-ready datasets.",
    ],
  },
  {
    role: "Executive Member",
    org: "Computer & Programming Club",
    period: "2023 – 2025",
    points: [
      "Led coding workshops and hackathons for club members.",
      "Built and shipped software projects together with the team.",
      "Grew communication, technical and project-management skills.",
    ],
  },
  {
    role: "Youth Volunteer",
    org: "Red Crescent Society",
    period: "2022 – Present",
    points: [
      "Took part in youth-led initiatives for education and humanitarian aid.",
      "Organized workshops on first aid, disaster preparedness and leadership.",
    ],
  },
];

export const projects = [
  {
    slug: "echogpt-chat",
    type: "Chat interface",
    category: ["web", "ai"],
    title: "EchoGPT Chat",
    tagline: "A multi-conversation AI chat interface with model comparison.",
    image: "/projects/echogpt-chat.svg",
    stack: ["React", "TypeScript", "MySQL", "Local Storage"],
    description:
      "EchoGPT Chat is a responsive chat interface built in React and TypeScript. It keeps a history of many conversations that you can search, rename, delete and export as Markdown. Chats and preferences stay in the browser. A searchable model picker lets you compare the answers of two models side by side, and a reusable prompt library with prompt starters speeds up repeat tasks.",
    live: "", // EDIT: paste the live URL
    github: "", // EDIT: paste the client repository URL
    challenges: [
      "Keeping many conversations, search and renaming consistent while all state lives in the browser.",
      "Showing two model answers side by side without breaking the layout on small screens.",
      "Typing the chat data model strictly in TypeScript so edits and exports stay safe.",
    ],
    future: [
      "Sync conversations across devices with a backend and user accounts.",
      "Stream responses token by token.",
      "Add keyboard shortcuts and shareable conversation links.",
    ],
  },
  {
    slug: "english-janala",
    type: "Learning app",
    category: ["web"],
    title: "English Janala",
    tagline: "A vocabulary-learning app with live search and pronunciation.",
    image: "/projects/english-janala.svg",
    stack: ["JavaScript", "HTML5", "CSS3", "REST API", "Web Speech API"],
    description:
      "English Janala helps learners build vocabulary. Lessons and words load dynamically from a REST API, with live search, saved words and a detail view for each word. The Web Speech API reads each word aloud, and the interface shows clear loading states and active lesson navigation.",
    live: "", // EDIT: paste the live URL
    github: "", // EDIT: paste the client repository URL
    challenges: [
      "Handling words that come back from the API with missing meanings or examples.",
      "Rendering lessons and words dynamically with plain JavaScript and no framework.",
      "Making pronunciation work smoothly across browsers with the Web Speech API.",
    ],
    future: [
      "Add quizzes and progress tracking for each learner.",
      "Support offline use with a service worker.",
      "Add a Bangla meaning toggle for beginners.",
    ],
  },
  {
    slug: "ai-vs-human-chat-detection",
    type: "NLP research",
    category: ["ai"],
    featured: true,
    title: "AI vs Human Chat Detection",
    tagline: "A research-based NLP model, deployed as a working app.",
    image: "/projects/ai-vs-human.svg",
    stack: ["Python", "BERT", "PyTorch", "Scikit-learn", "Streamlit"],
    description:
      "This project classifies chat messages as written by an AI or by a human. It is a full pipeline: preprocessing, feature extraction, training and evaluation, followed by deployment as a Streamlit app. I translated the method of a research paper into something anyone can try in the browser.",
    live: "", // EDIT: paste the deployed Streamlit URL
    github: "https://github.com/sh-nahin/Human-Vs-AI-chat-detection-deploy",
    challenges: [
      "Turning a research method into a repeatable training and evaluation pipeline.",
      "Evaluating honestly so reported accuracy reflects real-world use.",
      "Keeping inference fast enough for a deployed app.",
    ],
    future: [
      "Test on more chat styles and other languages, including Bangla.",
      "Show which words influenced each prediction.",
      "Expose the model through a public API.",
    ],
  },
  {
    slug: "11th-lesson",
    type: "EdTech platform",
    category: ["web"],
    title: "11th Lesson",
    tagline: "A study platform with quizzes and exam-eve suggestions.",
    image: "/projects/11th-lesson.svg",
    stack: ["Full-Stack", "Quizzes", "Media Library"],
    description:
      "11th Lesson organizes audio, video and PDF study material in one place. Teachers build quizzes, students attempt them, and the platform suggests what to revise on the eve of an exam based on each student's progress.",
    live: "", // EDIT: paste the live URL
    github: "https://github.com/refat-pasha/11th-lesson-app",
    challenges: [
      "Designing one place for audio, video and PDFs that still feels simple.",
      "Turning quiz results into useful revision suggestions.",
      "Giving teachers and students different views of the same data.",
    ],
    future: [
      "Add detailed progress charts for students.",
      "Let teachers schedule quizzes and send reminders.",
      "Build a mobile-friendly installable app.",
    ],
  },
  {
    slug: "biker-zone",
    type: "Community platform",
    category: ["web"],
    title: "Biker Zone",
    tagline: "A community where riders show off their bikes.",
    image: "/projects/biker-zone.svg",
    stack: ["Web App", "Community"],
    description:
      "Biker Zone is a community platform for motorcycle owners. Riders showcase their bikes, build a personal rider profile, and find people for group rides.",
    live: "", // EDIT: paste the live URL
    github: "https://github.com/sh-nahin/Biker-zone",
    challenges: [
      "Designing rider profiles that feel personal but stay easy to fill in.",
      "Handling image uploads for bike galleries.",
      "Keeping the feed fast as the number of posts grows.",
    ],
    future: [
      "Add group-ride events with maps and RSVPs.",
      "Add comments and reactions on bike posts.",
      "Add a marketplace for parts.",
    ],
  },
];

export const research = {
  interests: ["Medical image analysis", "Explainable AI", "AI-generated text detection"],
  papers: [
    {
      title: "Bio-inspired Heuristic Optimization-Based Cascaded Hybrid Network for Brain Cancer Screening",
      venue: "IEEE",
      status: "Published",
      date: "Dec 2024",
      link: "https://doi.org/10.1109/ECCE64574.2025.11013886",
    },
    {
      title: "BERT-Based Semantic Embeddings for Reliable Detection of AI-Generated Academic Content",
      status: "Under review",
    },
    {
      title: "Explainable Deep Learning for Malaria Detection Using DenseNet201 with Grad-CAM Variants",
      status: "Under review",
    },
    {
      title:
        "Cross-Modal Counterfactual Explainability for Multimodal Chest Radiograph Classification: Revealing Text-Driven Visual Attention Shifts with ViT and Bio_ClinicalBERT Fusion",
      status: "Under review",
    },
  ],
};

// EDIT: these three stories are drafts built from your CV. Replace details with your own memories.
export const posts = [
  {
    slug: "leading-my-first-coding-workshop",
    title: "What leading coding workshops taught me about learning",
    excerpt: "Teaching beginners at my university club changed how I write and explain code.",
    image: "/blog/workshop.svg",
    date: "2025",
    readTime: "3 min read",
    body: [
      "As an executive member of the Computer & Programming Club, I was often the person standing at the front while a room of beginners stared at a blank editor. I had expected to teach. I had not expected to learn so much.",
      "The first lesson was that a confusing explanation usually means I do not understand the topic well enough. When someone asked why a loop ran one time too many, I could not just repeat the rule. I had to find a simpler way to say it, and that made my own understanding sharper.",
      "The second lesson was that people learn fastest by building. In our hackathons, teams who shipped a tiny working project learned more in one afternoon than they would have from a week of slides.",
      "I carry both lessons into my work today. I write code so that the next reader can follow it, and I choose small, finished steps over big, half-done plans.",
    ],
  },
  {
    slug: "from-research-paper-to-working-app",
    title: "From research paper to a working app",
    excerpt: "How I turned an AI-text detection method into something anyone can try in a browser.",
    image: "/blog/research.svg",
    date: "2025",
    readTime: "4 min read",
    body: [
      "Reading a paper and running a model are different skills. When I started the AI vs Human Chat Detection project, I had a method on paper and nothing that a normal person could use.",
      "I built a full pipeline: cleaning the text, extracting features, training with BERT and PyTorch, and evaluating with Scikit-learn. The hardest part was evaluation. It is easy to report a great number on a test set that is too friendly, so I spent most of my time checking that the score reflected real chat messages.",
      "Deploying with Streamlit was the most rewarding step. Seeing a stranger paste in a message and get a prediction made the research feel real in a way a table of metrics never did.",
      "The lesson I keep is simple: a model is not finished until somebody else can use it, and a result is not finished until it is honestly measured.",
    ],
  },
  {
    slug: "volunteering-and-teamwork",
    title: "Lessons in teamwork from the Red Crescent",
    excerpt: "Running first-aid and disaster-preparedness sessions made me a calmer teammate.",
    image: "/blog/volunteer.svg",
    date: "2024",
    readTime: "3 min read",
    body: [
      "Since 2022 I have volunteered with the Red Crescent Society, helping organize workshops on first aid, disaster preparedness and leadership. None of it involves code, and yet it shapes how I work with a software team.",
      "In an emergency drill, roles must be clear and communication must be short. If two people think the other one is calling for help, nobody calls. In a software project the same thing happens when a task has no owner, so I now make ownership explicit from day one.",
      "Volunteering also taught me to stay calm and to speak plainly. When a deadline slips or a bug appears in production, a steady voice helps the whole team think better.",
      "I joined to help others. I stayed because it keeps making me a better teammate.",
    ],
  },
];

// EDIT: paste your video resume link (YouTube watch/share link or Google Drive share link).
export const videoResume = {
  url: "https://drive.google.com/file/d/11bQnDU8k5Ws_gKQ3iw25e0EE4a3GSd1F/view",
  points: [
    "Say your designation: Full Stack Developer and applied ML/NLP researcher.",
    "Describe your work journey in about 30 seconds.",
    "Share what you have learned so far and what you plan to learn next.",
  ],
};
