// All site content lives here. Edit this file to update the site.

export type SectionId =
  | "about"
  | "education"
  | "experience"
  | "skills"
  | "projects"
  | "contact";

export type SiteImage = { src: string; alt: string; position?: string };

export type TimelineEntry = {
  label: string;
  period: string;
  title: string[]; // one string per line on desktop
  place: string;
  summary?: string;
  points?: string[];
  image: SiteImage;
};

export type Project = {
  title: string;
  date: string;
  status?: string;
  description: string;
  stack: string[];
  url?: string;
  image?: SiteImage;
  pipeline?: string[]; // drawn as a diagram when there is no image
};

export type SkillGroup = { name: string; items: string[] };

export const profile = {
  name: "Ayush Sharma",
  initials: "AS",
  role: "Aspiring AI engineer",
  location: "Based in India",
  metaDescription:
    "Computer Science student with a software engineering background, now moving into AI engineering. Seeking an AI engineer internship.",
  intro:
    "Computer Science student with a software engineering background, now moving into AI engineering. Seeking an AI engineer internship.",
  resume: "/Ayush-Sharma-Resume.pdf",
  portrait: {
    src: "/images/hero.webp",
    alt: "Ayush Sharma in sunglasses and a black T-shirt, arms crossed",
  } satisfies SiteImage,
};

export const links = {
  email: "ayusharma206@gmail.com",
  github: "https://github.com/Aviii206",
  linkedin: "https://www.linkedin.com/in/ayush-sharma-99b98531b/",
};

export const nav: { id: SectionId; label: string }[] = [
  { id: "about", label: "About" },
  { id: "education", label: "Education" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export const about = {
  // `accent` is shown in red.
  headline: {
    before: "I am a 3rd-year ",
    accent: "B.Tech CSE",
    after:
      " student at VIT, with a software engineering background, now moving into AI engineering.",
  },
  points: [
    "Passionate about bridging the gap between robust backend engineering and intuitive frontend design.",
    "When I'm not coding, you can find me playing football or strumming my guitar.",
  ],
  // Back card first, front card last.
  photos: [
    {
      src: "/images/about-adani.webp",
      alt: "Laptop showing an information architecture diagram for a new employee experience at Adani",
    },
    {
      src: "/images/about-guitar.webp",
      alt: "Playing an electric guitar",
      position: "62% 50%",
    },
    {
      src: "/images/about-lift.webp",
      alt: "Ayush taking a mirror photo in a checked shirt and work lanyard",
      position: "50% 0%",
    },
  ] satisfies SiteImage[],
};

export const education: TimelineEntry[] = [
  {
    label: "Degree",
    period: "July 2024 - Present",
    title: ["B.Tech in", "Computer Science"],
    place: "Vellore Institute of Technology, Chennai",
    summary: "Currently pursuing B.Tech in Computer Science with a CGPA of 8.41",
    image: { src: "/images/vit.webp", alt: "VIT Chennai campus entrance", position: "70% 50%" },
  },
  {
    label: "School",
    period: "July 2022 - May 2024",
    title: ["Class XII", "Science (PCM)"],
    place: "SatyamevaJayate International School, Ahmedabad",
    summary: "Completed with 78%",
    image: {
      src: "/images/satyamevajayate.webp",
      alt: "SatyamevaJayate International School building, Ahmedabad",
    },
  },
  {
    label: "School",
    period: "May 2022",
    title: ["Class X"],
    place: "DAV International School, Ahmedabad",
    summary: "Completed with 87.5%",
    image: { src: "/images/dav.webp", alt: "DAV International School building, Ahmedabad", position: "60% 50%" },
  },
];

export const experience: TimelineEntry[] = [
  {
    label: "Internship",
    period: "May 2026 - July 2026",
    title: ["Software & Product", "Design Intern"],
    place: "Adani Enterprises, Ahmedabad",
    points: [
      "Worked with engineering and product teams to improve information architecture and workflows on internal digital platforms.",
      "Led user-flow design and requirements gathering for the My Adani Health Dashboard and employee onboarding portals.",
      "Analyzed engagement data on the wrkTalk platform to find usability bottlenecks, helping drive adoption from 17% to 35%.",
      "Documented interface specs, asset handoffs and component behavior for frontend developers.",
    ],
    image: { src: "/images/adani.webp", alt: "Adani office building at sunset", position: "45% 50%" },
  },
];

export const skillsIntro =
  "I work with a variety of modern technologies to build efficient, scalable and user-focused solutions.";

export const skills: SkillGroup[] = [
  {
    name: "Languages",
    items: ["Java", "Python", "C/C++", "JavaScript", "HTML/CSS", "R", "SQL*Plus", "PostgreSQL"],
  },
  { name: "Frameworks", items: ["React", "Next.js", "Node.js", "Express.js"] },
  { name: "Tools", items: ["Git", "VS Code", "Visual Studio", "PyCharm", "Figma", "FigJam"] },
  {
    name: "Concepts",
    items: ["OOP", "System Design Fundamentals", "Data Structures & Algorithms", "Agile"],
  },
  { name: "Currently learning", items: ["AI engineering", "RAG", "TypeScript"] },
  { name: "Spoken languages", items: ["English", "Hindi", "Japanese"] },
];

export const projects: Project[] = [
  {
    title: "RAG System from Scratch",
    date: "December 2026",
    status: "In progress",
    description:
      "Answers questions using passages retrieved from documents, built without a framework. An evaluation script tests retrieval on answerable and unanswerable questions.",
    stack: ["Python", "Claude API"],
    pipeline: ["Chunking", "Embeddings", "Top-k retrieval", "Score threshold"],
  },
  {
    title: "LearnHub LMS",
    date: "April 2026",
    description:
      "Web app for teacher assessments, content delivery and authentication, built on modular REST APIs with MongoDB Atlas for data storage.",
    stack: ["MongoDB", "Express.js", "React", "Node.js", "Vercel", "Render"],
    url: "https://lms-app-ebon.vercel.app/",
    image: { src: "/images/learnhub.webp", alt: "LearnHub sign-in page with student and teacher options" },
  },
  {
    title: "Control Unit Simulator",
    date: "March 2026",
    description:
      "Visualizes cycle-by-cycle execution of MIPS-style hardwired and microprogrammed control units, with charts comparing cycle counts and latency.",
    stack: ["React", "Tailwind CSS", "Framer Motion", "Recharts"],
    url: "https://control-unit-sim.vercel.app/",
    image: { src: "/images/control-unit-sim.webp", alt: "Control Unit Simulator showing registers and hardwired and microprogrammed views" },
  },
];

export const plannedProjects = ["MCP server", "AI agents", "LLM evaluations", "GPT from scratch"];

export const contact = {
  intro:
    "I am looking for an AI engineer internship, and always open to discussing projects or partnership opportunities.",
};
