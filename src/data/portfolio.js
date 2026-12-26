export const nav = [
  ["About", "/about"],
  ["Experience", "/experience"],
  ["Projects", "/projects"],
  ["Skills", "/skills"],
  ["Contact", "/contact"],
];

export const projects = [
  {
    title: "TAeOH テオ — VTuber Platform",
    tag: "LIVE FULL-STACK APP",
    desc: "A pale-lavender Apple-editorial VTuber music, merch, and live-schedule platform — featuring an interactive Polaroid deck hero, hanging lanyard event countdowns, searchable discography, interactive stream calendar, Google Form merch storefront, and a JWT-protected Admin Studio with inline 16:10 photo crop/rotate, direct swap ordering, and live site-text CMS. Built with React 19, TypeScript, and Spring Boot (Java 21) on Neon PostgreSQL, Docker on Render, and Vercel.",
    stack: ["React 19 + TypeScript", "Spring Boot + Java 21", "Neon PostgreSQL", "JWT Studio + Live CMS"],
    demoUrl: "https://frontend-cdov.vercel.app",
    demoAction: "View live website",
    url: "https://github.com/AivaN-Bash/TAeOH",
    action: "View source on GitHub",
  },
  {
    title: "MONO/VAULT — Editorial Marketplace",
    tag: "LIVE FULL-STACK APP",
    desc: "A POISE-themed editorial fashion and objects marketplace — featuring a layered Milan Duomo hero with looping canvas birds, interactive 24-color swatches with backend photo color extraction, animated bag dispatch with demo QR checkout, an interactive Doodle Crew footer, and a JWT-protected Admin Control Room with inline stock steppers and WebP photo cropping. Built with React 19, TypeScript, and Spring Boot (Java 21) on Neon PostgreSQL, Docker on Render, and Vercel.",
    stack: ["React 19 + TypeScript", "Spring Boot + Java 21", "Neon PostgreSQL", "Admin CMS + Color API"],
    demoUrl: "https://marketplacemono.vercel.app",
    demoAction: "View live website",
    url: "https://github.com/AivaN-Bash/Marketplace_MONO",
    action: "View source on GitHub",
  },
  {
    title: "Hall of Fame",
    tag: "LIVE FULL-STACK APP",
    desc: "A DARK-inspired personal media archive for series, films, anime, games, and music — featuring a 3D helix ribbon hero, glass collection folders, fluid Apple-style motion, ⌘K global search, tier filtering, and written “why I love it” reviews. Built with React 19, TypeScript, and Spring Boot (Java 21), backed by Supabase PostgreSQL (RLS) and Supabase Storage for cloud poster uploads.",
    stack: ["React 19 + TypeScript", "Spring Boot + Java 21", "Supabase Postgres & Storage", "JWT admin + ⌘K search"],
    demoUrl: "https://web-two-theta-28.vercel.app",
    demoAction: "View live website",
    url: "https://github.com/AivaN-Bash/Hall_of_Frame",
    action: "View source on GitHub",
  },
  {
    title: "Hotel Self Check-in",
    tag: "LIVE WEB APP",
    desc: "A bilingual, touch-friendly hotel kiosk for guests to check in, receive a room assignment and demo QR key, or check out an active stay. The React frontend connects to a Spring Boot API and PostgreSQL database; identity checks, deposits, and QR keys are simulations.",
    stack: ["English and Thai kiosk", "React + Spring Boot", "PostgreSQL", "Check-in and check-out"],
    demoUrl: "https://frontend-nine-kohl-nzqk24mi4s.vercel.app/",
    demoAction: "Try the hotel kiosk",
    url: "https://github.com/AivaN-Bash/Hotel_Checkin",
    action: "View source on GitHub",
  },
  {
    title: "Watt Wise",
    tag: "LIVE WEB APP",
    desc: "Estimate a home electricity bill by choosing common appliances and how long you use them. The site also lets you preview the calculator on phone, tablet, and desktop screen sizes.",
    stack: ["Electricity bill calculator", "Appliance estimates", "Phone and desktop previews"],
    url: "https://aivan-bash.github.io/Watt-Wise/",
    action: "Try the calculator and mockup tester",
  },
  {
    title: "Simple Chess",
    tag: "DESKTOP + WEB",
    desc: "Play chess against a friend or the computer in either a Windows desktop app or a browser version. Both versions handle standard chess rules, show available moves, and detect checkmate; the browser game also lets you drag or click pieces to move them.",
    stack: ["Windows and browser versions", "Play with a friend or computer", "Full chess rules"],
    url: "https://github.com/AivaN-Bash/simple_chess_java",
    action: "View source on GitHub",
    demoUrl: "https://aivan-bash.github.io/simple_chess_java/",
    demoAction: "View website version",
  },
  {
    title: "Val Analyst",
    tag: "LIVE WEB APP",
    desc: "An evidence-first VALORANT player analyzer that runs entirely in your browser. Enter a recent match sample and answer 30 tactical questions to review seven performance dimensions, behavioral tendencies, and their supporting evidence. Formulas, sample limits, and missing data stay visible; analysis snapshots are saved only in this browser. Includes a VCT Reference link for professional match research.",
    stack: ["30 tactical questions", "7 performance dimensions", "Browser-only analysis", "VCT research reference"],
    url: "https://aivan-bash.github.io/Val_-Analyst/",
    action: "View web app",
  },
  {
    title: "This Portfolio",
    tag: "PERSONAL PROJECT",
    desc: "The site you are viewing: a React portfolio built with Vite, with separate pages for my experience, projects, skills, and contact details.",
    stack: ["React", "Vite", "React Router"],
  },
];

export const skillGroups = [
  ["Customer service", ["Face-to-face support", "Rental bookings", "Documentation", "Teamwork"]],
  ["Systems & tech", ["Python", "Java", "Spring Boot", "HTML / CSS", "JavaScript", "TypeScript", "React", "PostgreSQL / MySQL", "Git / GitHub"]],
  ["Office & creative", ["Microsoft Word", "PowerPoint", "Excel", "Canva", "Figma", "Photoshop", "Illustrator"]],
  ["Communication", ["English · TOEIC 810", "Thai · Native", "Cross-cultural teamwork", "Clear communication"]],
];

export const contactInfo = {
  email: "beamstary@gmail.com",
  phoneHref: "tel:+66864736645",
  phoneDisplay: "086 473 6645",
  location: "Bang Bo, Samut Prakan, Thailand",
  openTo: "Customer service, hospitality, support, or junior tech roles",
  githubUrl: "https://github.com/AivaN-Bash",
};

export const pageMetadata = {
  "/": {
    title: "Phawat Tanajiranon — Portfolio",
    description: "Customer service experience, international work, and a Computer Science foundation.",
  },
  "/about": {
    title: "About — Phawat Tanajiranon",
    description: "Learn about Phawat’s Computer Science studies, international work, and customer service experience.",
  },
  "/experience": {
    title: "Experience — Phawat Tanajiranon",
    description: "Education and customer-facing work experience at Dollywood and in hospitality.",
  },
  "/projects": {
    title: "Projects — Phawat Tanajiranon",
    description: "Personal software projects including the TAeOH VTuber music & merch platform, MONO/VAULT editorial marketplace on Neon PostgreSQL, a full-stack Hall of Fame media archive on Supabase, a bilingual hotel self check-in kiosk, electricity cost estimation, Java chess, and VALORANT analysis.",
  },
  "/skills": {
    title: "Skills — Phawat Tanajiranon",
    description: "Customer service, computer, office, and communication skills.",
  },
  "/contact": {
    title: "Contact — Phawat Tanajiranon",
    description: "Contact Phawat about customer service, hospitality, support, and junior technology roles.",
  },
};
