export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  iconName: string;
  tags: string[];
  popular?: boolean;
}

export interface TestimonyItem {
  id: string;
  name: string;
  role: string;
  comment: string;
  avatarSeed: string;
  rating: number;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}
