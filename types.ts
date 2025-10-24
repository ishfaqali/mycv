
export interface PersonalInfo {
  name: string;
  dob: string;
  email: string;
  mobile: string;
  permanentAddress: string;
  mailingAddress: string;
  title: string;
  profilePicture: string;
}

export interface Education {
  years: string;
  institution: string;
  degree: string;
  major: string;
  status: string;
  advisor?: string;
}

export interface Publication {
  authors: string[];
  title: string;
  journal: string;
  year: number;
  details: string;
  doi?: string;
}

export interface Conference {
    authors: string[];
    title: string;
    conference: string;
    year: number;
    details: string;
}

export interface Certification {
  name: string;
  issuer: string;
}

export interface Reference {
  name: string;
  title: string;
  institution: string;
  phone?: string;
  mobile?: string;
  email: string;
}

export interface ResumeData {
  personalInfo: PersonalInfo;
  summary: string;
  professionalAffiliations: string[];
  education: Education[];
  publications: Publication[];
  conference: Conference[];
  certifications: Certification[];
  references: Reference[];
}
