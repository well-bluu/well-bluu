export const me = {
  name: "Kendall Maputi",
  handle: "well-bluu",
  school: "iACADEMY Cebu",
  program: "BSCS, Software Engineering",
  year: "3rd year",
  tagline: "Most of my projects start with someone who needs something.",
  portfolio: "https://kendall-maputi.vercel.app",
  blog: "https://kendall-maputi.vercel.app/blog",
  rss: "https://kendall-maputi.vercel.app/rss.xml",
  cv: "https://kendall-maputi.vercel.app/cv.pdf",
  linkedin: "https://www.linkedin.com/in/kendall-maputi/",
  email: "kbmaputi@gmail.com",
};

export const skills = [
  { group: "Interfaces", items: [{ label: "React", hot: true }, { label: "Next.js", hot: true }, "Expo", "Flutter", "HTML/CSS"] },
  { group: "Application logic", items: [{ label: "TypeScript", hot: true }, "JavaScript", "Node.js", "Express.js", "REST APIs"] },
  { group: "Data", items: [{ label: "Supabase", hot: true }, "PostgreSQL", "SQL", "Drizzle"] },
  { group: "Workflow", items: ["Git", "GitHub", "Figma", "Jira", "Notion"] },
];

export const islands = [
  {
    key: "oncall",
    roman: "I",
    roleLong: "Backend developer",
    n: "01",
    title: "OnCall Hub",
    role: "Backend",
    live: true,
    landmark: "icecream",
    desc: "Shift scheduling for Frens Ice Cream. The owner posts a shift once, and it's offered to on-call workers in priority order until someone accepts.",
    stack: ["Next.js", "Supabase", "PostgreSQL"],
    repo: "https://github.com/well-bluu/on-call-hub",
    post: "https://kendall-maputi.vercel.app/blog/on-call-hub-accepting-shifts",
  },
  {
    key: "boardease",
    roman: "II",
    roleLong: "Backend developer",
    n: "02",
    title: "BoardEase",
    role: "Backend",
    landmark: "houses",
    desc: "Boarding-house management. Owners handle rooms, tenants, bills and payments on the web, and tenants get their own mobile app.",
    stack: ["Next.js", "Supabase", "Drizzle"],
    repo: "https://github.com/Hurve-en/boardease-web",
    post: "https://kendall-maputi.vercel.app/blog/redesigning-boardease-dashboard",
  },
  {
    key: "ecowatch",
    roman: "III",
    roleLong: "Mobile developer",
    n: "03",
    title: "Eco-Watch",
    role: "Mobile",
    landmark: "leaf",
    desc: "Lets Mandaue City residents report environmental problems to MCENRO: take a photo, pin the place, follow it until it's resolved.",
    stack: ["Expo", "React Native", "TypeScript"],
    repo: "https://github.com/well-bluu/eco-watch",
    post: "https://kendall-maputi.vercel.app/blog/rebuilding-eco-watch",
  },
  {
    key: "katha",
    roman: "IV",
    roleLong: "Full-stack developer",
    n: "04",
    title: "Katha Orders",
    role: "Full-stack",
    landmark: "printer",
    desc: "Where Katha Studio tracks customer orders from new request to finished piece. Built front to back while learning Next.js.",
    stack: ["Next.js", "TypeScript", "Drizzle"],
    repo: "https://github.com/well-bluu/katha-order-manager",
    post: "https://kendall-maputi.vercel.app/blog/learning-nextjs-order-manager",
  },
];

export const crew = [
  { icon: "trophy", head: "1st place", sub: "Hacktoberfest 2026, minor awards" },
  { icon: "flag", head: "4th place", sub: "iACADEMY Hackathon" },
  { icon: "mega", head: "Organizer", sub: "Malfunction Hackathon 2026" },
  { icon: "shield", head: "Attendee", sub: "OWASP APEX 2026" },
  { icon: "ticket", head: "Attendee", sub: "AgentCon Cebu" },
];

export const fallbackStats = {
  commits: 398,
  prs: 97,
  contributedTo: 4,
  stars: 2,
  langs: [
    { name: "TypeScript", pct: 46.45, color: "#3178c6" },
    { name: "PHP", pct: 12.95, color: "#4F5D95" },
    { name: "JavaScript", pct: 11.67, color: "#f1e05a" },
    { name: "CSS", pct: 11.1, color: "#663399" },
    { name: "PLpgSQL", pct: 10.97, color: "#336790" },
    { name: "HTML", pct: 6.87, color: "#e34c26" },
  ],
};

export const fallbackPosts = [
  { title: "What happens when you tap Accept in OnCall Hub", date: "2026-12-02", category: "Projects" },
  { title: "Redesigning BoardEase's owner dashboard", date: "2026-11-24", category: "Projects" },
  { title: "We asked for bad apps at Malfunction 2026", date: "2026-11-20", category: "Events" },
  { title: "Rebuilding Eco-Watch from Flutter to Expo", date: "2026-11-15", category: "Projects" },
];
