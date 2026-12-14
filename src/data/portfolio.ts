import type { LucideIcon } from "lucide-react";
import {
  Atom,
  Braces,
  Code2,
  Coffee,
  Cpu,
  Database,
  FileCode2,
  Figma,
  GitBranch,
  Github,
  LayoutTemplate,
  Network,
  PieChart,
  Server,
  Table,
  Terminal,
} from "lucide-react";

export const person = {
  name: "P Kalin Cammrina",
  fullName: "P Kalin Cammrina",
  role: "Cloud & Mobile Systems Engineer",
  headline: "Cloud & Mobile Systems Engineer",
  location: "Trivandrum, India",
  email: "kalincammrina@gmail.com",
  phone: "+91 9645819045",
  phoneHref: "+919645819045",
  linkedin: "https://linkedin.com/in/kalin-cammrina",
  github: "https://github.com/kalincammrina",
  leetcode: "https://leetcode.com/u/KalinCammrina/",
  hackerrank: "https://www.hackerrank.com/profile/kalincammrina",
  resumePath: "/Kalin-Cammrina-Resume.pdf",
  intro:
    "Third-year Computer Science Engineering student building highly responsive client experiences across mobile application development, cloud platforms and cybersecurity frameworks. Resourceful and quick to adapt — pairing structural academic methodology with independent project design to ship optimised software systems.",
  typingPhrases: [
    "responsive mobile interfaces",
    "cloud-backed systems",
    "cybersecurity frameworks",
    "AI-enhanced user experiences",
  ],
};

export const metrics = [
  { label: "CGPA", value: "7.78", suffix: "/ 10" },
  { label: "Internships & traineeships", value: "3" },
  { label: "Certifications", value: "7" },
  { label: "Languages spoken", value: "5" },
];

export type Skill = {
  name: string;
  note: string;
  icon: LucideIcon;
  tag?: string;
};

export type SkillGroup = {
  id: string;
  title: string;
  blurb: string;
  icon: LucideIcon;
  skills: Skill[];
};

export const skillGroups: SkillGroup[] = [
  {
    id: "languages",
    title: "Programming Languages",
    blurb: "The languages I build and prototype with — in the order I reach for them.",
    icon: Terminal,
    skills: [
      { name: "Java", note: "Object-oriented fundamentals — coursework and practice", icon: Coffee, tag: "Core" },
      { name: "Python", note: "Scripting, Django interface components, ML basics", icon: Terminal, tag: "Core" },
      { name: "JavaScript (ES6+)", note: "Interactive UI, motion and device events", icon: Braces, tag: "Core" },
      { name: "C", note: "Structured programming and memory fundamentals", icon: Cpu },
    ],
  },
  {
    id: "frontend",
    title: "Frontend Development",
    blurb: "Interface layers, motion and the details that make them feel fast.",
    icon: LayoutTemplate,
    skills: [
      { name: "HTML5 & CSS3", note: "Semantic layout and responsive interfaces", icon: LayoutTemplate, tag: "Core" },
      { name: "JavaScript", note: "Interactive front ends and motion components", icon: Braces },
      { name: "Figma", note: "Wireframes, UI design and clickable prototypes", icon: Figma },
      { name: "React", note: "Component-driven interfaces and state", icon: Atom },
    ],
  },
  {
    id: "backend",
    title: "Backend Development",
    blurb: "Server-side structure for the interfaces I build.",
    icon: Server,
    skills: [
      { name: "Python Django", note: "Interface components built during an academic internship", icon: Server, tag: "Core" },
      { name: "PHP", note: "Server-side scripting and form handling", icon: FileCode2 },
      { name: "Java", note: "Object-oriented backend logic", icon: Coffee },
      { name: "Express", note: "REST endpoints and request handling on Node", icon: Server },
    ],
  },
  {
    id: "databases",
    title: "Databases",
    blurb: "Storage, the operating systems under it and the network between them.",
    icon: Database,
    skills: [
      { name: "MySQL", note: "Relational schemas, queries and joins", icon: Database },
      { name: "MongoDB", note: "Document stores for prototype data", icon: Database },
      { name: "Linux / RHEL", note: "RHCSA-certified system administration", icon: Terminal, tag: "Certified" },
      { name: "Networking basics", note: "Protocols, addressing and connectivity", icon: Network },
    ],
  },
  {
    id: "tools",
    title: "Tools",
    blurb: "The editors, version control and reporting tools I work in every day.",
    icon: PieChart,
    skills: [
      { name: "VS Code", note: "Primary editor for every project", icon: Code2 },
      { name: "Git", note: "Version control and branching workflow", icon: GitBranch },
      { name: "GitHub", note: "Repositories, history and collaboration", icon: Github },
      { name: "Excel", note: "Data cleanup, formulas and reporting", icon: Table },
      { name: "Power BI", note: "Dashboards and visual reporting", icon: PieChart },
    ],
  },
];

export type Project = {
  id: string;
  title: string;
  kind: string;
  status: string;
  summary: string;
  features: string[];
  tech: string[];
  tags: string[];
  monogram: string;
  repo?: string;
};

export const projects: Project[] = [
  {
    id: "mentor-connect",
    title: "Mentor Connect",
    kind: "Web platform prototype",
    status: "Prototype",
    summary:
      "A web prototype designed around one goal: make the line between a mentor and a learner shorter. I constructed the layout system and interaction structure that carries a conversation from first question to answered question.",
    features: [
      "Layout system built around mentor–learner conversations",
      "Hand-built web screens assembled into a clickable prototype",
      "Responsive structure that holds up from phone to desktop",
    ],
    tech: ["HTML5 & CSS3", "Responsive UI", "UI prototyping"],
    repo: "https://github.com/Amudan06/MentorConnect",
    tags: ["Web", "UI/UX", "Prototyping"],
    monogram: "MC",
  },
  {
    id: "srm-hackathon",
    title: "SRM Hackathon Build",
    kind: "Functional prototype · national finalist",
    status: "Finalist — national level",
    summary:
      "A functional prototype coded for the SRM Hackathon under time pressure, which advanced to the national-level final evaluation round. The work was about cutting scope to what proved the idea, then building that properly.",
    features: [
      "Functional prototype structures coded end to end",
      "Advanced to the national-level final evaluation round",
      "Rapid scope decisions made within a hackathon window",
    ],
    tech: ["Prototyping", "Rapid development", "Presentation"],
    tags: ["Hackathon", "Prototyping"],
    monogram: "SRM",
  },
];

export const projectFilters = ["All", "Web", "UI/UX", "Prototyping", "Hackathon"];

export type Experience = {
  role: string;
  org: string;
  period: string;
  type: string;
  points: string[];
};

export const experiences: Experience[] = [
  {
    role: "AI Enhanced UI UX Internship",
    org: "InternEZY",
    period: "Jun 2026 — Jul 2026",
    type: "Internship",
    points: [
      "Integrated artificial intelligence APIs to enhance user interface responsiveness.",
      "Collaborated on building intuitive, dynamic web application frames.",
    ],
  },
  {
    role: "Artificial Intelligence Internship",
    org: "MAIYYAM",
    period: "Jun 2026 — Jul 2026",
    type: "Traineeship",
    points: [
      "Explored machine learning regression constructs.",
      "Studied foundational database sorting systems.",
    ],
  },
  {
    role: "Full Stack Python Intern",
    org: "Kaya Technologies",
    period: "Dec 2025 — Jan 2026",
    type: "Internship",
    points: [
      "Completed a two-week internship contributing across the stack.",
      "Built interface components using Python Django.",
    ],
  },
];

export type Credential = {
  title: string;
  issuer: string;
  badge: string;
  short: string;
};

export const credentials: Credential[] = [
  { title: "Certified Mobile App Developer", issuer: "WhiteHat Jr", badge: "WJ", short: "Mobile development" },
  { title: "Red Hat Certified System Administrator (RHCSA)", issuer: "Red Hat", badge: "RH", short: "Linux administration" },
  { title: "Cloud Computing", issuer: "NPTEL", badge: "N", short: "Cloud platforms" },
  { title: "Practical Cyber Security for Cyber Security Practitioners", issuer: "NPTEL", badge: "N", short: "Security practice" },
  { title: "Cyber Security and Privacy", issuer: "NPTEL", badge: "N", short: "Security & privacy" },
  {
    title: "Privacy and Security in Online Social Media",
    issuer: "NPTEL",
    badge: "N",
    short: "Online privacy",
  },
  { title: "Introduction to Industry 4.0 and Industrial IoT", issuer: "NPTEL", badge: "N", short: "IIoT" },
];

export const education = {
  degree: "B.E. Computer Science and Engineering",
  year: "Third year",
  institution: "KPR Institute of Engineering and Technology",
  period: "2024 — 2028",
  specialisation: "Cloud Computing (Honours)",
  cgpa: "7.78",
  cgpaMax: "10",
};

export const achievements = [
  {
    title: "SRM Hackathon Finalist",
    detail: "Advanced to the national-level final evaluation round by coding functional prototype structures.",
  },
  {
    title: "Smart India Hackathon",
    detail: "Participated in the national-level Smart India Hackathon.",
  },
  {
    title: "Cloud Computing Honours",
    detail: "Selected specialisation alongside the core Computer Science and Engineering degree.",
  },
  {
    title: "RHCSA certified",
    detail: "Red Hat Certified System Administrator — enterprise Linux administration.",
  },
];

export const languages = [
  { name: "English", level: "Fluent" },
  { name: "Malayalam", level: "Native" },
  { name: "Tamil", level: "Fluent" },
  { name: "Hindi", level: "Conversational" },
  { name: "German", level: "Basics" },
];

export const marqueeItems = [
  "JavaScript (ES6+)",
  "Python",
  "Java",
  "HTML5 & CSS3",
  "Django",
  "Cloud Computing",
  "Cyber Security",
  "Red Hat Linux",
  "Git & GitHub",
  "Mobile UI",
  "AI APIs",
  "Industry 4.0",
];
