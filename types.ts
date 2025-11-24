export type Language = 'en' | 'fr' | 'de';

export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  imageUrl: string;
}

export interface Experience {
  id: string;
  company: string;
  role: string;
  period: string;
  description: string[];
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  period: string;
  details?: string[];
}

export interface ContentData {
  nav: {
    about: string;
    experience: string;
    projects: string;
    contact: string;
  };
  hero: {
    role: string;
    greeting: string;
    description: string;
    cta: string;
    downloadCv: string;
  };
  about: {
    title: string;
    bio: string;
    skillsTitle: string;
    languagesTitle: string;
    hobbiesTitle: string;
  };
  experience: {
    title: string;
  };
  projects: {
    title: string;
    subtitle: string;
  };
  education: {
    title: string;
  };
  contact: {
    title: string;
    subtitle: string;
    email: string;
    phone: string;
    address: string;
    sendButton: string;
  };
}