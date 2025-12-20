export interface PortfolioData {
  profile: {
    name: string;
    title: string;
    description: string;
    location: string;
    education: string;
    email: string;
    phone: string;
    profileImage: string;
    socialLinks: {
      github: string;
      linkedin: string;
      portfolio: string;
    };
  };
  about: {
    description: string[];
    skills: Array<{
      category: string;
      items: string[];
    }>;
    education: {
      degree: string;
      institution: string;
      period: string;
      gpa: string;
      coursework: string;
    };
  };
  experience: Array<{
    company: string;
    position: string;
    location: string;
    period: string;
    type: string;
    responsibilities: string[];
    technologies: string[];
  }>;
  projects: Array<{
    title: string;
    description: string;
    longDescription: string;
    icon: string;
    color: string;
    images: string[];
    features: string[];
    technologies: string[];
    status: string;
    github: string;
    demo: string;
  }>;
  technologies: Array<{
    name: string;
    icon: string;
  }>;
}
