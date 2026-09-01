export type Page = 
  | 'home' 
  | 'solutions' 
  | 'engineering' 
  | 'about' 
  | 'contact';

export type ProjectStatus = 
  | 'CONCEPT' 
  | 'R&D' 
  | 'DEVELOPMENT' 
  | 'PROTOTYPE' 
  | 'COMING SOON';

export interface SolutionItem {
  id: string;
  code?: string;
  title: string;
  subtitle?: string;
  category: string;
  tag?: string;
  shortDescription?: string;
  fullDescription: string;
  iconName: string;
  potentialApplications: string[];
  engineeringConsiderations: string[];
  keyCapabilities?: string[];
  imageUrl: string;
}

export interface IndustryItem {
  id: string;
  name: string;
  tagline: string;
  description: string;
  potentialApplications: string[];
  operationalChallenges: string[];
  relevantTechnologies: string[];
  imageUrl: string;
}

export interface TechnologyPillar {
  id: string;
  name: string;
  category: string;
  description: string;
  iconName: string;
  subsystems: {
    name: string;
    description: string;
  }[];
  engineeringPrinciples: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  status: ProjectStatus;
  statusDescription: string;
  shortDescription: string;
  overview: string;
  industrialChallenge: string;
  engineeringApproach: string;
  systemArchitecture: {
    layer: string;
    components: string[];
  }[];
  technologyStack: string[];
  developmentMilestones: {
    phase: string;
    status: 'COMPLETED' | 'IN_PROGRESS' | 'PLANNED';
    description: string;
  }[];
  targetApplications: string[];
  targetParameters: {
    label: string;
    value: string;
    unit?: string;
  }[];
  nextSteps: string[];
  imageUrl: string;
}

export interface B2BInquiryForm {
  name: string;
  company: string;
  email: string;
  phone: string;
  industry: string;
  solutionInterest: string[];
  requirement: string;
}
