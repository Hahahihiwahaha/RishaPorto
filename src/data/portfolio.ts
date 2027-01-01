export type ProjectCategory = "Web & GIS" | "Mobile" | "Game Dev" | "UI/UX";

export interface ProjectItem {
  id: string;
  name: string;
  category: ProjectCategory;
  period: string;
  organization: string;
  role: string;
  tagline: string;
  techStack: string[];
  problem: string;
  solution: string;
  /** Optional — the block is hidden when empty. */
  challenge?: string;
  /** Optional — the block is hidden when empty. */
  result?: string;
  demoUrl?: string;
  /** Button label for demoUrl, e.g. "Visit Website" or "Watch Gameplay Demo". */
  demoLabel?: string;
  githubUrl?: string;
  figmaUrl?: string;
  /** Cover screenshot in /public. Leave empty to show the category icon. */
  image?: string;
  /** Optional 2-3 portrait screenshots rendered side-by-side on the project card. */
  previewImages?: string[];
  /** Optional additional screenshots for the case-study modal gallery. */
  gallery?: string[];
  /** Use "contain" for portrait mobile screenshots so they don't get cropped. */
  imageFit?: "cover" | "contain";
  /** Render each gallery image full-width inside a vertically scrollable viewport (ideal for tall full-page web mockups). */
  scrollableGallery?: boolean;
  highlight?: string;
}

export interface TimelineItem {
  id: string;
  period: string;
  title: string;
  institution: string;
  badge: string;
  description: string;
  highlights: string[];
}

export interface SkillCluster {
  id: string;
  title: string;
  accent: string;
  skills: {
    name: string;
    projectIds: string[];
  }[];
}

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  period: string;
  category: "Organization" | "Committee" | "Certification" | "Achievement";
  summary: string;
  bullets: string[];
  metric?: string;
  /** Optional photo in /public. Nothing is rendered when empty. */
  photo?: string;
}

export interface GalleryItem {
  id: string;
  src: string;
  alt: string;
  orientation: "landscape" | "portrait";
  objectPosition?: string;
}

const GITHUB = "https://github.com/Hahahihiwahaha";

export const portfolioData = {
  profile: {
    name: "Risha Mufliha Safira",
    shortName: "Risha",
    campus: "IPB University",
    semester: "6th Semester",
    major: "Software Engineering Technology",
    location: "Bekasi & Bogor, Indonesia",
    statusBadge: "Open for Internship · Starting January 2027",
    availability: [
      "Start: January 2027",
      "Duration: 5–6 months (minimum)",
      "Mode: On-site (WFO) · Greater Jakarta (Jabodetabek)",
    ],
    roles: ["Game Programmer", "Mobile Developer", "Web Developer", "UI/UX Designer"],
    signatureLine:
      "Combining art, spatial logic, and full-stack engineering into interactive digital experiences.",
    about:
      "Software Engineering Technology undergraduate at IPB University with hands-on experience in Unity game programming, Android & Flutter mobile development, Laravel back-end web development, and UI/UX design. I enjoy combining art and technology — from designing user flows in Figma to building spatial PostGIS back-ends and interactive AR games.",
    heroImage: "/images/risha-hero.webp",
    cvUrl: "/cv/Risha-Mufliha-Safira-CV.pdf",
    cvFilename: "Risha-Mufliha-Safira-CV.pdf",
  },

  contacts: {
    primaryPhone: "+62 821-1455-6807",
    primaryEmail: "muflihasafira@gmail.com",
    whatsappUrl: "https://wa.me/6282114556807",
    linkedin: "https://www.linkedin.com/in/risha-mufliha-safira",
    github: GITHUB,
    githubHandle: "Hahahihiwahaha",
    instagram: "https://www.instagram.com/mufliha_safira",
    instagramHandle: "@mufliha_safira",
  },

  timeline: [
    {
      id: "sma-albayan",
      period: "Jul 2021 – Jun 2024",
      title: "Science Major & Analytical Foundation",
      institution: "SMA PU Albayan Putri Sukabumi",
      badge: "Score: 95.79 / 100",
      description:
        "Built a strong foundation in mathematics, science, and study discipline before stepping into software engineering.",
      highlights: ["Science Major", "Final Score 95.79/100"],
    },
    {
      id: "ipb-year-1",
      period: "Aug 2024 – Jul 2025",
      title: "Software Engineering & UI/UX Exploration",
      institution: "IPB University — Software Engineering Technology",
      badge: "Semester 1–2",
      description:
        "Started the Software Engineering Technology program, joined the MPKMB SV IPB 62 committee, and designed the UI/UX of the event's merchandise store.",
      highlights: ["MPKMB SV Store (UI/UX)", "MPKMB Fundraising (200+ orders)"],
    },
    {
      id: "ipb-sem-3",
      period: "Aug 2025 – Jan 2026",
      title: "UI/UX Finalist & Leadership",
      institution: "IPB University, Pingfest UNS & BEM SV IPB",
      badge: "Semester 3",
      description:
        "Designed the Ayam Kabogor e-commerce UI/UX, reached the Top 10 Finalist of Pingfest 2025 UI/UX with Explore Borobudur, and started leading the Business & Relationship Bureau at BEM SV IPB.",
      highlights: ["Top 10 Finalist Pingfest 2025", "Ayam Kabogor UI/UX", "Head of Bureau, BEM SV IPB"],
    },
    {
      id: "ipb-sem-4",
      period: "Jan 2026 – Jul 2026",
      title: "Game Dev, Mobile & Back-End Web",
      institution: "IPB University & TEDxIPB",
      badge: "Semester 4",
      description:
        "Programmed an AR game in Unity (Faunar), built a Flutter + Firebase app (AFI: Atur Finance), and developed the Laravel back-end of the AnarcyxReptile e-commerce platform.",
      highlights: ["Faunar (Unity AR)", "AFI: Atur Finance (Flutter)", "AnarcyxReptile (Laravel)", "TEDxIPB 2025"],
    },
    {
      id: "ipb-sem-5",
      period: "Aug 2026 – Present",
      title: "Web-GIS, Android Back-End & Game Jam",
      institution: "IPB University & Arkavidia 11.0",
      badge: "Semester 5",
      description:
        "Built the Web-GIS back-end of Iziiin! with Laravel & PostGIS, handled the Firebase back-end of the YogaMate Android app, earned the Gemini certification, and served as Game Designer at the Arkavidia 11.0 game jam.",
      highlights: ["Iziiin! Web-GIS (Live)", "YogaMate (Kotlin + Firebase)", "Gemini Certified", "Dino: World Apocalypse"],
    },
  ] as TimelineItem[],

  skillClusters: [
    {
      id: "game-dev",
      title: "Game Development",
      accent: "#EB9EFF",
      skills: [
        { name: "Unity", projectIds: ["faunar"] },
        { name: "C#", projectIds: ["faunar"] },
        { name: "Augmented Reality", projectIds: ["faunar"] },
        { name: "Game Design", projectIds: ["dino-apocalypse"] },
        { name: "Level Design", projectIds: ["dino-apocalypse"] },
      ],
    },
    {
      id: "mobile",
      title: "Mobile Development",
      accent: "#9CFCE8",
      skills: [
        { name: "Kotlin", projectIds: ["yogamate"] },
        { name: "Android", projectIds: ["yogamate"] },
        { name: "Flutter", projectIds: ["afi-finance"] },
        { name: "Dart", projectIds: ["afi-finance"] },
        { name: "Firebase", projectIds: ["yogamate", "afi-finance"] },
      ],
    },
    {
      id: "web-gis",
      title: "Web & Spatial GIS",
      accent: "#4975FE",
      skills: [
        { name: "Laravel", projectIds: ["iziiin", "anarcyx-reptile"] },
        { name: "PHP", projectIds: ["iziiin", "anarcyx-reptile"] },
        { name: "JavaScript", projectIds: ["iziiin"] },
        { name: "Tailwind CSS", projectIds: ["iziiin"] },
        { name: "PostgreSQL / PostGIS", projectIds: ["iziiin"] },
        { name: "Leaflet.js", projectIds: ["iziiin"] },
        { name: "GeoJSON", projectIds: ["iziiin"] },
      ],
    },
    {
      id: "design-tools",
      title: "UI/UX & Tools",
      accent: "#8FA7FF",
      skills: [
        { name: "Figma", projectIds: ["explore-borobudur", "ayam-kabogor", "mpkmb-store"] },
        { name: "UI/UX Design", projectIds: ["explore-borobudur", "ayam-kabogor", "mpkmb-store", "afi-finance"] },
        { name: "Git / GitHub", projectIds: ["iziiin", "anarcyx-reptile", "faunar", "yogamate", "afi-finance"] },
      ],
    },
  ] as SkillCluster[],

  softSkills: ["Problem-Solving", "Critical Thinking", "Adaptability", "Creativity", "Teamwork", "Communication"],

  languages: [
    { name: "Indonesian", level: "Native" },
    { name: "English", level: "Intermediate" },
  ],

  projects: [
    {
      id: "faunar",
      name: "Faunar",
      category: "Game Dev",
      period: "Jan 2026 – May 2026",
      organization: "IPB University",
      role: "Unity Game Programmer",
      tagline: "An interactive Augmented Reality (AR) game built with Unity & C#.",
      techStack: ["Unity", "C#", "Augmented Reality", "Android"],
      problem:
        "Create an educational, interactive game experience that blends virtual animals into the real world responsively through physical cards.",
      solution:
        "In a team of 3, I programmed the core gameplay mechanics, scene interactions, and AR object behaviour in Unity using C#.",
      demoUrl: "https://drive.google.com/file/d/1tlaE7adFR0M5nkHPkGAYH37H3vXn8fxK/view?usp=sharing",
      demoLabel: "Watch Gameplay Demo",
      image: "/images/projects/faunar/05.webp",
      previewImages: [
        "/images/projects/faunar/04.webp",
        "/images/projects/faunar/05.webp",
        "/images/projects/faunar/01.webp",
      ],
      gallery: [
        "/images/projects/faunar/04.webp",
        "/images/projects/faunar/05.webp",
        "/images/projects/faunar/01.webp",
        "/images/projects/faunar/02.webp",
        "/images/projects/faunar/03.webp",
      ],
      imageFit: "contain",
      highlight: "Demo Video",
    },
    {
      id: "iziiin",
      name: "Iziiin!",
      category: "Web & GIS",
      period: "Aug 2026 – Nov 2026",
      organization: "IPB University",
      role: "GIS Back-End Developer",
      tagline: "A Web-GIS that automates event noise-permit letters using spatial buffer overlays.",
      techStack: ["Laravel", "PostGIS", "Leaflet.js", "GeoJSON", "Tailwind CSS", "JavaScript", "OpenStreetMap"],
      problem:
        "Event organizers struggle to identify which areas are affected by event noise (address, service, event hours, visitor capacity) and to manually prepare permit letters for each affected area.",
      solution:
        "Developed a Web-GIS back-end with Laravel and PostGIS spatial queries, combined with an interactive Leaflet.js map, GeoJSON, and OpenStreetMap to map buffer-affected areas and auto-generate permit documents.",
      result:
        "The Web-GIS app is live and publicly accessible to help identify noise-affected areas and automate event permit letters.",
      demoUrl: "https://web-production-11280f23.up.railway.app/",
      demoLabel: "Visit Website",
      githubUrl: "https://github.com/Hahahihiwahaha/iziiin",
      image: "/images/projects/iziiin/04.webp",
      gallery: [
        "/images/projects/iziiin/04.webp",
        "/images/projects/iziiin/02.webp",
        "/images/projects/iziiin/01.webp",
        "/images/projects/iziiin/03.webp",
        "/images/projects/iziiin/05.webp",
      ],
      imageFit: "cover",
      highlight: "Live Website",
    },
    {
      id: "yogamate",
      name: "YogaMate",
      category: "Mobile",
      period: "Aug 2026 – Nov 2026",
      organization: "IPB University",
      role: "Back-End Android Developer",
      tagline: "An Android app that checks yoga pose accuracy in real time and tracks workout achievements.",
      techStack: ["Kotlin", "Android", "Firebase Auth", "Cloud Storage", "Firebase Hosting"],
      problem:
        "People practising yoga on their own need real-time feedback on pose accuracy plus a secure way to store their progress and achievements.",
      solution:
        "Owned the Android back-end using Firebase (Authentication, Cloud Storage, and Hosting) for user authentication, achievement tracking, and workout data storage.",
      githubUrl: "https://github.com/thisafif/yogamate-kt",
      figmaUrl: "https://www.figma.com/design/fQ1MjzqWso0FTKj8CgLbJ9/YogaMate?node-id=0-1",
      image: "/images/projects/yogamate/03.webp",
      previewImages: [
        "/images/projects/yogamate/03.webp",
        "/images/projects/yogamate/05.webp",
        "/images/projects/yogamate/04.webp",
      ],
      gallery: [
        "/images/projects/yogamate/03.webp",
        "/images/projects/yogamate/05.webp",
        "/images/projects/yogamate/04.webp",
        "/images/projects/yogamate/02.webp",
        "/images/projects/yogamate/01.webp",
      ],
      imageFit: "contain",
    },
    {
      id: "afi-finance",
      name: "AFI: Atur Finance",
      category: "Mobile",
      period: "Jan 2026 – May 2026",
      organization: "IPB University",
      role: "Full-Stack Flutter Developer",
      tagline: "A cross-platform mobile app for daily expense tracking and budget management.",
      techStack: ["Flutter", "Dart", "Firebase Realtime Database"],
      problem:
        "Many people find it hard to log daily expenses consistently and to monitor their remaining budget in real time on mobile.",
      solution:
        "Conceptualized, co-designed, and developed a cross-platform app with Flutter (Dart) and Firebase Realtime Database for transaction logging and instant data sync.",
      image: "/images/projects/afi-finance/03.webp",
      previewImages: [
        "/images/projects/afi-finance/04.webp",
        "/images/projects/afi-finance/03.webp",
        "/images/projects/afi-finance/02.webp",
      ],
      gallery: [
        "/images/projects/afi-finance/03.webp",
        "/images/projects/afi-finance/04.webp",
        "/images/projects/afi-finance/02.webp",
        "/images/projects/afi-finance/01.webp",
        "/images/projects/afi-finance/05.webp",
        "/images/projects/afi-finance/06.webp",
      ],
      imageFit: "contain",
    },
    {
      id: "anarcyx-reptile",
      name: "AnarcyxReptile",
      category: "Web & GIS",
      period: "Jan 2026 – May 2026",
      organization: "IPB University",
      role: "Laravel Back-End Web Developer",
      tagline: "A custom e-commerce platform for a specialist reptile retailer with structured product templates.",
      techStack: ["Laravel", "PHP"],
      problem:
        "Specialist reptile sellers had to manually write long, repetitive product descriptions for every new catalog entry.",
      solution:
        "Developed a custom Laravel e-commerce back-end with catalog management and structured product templates that cut down repetitive description input.",
      image: "/images/projects/anarcyx-reptile/01.webp",
      gallery: [
        "/images/projects/anarcyx-reptile/01.webp",
        "/images/projects/anarcyx-reptile/02.webp",
        "/images/projects/anarcyx-reptile/03.webp",
        "/images/projects/anarcyx-reptile/04.webp",
      ],
      imageFit: "cover",
    },
    {
      id: "dino-apocalypse",
      name: "Dino: World Apocalypse",
      category: "Game Dev",
      period: "29 Nov – 6 Dec 2026",
      organization: "Arkavidia 11.0 Game Jam",
      role: "Game Designer",
      tagline: "A desktop game built by a 5-person game jam team, with a complete core loop and mechanics.",
      techStack: ["Game Design", "Level Design", "Moodboard", "Game Mechanics"],
      problem:
        "Design a complete, fun, and realistic desktop game concept that could be finished within the tight deadline of a game jam.",
      solution:
        "With a team of 5, designed the full game foundation: core game loop, main mechanics, character abilities, win/lose conditions, moodboard, and level design.",
      result: "Published a playable desktop build on Itch.io for the Arkavidia 11.0 Game Jam.",
      demoUrl: "https://hiraezwetta.itch.io/dinoworldapocalypse",
      demoLabel: "Play on Itch.io",
      image: "/images/projects/dino-apocalypse/cover.webp",
      gallery: [
        "/images/projects/dino-apocalypse/cover.webp",
        "/images/projects/dino-apocalypse/02.webp",
        "/images/projects/dino-apocalypse/03.webp",
        "/images/projects/dino-apocalypse/01.webp",
        "/images/projects/dino-apocalypse/04.webp",
      ],
      imageFit: "cover",
      highlight: "Game Jam · Itch.io",
    },
    {
      id: "explore-borobudur",
      name: "Explore Borobudur",
      category: "UI/UX",
      period: "Oct 2025",
      organization: "Venture Pingfest 2025 (UNS)",
      role: "UI/UX Designer",
      tagline: "A heritage tourism app concept with real-time landmark scanning at Borobudur Temple.",
      techStack: ["Figma", "Prototyping", "User Flow"],
      problem:
        "Visitors at Borobudur often struggle to access contextual historical information about artifacts and reliefs on site.",
      solution:
        "In a team of 3, designed the concept and interactive Figma prototype featuring a real-time landmark-scanning camera interface and easy-to-access artifact information pages.",
      result: "Top 10 Finalist in the UI/UX category of the national Venture Pingfest 2025 competition (BEM FATISDA UNS).",
      figmaUrl:
        "https://www.figma.com/design/Ymu3CMifEMdpKZpYpol8lF/Explore-Borobudur?node-id=0-1&p=f&t=zpeRyudJo0ZbjbPU-0",
      image: "/images/projects/explore-borobudur/04.webp",
      previewImages: [
        "/images/projects/explore-borobudur/02.webp",
        "/images/projects/explore-borobudur/04.webp",
        "/images/projects/explore-borobudur/03.webp",
      ],
      gallery: [
        "/images/projects/explore-borobudur/01.webp",
        "/images/projects/explore-borobudur/02.webp",
        "/images/projects/explore-borobudur/04.webp",
        "/images/projects/explore-borobudur/03.webp",
        "/images/projects/explore-borobudur/05.webp",
      ],
      imageFit: "contain",
      highlight: "Top 10 Finalist",
    },
    {
      id: "ayam-kabogor",
      name: "Ayam Kabogor",
      category: "UI/UX",
      period: "Aug 2025 – Nov 2025",
      organization: "IPB University",
      role: "UI/UX Designer",
      tagline: "UI/UX design of a custom e-commerce website for a premium chicken catering service in Bogor.",
      techStack: ["Figma", "UI/UX Design"],
      problem:
        "Customers needed a simpler way to browse menus and order catering packages than ordering manually via chat.",
      solution:
        "Designed the UI/UX in Figma for the Ayam Kabogor e-commerce website to streamline menu browsing and the online catering ordering flow.",
      figmaUrl:
        "https://www.figma.com/design/EefMmo4wZs3ywIHuVwJBDw/Wireframe-PJBL-Ayam-Kabogor-Kelompok-7-A2?node-id=39-3",
      image: "/images/projects/ayam-kabogor/cover.webp",
      gallery: [
        "/images/projects/ayam-kabogor/01-homepage.webp",
        "/images/projects/ayam-kabogor/02-about.webp",
        "/images/projects/ayam-kabogor/03-reviews.webp",
        "/images/projects/ayam-kabogor/04-cart.webp",
      ],
      imageFit: "cover",
      scrollableGallery: true,
    },
    {
      id: "mpkmb-store",
      name: "MPKMB SV Store",
      category: "UI/UX",
      period: "Jan 2025 – Aug 2025",
      organization: "IPB University",
      role: "UI/UX & Visual Designer",
      tagline: "E-commerce UI/UX concept and connected Instagram visual campaign for MPKMB 62 SV IPB merchandise.",
      techStack: ["Figma", "UI/UX Design", "Visual Branding"],
      problem:
        "Ordering official orientation merchandise needed both an engaging Instagram promotional presence and a centralized online store catalog for new students.",
      solution:
        "Designed the UI/UX of the MPKMB 62 SV IPB merchandise e-commerce website in Figma alongside connected puzzle-grid Instagram visuals for product launches and pre-orders.",
      demoUrl: "https://www.instagram.com/mpkmbsv.store/",
      demoLabel: "View Instagram",
      figmaUrl:
        "https://www.figma.com/design/AxRLUwXMdN389uSiIxZ06f/PERWEB-MPKMB-STORE?node-id=0-1&p=f&t=BIZzYDj17RWzf7qR-0",
      image: "/images/projects/mpkmb-store/cover.webp",
      gallery: [
        "/images/projects/mpkmb-store/01.webp",
        "/images/projects/mpkmb-store/02.webp",
        "/images/projects/mpkmb-store/cover.webp",
      ],
      imageFit: "cover",
    },
  ] as ProjectItem[],

  experiences: [
    {
      id: "bem-sv-ipb",
      organization: "BEM SV IPB",
      role: "Head of Business and Relationship Bureau",
      period: "Dec 2025 – Nov 2026",
      category: "Organization",
      summary:
        "Led the business and partnership bureau, focusing on team management, program execution, and the organization's financial independence.",
      bullets: [
        "Managed a team of 16 active staff members.",
        "Oversaw 7 work programs as a steering committee member.",
        "Generated over IDR 9,000,000 in one year through merchandise sales, procurement, and BEMCo (the organization's store).",
      ],
      metric: "> IDR 9M Revenue / Year",
    },
    {
      id: "tedx-ipb",
      organization: "TEDxIPB 2025",
      role: "Staff of PLP — Decoration Subdivision",
      period: "May 2026 – Dec 2026",
      category: "Committee",
      summary: "Contributed to stage visual design, physical prop production, and backstage coordination during the event.",
      bullets: [
        "Designed and planned the stage decoration concept.",
        "Collaborated with a 12-person team to build physical props and install decorations across the venue.",
        "Served as a backstage stagehand coordinating stage props during live sessions.",
      ],
      metric: "12-Person Production Team",
    },
    {
      id: "mpkmb-fundraising",
      organization: "MPKMB SV IPB 62",
      role: "Staff of Fundraising — Business Fund Subdivision",
      period: "Mar 2025 – Aug 2025",
      category: "Committee",
      summary: "Combined product illustration, social media marketing design, and official merchandise sales.",
      bullets: [
        "Conceptualized, illustrated, and sketched official merchandise with the Graphic Creative subdivision.",
        "Designed Instagram feed content (promotional & non-promotional) and marketing visuals for the fundraising division.",
        "Sold more than 200 orders within one month.",
      ],
      metric: "200+ Orders in 1 Month",
    },
    {
      id: "gemini-cert",
      organization: "Google for Education",
      role: "Gemini Certified — University",
      period: "Sep 2026",
      category: "Certification",
      summary: "Official university-level certification from Google for Education on using Gemini AI.",
      bullets: ["Issued by Google for Education in September 2026."],
      metric: "Certified Sep 2026",
    },
    {
      id: "pingfest-finalist",
      organization: "BEM FATISDA — Universitas Sebelas Maret (UNS)",
      role: "Pingfest 2025 UI/UX Top 10 Finalist",
      period: "Oct 2025",
      category: "Achievement",
      summary: "Top 10 finalist in the UI/UX Design category of the national Pingfest 2025 technology competition.",
      bullets: ["Entry: Explore Borobudur — a heritage tourism app with real-time landmark scanning."],
      metric: "National Top 10 Finalist",
    },
  ] as ExperienceItem[],

  gallery: [
    {
      id: "trpl-cohort",
      src: "/images/gallery/01.webp",
      alt: "Software Engineering Technology cohort at IPB University",
      orientation: "landscape",
      objectPosition: "center 32%",
    },
    {
      id: "campus-team-trophy",
      src: "/images/gallery/02.webp",
      alt: "Team celebration at IPB University",
      orientation: "landscape",
      objectPosition: "center 30%",
    },
    {
      id: "gazebo-portrait",
      src: "/images/gallery/07.webp",
      alt: "Risha portrait at wooden gazebo",
      orientation: "landscape",
      objectPosition: "center 35%",
    },
    {
      id: "childhood-snapshot",
      src: "/images/gallery/06.webp",
      alt: "Childhood throwback photo",
      orientation: "landscape",
      objectPosition: "center 45%",
    },
    {
      id: "bem-sv-team",
      src: "/images/gallery/03.webp",
      alt: "BEM SV IPB team",
      orientation: "portrait",
      objectPosition: "center 35%",
    },
    {
      id: "mpkmb-pendanaan",
      src: "/images/gallery/04.webp",
      alt: "MPKMB SV IPB 62 Fundraising team",
      orientation: "portrait",
      objectPosition: "center 24%",
    },
    {
      id: "college-friends",
      src: "/images/gallery/05.webp",
      alt: "Studio snapshot with friends",
      orientation: "portrait",
      objectPosition: "center 22%",
    },
  ] as GalleryItem[],
};
