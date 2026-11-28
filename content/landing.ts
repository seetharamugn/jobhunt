/**
 * All landing page copy lives here so sections stay presentational and
 * later phases can swap these arrays for API data.
 *
 * Jobhunt is a small side project that helps job hunters find open roles
 * and apply with less effort.
 */

export const brand = {
  name: "Jobhunt",
  tagline: "Job search ends. New role begins!",
  description:
    "Jobhunt brings open roles into one search and helps you apply with a single profile, so you spend less time hunting and more time interviewing.",
  contactEmail: "hello@example.com", // TODO: real inbox for the project
};

export const nav = {
  links: [
    { label: "Learn", href: "#resources" },
    { label: "FAQ", href: "#faq" },
  ],
  login: { label: "Login", href: "/login" },
  cta: { label: "Get Started", href: "/signup" },
};

export const hero = {
  proof: "Built for people looking for their next role",
  headline: ["Job Search Ends.", "New Role Begins!"],
  subhead: "Find companies that are hiring right now and apply in minutes.",
  cta: { label: "View Roles", href: "/jobs" },
};

export const infoA = {
  headline: "Search Every Board. Apply From One Place.",
  body: "We bring open roles from company career pages and job boards into a single search, so you stop jumping between tabs and start applying.",
  cta: { label: "Start Searching", href: "/jobs" },
};

export const infoB = {
  headline: "Fresh Listings. No Dead Ends.",
  body: "Old and filled roles are cleared out regularly, and every listing links straight to the company's own application page, so your effort goes where it counts.",
  cta: { label: "Get Started", href: "/signup" },
};

export const bento = {
  talent: {
    eyebrow: "Easy Applying",
    title: "One profile for every application you send",
    cta: { label: "Build Profile", href: "/signup" },
    pills: ["Resume", "Apply", "Interview", "Offer"],
  },
  roles: {
    eyebrow: "Top Roles",
    title: "New openings from companies hiring right now.",
    cta: { label: "View Roles", href: "/jobs" },
    chips: [
      "Product Designer",
      "Data Engineer",
      "Security Analyst",
      "iOS Developer",
    ],
  },
};

export type Job = {
  title: string;
  company: string;
  location: string;
  tags: string[];
};

export const featured = {
  headline: "Popular Roles Job Hunters Are Applying To.",
  cta: { label: "See Job Listings", href: "/jobs" },
  jobs: [
    {
      title: "Product Designer",
      company: "Northwind",
      location: "Toronto, hybrid",
      tags: ["Figma", "Research", "Prototyping"],
    },
    {
      title: "Backend Engineer",
      company: "Lumen Labs",
      location: "Remote, Europe",
      tags: ["Go", "PostgreSQL", "AWS"],
    },
  ] satisfies Job[],
};

export const testimonial = {
  headline: "Job hunting, made simpler.",
  // TODO: replace with a real job hunter's words (with their permission) before launch.
  quote:
    "Placeholder quote. Replace this with what an early user says about finding and applying for roles with Jobhunt.",
  attribution: "Early user name, Role they landed",
};

export const productPreview = {
  headline: "Your Next Role Is One Search Away!",
  login: { label: "Login", href: "/login" },
  signup: { label: "Sign Up", href: "/signup" },
};

export type Resource = {
  kind: "video" | "article";
  title: string;
  summary: string;
  duration?: string;
  href: string;
  hue: number; // thumbnail tint, 0 to 360
};

export const resources = {
  headline: "Free Guides To Help You Get Hired",
  cta: { label: "See All Guides", href: "/learn" },
  videos: [
    {
      kind: "video",
      title: "Skills Hiring Teams Are Asking For This Year",
      summary:
        "What showed up most in this year's listings, and how to show those skills on your profile without overselling.",
      duration: "2:10",
      href: "/learn/in-demand-skills",
      hue: 25,
    },
    {
      kind: "video",
      title: "Explaining A Career Break With Confidence",
      summary:
        "A short, honest way to talk about time away from work that interviewers respond well to.",
      duration: "1:05",
      href: "/learn/career-breaks",
      hue: 210,
    },
  ] satisfies Resource[],
  articles: [
    {
      kind: "article",
      title: "Preparing For An Interview In One Evening",
      summary:
        "A checklist for the night before: the company, the role, three stories you can tell, and two questions to ask.",
      href: "/learn/interview-prep",
      hue: 30,
    },
    {
      kind: "article",
      title: "Asking For A Referral Without It Feeling Awkward",
      summary:
        "Who to ask, what to send them, and how to make it easy for them to say yes.",
      href: "/learn/referrals",
      hue: 200,
    },
    {
      kind: "article",
      title: "Editing Your CV For One Specific Role",
      summary:
        "Read the listing twice, then rewrite the top third of your CV. Here is how to decide what stays.",
      href: "/learn/tailor-your-cv",
      hue: 0,
    },
  ] satisfies Resource[],
};

export const faq = {
  headline: "Frequently Asked Questions",
  body: "Have a question or an idea for the project? We would love to hear it.",
  cta: { label: "Send A Message", href: `mailto:${brand.contactEmail}` },
  items: [
    {
      q: "Is Jobhunt free to use?",
      a: "Yes. Searching, saving roles and tracking your applications are all free.",
    },
    {
      q: "Where do the job listings come from?",
      a: "From company career pages and public job boards. Every listing links to the original posting, so you always apply at the source.",
    },
    {
      q: "Do you apply to jobs on my behalf?",
      a: "No. Your saved profile helps you get each application ready faster, then you review and submit it yourself on the company's page.",
    },
    {
      q: "Can I keep track of where I have applied?",
      a: "Yes. Roles you save or apply to land in your tracker, where you can mark them applied, interviewing or closed.",
    },
  ],
};

export const footer = {
  links: [
    { label: "Job Listing", href: "/jobs" },
    { label: "Learn", href: "/learn" },
    { label: "Get Started", href: "/signup" },
    { label: "Send Message", href: `mailto:${brand.contactEmail}` },
  ],
  // TODO: real profile URLs once the accounts exist.
  social: [
    { label: "X", href: "https://x.com/" },
    { label: "LinkedIn", href: "https://www.linkedin.com/" },
    { label: "Instagram", href: "https://www.instagram.com/" },
  ],
};
