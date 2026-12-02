export interface ResumeEducation {
  institution: string;
  location: string;
  degree: string;
  period: string;
  status: string;
  highlights: string[];
  coursework: string[];
}

export interface ResumeSkillGroup {
  category: string;
  items: string[];
}

export interface ResumeProject {
  name: string;
  type: string;
  technologies: string[];
  links?: { label: string; url: string }[];
  bullets: string[];
}

export interface ResumeExperience {
  role: string;
  organization: string;
  period: string;
  link?: { label: string; url: string };
  bullets: string[];
}

export interface ResumeData {
  name: string;
  tagline: string;
  location: string;
  phone: string;
  email: string;
  links: {
    linkedin: { label: string; url: string };
    github: { label: string; url: string };
    portfolio: { label: string; url: string };
  };
  summary: string;
  education: ResumeEducation[];
  skills: ResumeSkillGroup[];
  projects: ResumeProject[];
  experience: ResumeExperience[];
  certificationsAndAchievements: string[];
  languages: string[];
}

export const resumeData: ResumeData = {
  name: "Mohammad Rihan MR",
  tagline: "B.E. Artificial Intelligence & Machine Learning Student",
  location: "Moodbidri, Karnataka",
  phone: "+91 8217435684",
  email: "rihanatwork26@gmail.com",
  links: {
    linkedin: {
      label: "linkedin.com/in/mohammad-rihan-m-r",
      url: "https://www.linkedin.com/in/mohammad-rihan-m-r",
    },
    github: {
      label: "github.com/rihan-mdk",
      url: "https://github.com/rihan-mdk",
    },
    portfolio: {
      label: "rihan-s-portfolio.vercel.app",
      url: "https://rihan-s-portfolio.vercel.app",
    },
  },
  summary:
    "Third-year B.E. Artificial Intelligence and Machine Learning student (1st Rank in 2nd Year Academics) targeting AI/ML and Web Development internships. Experienced in fine-tuning pretrained OCR transformer models, building full-stack web applications using modern AI-assisted workflows, delivering client websites, and teaching C programming fundamentals to junior students.",
  education: [
    {
      institution: "Yenepoya Institute of Technology",
      location: "Moodbidri, Karnataka",
      degree: "Bachelor of Engineering (B.E.) in Artificial Intelligence & Machine Learning",
      period: "Expected 2028",
      status: "3rd Year / 5th Semester",
      highlights: ["Secured 1st Rank in 2nd Year Academics"],
      coursework: [
        "Database Management Systems (DBMS)",
        "Python Programming",
        "Operating Systems (OS)",
      ],
    },
  ],
  skills: [
    {
      category: "Web Development",
      items: ["HTML", "CSS", "Next.js", "TypeScript", "Tailwind CSS"],
    },
    {
      category: "Programming Languages",
      items: ["Python (Basic)", "C (Basic)"],
    },
    {
      category: "Databases & Backend",
      items: ["SQL", "Supabase"],
    },
    {
      category: "Tools & Design",
      items: ["Antigravity", "GitHub", "Vercel", "Figma", "Canva", "Microsoft Excel"],
    },
    {
      category: "AI & Workflow",
      items: [
        "Pretrained Transformer Fine-Tuning (TrOCR)",
        "AI-Assisted Web & UI Development",
        "Prompt Engineering",
      ],
    },
  ],
  projects: [
    {
      name: "InkRead",
      type: "Individual Project",
      technologies: ["TrOCR", "Python", "OCR", "Web Interface"],
      links: [
        { label: "GitHub", url: "https://github.com/rihan-mdk/InkRead" },
      ],
      bullets: [
        "Fine-tuned a pretrained TrOCR (Transformer Optical Character Recognition) model to convert handwritten text images into structured digital text.",
        "Built an end-to-end handwriting recognition workflow integrating image preprocessing and a web-based user interface.",
      ],
    },
    {
      name: "Seoul Minimalist",
      type: "Individual Full-Stack Project",
      technologies: ["Google Antigravity", "Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
      links: [
        { label: "Live", url: "https://seoul-minimalist.vercel.app" },
        { label: "GitHub", url: "https://github.com/rihan-mdk/seoul" },
      ],
      bullets: [
        "Designed and developed a full-stack e-commerce storefront in Google Antigravity for a Korean minimal jewellery brand.",
        "Implemented responsive product showcases, minimalist UI layouts, and an interactive shopping cart workflow deployed on Vercel.",
      ],
    },
    {
      name: "EduTimes",
      type: "Individual Project",
      technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
      links: [
        { label: "Live", url: "https://edu-times.vercel.app" },
        { label: "GitHub", url: "https://github.com/rihan-mdk/EduTimes" },
      ],
      bullets: [
        "Developed an academic timetable generation and clash-detection web application to help reduce scheduling conflicts across departments, faculty, and classrooms.",
        "Structured clean schedule views for organizing institutional time blocks and resource allocations.",
      ],
    },
    {
      name: "FarmerMitra",
      type: "Team Hackathon Project (Frontend)",
      technologies: ["HTML", "CSS", "React", "Tailwind CSS"],
      links: [
        { label: "GitHub", url: "https://github.com/mrtechniques/FarmerMitra" },
      ],
      bullets: [
        "Built the responsive frontend interface for an AI-powered crop disease diagnostic assistant during a national-level hackathon.",
        "Designed intuitive image upload and result-display workflows to present plant disease classification and treatment guidance clearly.",
      ],
    },
    {
      name: "Timetable UI",
      type: "Individual Project",
      technologies: ["HTML5", "CSS3", "CSS Grid", "Flexbox"],
      bullets: [
        "Created a pastel-themed academic schedule interface using semantic HTML and modern CSS Grid without external frameworks.",
        "Applied micro-typography, spatial balance, and CSS hover transitions to improve readability of tabular schedule data.",
      ],
    },
  ],
  experience: [
    {
      role: "Freelance Web Developer",
      organization: "Neels Designer Studio (Client Project)",
      period: "Client Delivery",
      link: { label: "neels-designer-studio.vercel.app", url: "https://neels-designer-studio.vercel.app" },
      bullets: [
        "Designed and delivered a custom web presence and consultation booking experience for an independent fashion design studio.",
        "Implemented editorial lookbook layouts, smooth transitions, and responsive views deployed on Vercel.",
      ],
    },
    {
      role: "Founder & Full-Stack Builder",
      organization: "Seoul Minimalist",
      period: "2026 – Present",
      link: { label: "seoul-minimalist.vercel.app", url: "https://seoul-minimalist.vercel.app" },
      bullets: [
        "Founded and manage an independent minimal jewellery brand, overseeing full-stack web development, visual identity, and digital product presentation.",
      ],
    },
    {
      role: "Peer Technical Instructor",
      organization: "C Programming Training Sessions",
      period: "Student Mentorship",
      bullets: [
        "Conducted hands-on training sessions for junior students covering C programming fundamentals, strengthening technical communication and mentoring skills.",
      ],
    },
  ],
  certificationsAndAchievements: [
    "1st Rank in 2nd Year Academics — B.E. Artificial Intelligence & Machine Learning, Yenepoya Institute of Technology",
    "24-Hour National Level Hackathon (Matrix Fusion) — Participant",
    "Startup Pitch (Soul Nest) — Presented original startup concept and received jury feedback on product differentiation",
    "Guide to Vibe Coding — Certification",
    "Be10x — Presentation & Web Development Certification",
  ],
  languages: [
    "English",
    "Hindi",
    "Kannada",
    "Malayalam",
    "Urdu",
    "Tamil (Intermediate)",
  ],
};
