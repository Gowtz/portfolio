export type Media = {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  type?: "image" | "video";
  caption?: string;
};

export type Profile = {
  name: string;
  role: string;
  tagline: string;
  shortBio: string;
  longBio: string;
  location: string;
  status: string;
  email: string;
  social: {
    github: string;
    linkedin: string;
    twitter?: string;
  };
  resumeUrl: string;
};

export type CapabilityCategory =
  | "FRONTEND"
  | "MOBILE"
  | "BACKEND"
  | "DATABASES"
  | "INFRASTRUCTURE"
  | "AI"
  | "HARDWARE";

export type Capability = {
  id: string;
  number: string;
  title: string;
  category: CapabilityCategory;
  description: string;
  skills: string[];
};

export type Experience = {
  id: string;
  company: string;
  role: string;
  startDate: string;
  endDate?: string;
  current?: boolean;
  location?: string;
  description: string;
  responsibilities: string[];
  technologies: string[];
};

export type CaseStudySection = {
  title: string;
  subtitle?: string;
  content: string;
  codeSnippet?: {
    language: string;
    code: string;
    filename?: string;
  };
  highlights?: string[];
  image?: Media;
};

export type CaseStudy = {
  problem?: string;
  idea?: string;
  built?: string;
  architecture?: string;
  challenges?: string[];
  results?: string;
  sections?: CaseStudySection[];
};

export type Project = {
  id: string;
  slug: string;
  number: string;
  title: string;
  category: string;
  shortDescription: string;
  description: string;
  featured: boolean;
  year?: string;
  technologies: string[];
  images: Media[];
  links: {
    live?: string;
    github?: string;
  };
  caseStudy?: CaseStudy;
  content?: string;
  status?: "completed" | "in-progress" | "experiment";
  role?: string;
};

export type Interest = {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  details: string[];
  tags: string[];
  image?: Media;
};

export type Exploration = {
  title: string;
  description?: string;
  status?: "learning" | "building" | "experimenting";
  category?: string;
};

export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  publishedAt: string;
  updatedAt?: string;
  readingTime?: string;
  category: string;
  tags: string[];
  coverImage?: Media;
  content: string;
  featured?: boolean;
  draft?: boolean;
};

export type NavigationItem = {
  label: string;
  href: string;
  external?: boolean;
};
