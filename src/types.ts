export interface CaseStudy {
  id: string;
  title: string;
  tagline: string;
  category: 'STOMP & Medication' | 'Community & Leisure' | 'Communication & Voice' | 'Cultural Identity & Family';
  initials: string;
  heroImage: string;
  problem: {
    summary: string;
    details: string[];
  };
  solution: {
    summary: string;
    details: string[];
    multidisciplinaryTeam: string[];
  };
  results: {
    summary: string;
    keyOutcomes: string[];
    quote?: {
      text: string;
      author: string;
      role: string;
    };
  };
}

export interface Testimonial {
  id: string;
  quote: string;
  author: string;
  role: string;
  category: 'Person We Support' | 'Family Member' | 'Care Staff';
  verifiedSource: string;
  rating: number;
}

export interface ServiceItem {
  id: string;
  title: string;
  shortDesc: string;
  fullDesc: string;
  features: string[];
  iconName: string;
  suitableFor: string;
}

export interface QAStat {
  metric: string;
  value: string;
  subtext: string;
  source: string;
}
