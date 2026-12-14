export const siteConfig = {
  name: "Jerry You",
  subtitle: "Computer Science @ University of Guelph",
  email: "mailto:jerryyou04@gmail.com",
  github: "https://github.com/jerryyou04",
  linkedin: "https://linkedin.com/in/jerryyou04",
  resume: "/resume.pdf",
};

export const navigation = [
  { label: "Experience", compactLabel: "Exp.", sectionId: "experience" },
  { label: "Projects", compactLabel: "Projects", sectionId: "projects" },
];

export const socialLinks = [
  {
    label: "GitHub",
    href: siteConfig.github,
    icon: "github",
    newTab: true,
  },
  {
    label: "LinkedIn",
    href: siteConfig.linkedin,
    icon: "linkedin",
    newTab: true,
  },
  {
    label: "Resume",
    href: siteConfig.resume,
    icon: "resume",
    newTab: true,
  },
  {
    label: "Email",
    href: siteConfig.email,
    icon: "email",
    iconOnly: true,
  },
];

export const experiences = [
  {
    company: "Clio",
    role: "Software Engineer Intern",
    dates: "Sep 2026 – Present",
    description: "Billing & Invoicing",
    technologies: [
      "Ruby",
      "Ruby on Rails",
      "MySQL",
      "RSpec",
      "Datadog",
      "AWS",
    ],
    logo: { type: "image", src: "/Clio.png", alt: "Clio logo" },
  },
  {
    company: "TD Bank",
    role: "Software Engineer Intern",
    dates: "Jan 2026 – Aug 2026",
    description: "Enterprise Risk Technology",
    technologies: [
      "Python",
      "Streamlit",
      "ServiceNow",
      "JavaScript",
      "Jest",
      "Git",
    ],
    logo: { type: "image", src: "/TD.png", alt: "TD Bank logo" },
  },
  {
    company: "Johnson Electric",
    role: "Data Engineer Intern",
    dates: "Sep 2024 – Dec 2024",
    description: "Manufacturing Operations Digitization",
    technologies: [
      "Python",
      "Django",
      "PostgreSQL",
      "TimescaleDB",
      "Docker",
      "Grafana",
    ],
    logo: {
      type: "image",
      src: "/JE.png",
      alt: "Johnson Electric logo",
    },
  },
];

// TODO(portfolio-content): Supply these URLs if the project repositories become public.
// They intentionally remain null so the UI never renders a fabricated or broken source link.
export const projectLinkPlaceholders = {
  pcTrackerGitHubUrl: null,
  geoTuringGitHubUrl: null,
};

export const projects = [
  {
    name: "PCTracker",
    description:
      "A PC hardware price-tracking platform that aggregates marketplace listings, records price changes, and helps users compare components while planning builds.",
    technologies: [
      "Python",
      "Django",
      "PostgreSQL",
      "eBay API",
      "Nginx",
      "Gunicorn",
    ],
    githubUrl: projectLinkPlaceholders.pcTrackerGitHubUrl,
    demoUrl: "https://pctracker.ca",
    preview: {
      src: "/PCTracker.png",
      alt: "PCTracker PC build editor with component benchmarks and price history",
    },
  },
  {
    name: "GeoTuring",
    description:
      "A real-time social-deduction game where players chat with a person or AI, then identify their opponent’s location or model family.",
    technologies: [
      "Go",
      "WebSockets",
      "TypeScript",
      "React",
      "PostgreSQL",
      "Redis",
    ],
    githubUrl: projectLinkPlaceholders.geoTuringGitHubUrl,
    demoUrl: "https://geoturing.com",
    preview: {
      src: "/GeoTuring.png",
      alt: "GeoTuring round result with conversation, identity reveal, and map guess",
    },
  },
];
