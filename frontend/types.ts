export interface Service {
  id: string;
  title: string;
  description: string;
  iconName: 'Shirt' | 'Briefcase' | 'Factory';
}

export interface PortfolioItem {
  id: string;
  title: string;
  category: string;
  imageUrl: string;
}

export interface FeatureItem {
  title: string;
  desc: string;
  iconName: 'CheckCircle2' | 'Clock' | 'BadgeDollarSign';
}

export interface StatItem {
  id: string;
  value: string;
  label: string;
}

export interface WorkflowStep {
  id: number;
  title: string;
  desc: string;
  iconName: 'Palette' | 'ClipboardList' | 'Factory' | 'CheckCircle2' | 'Truck';
}

export interface ReviewItem {
  id: number;
  name: string;
  role: string;
  text: string;
  rating: number;
}

export interface SiteContent {
  hero: {
    title: string;
    subtitle: string;
    imageUrl: string;
  };
  stats: StatItem[];
  services: Service[];
  portfolio: PortfolioItem[];
  features: FeatureItem[];
  workflow: WorkflowStep[];
  reviews: ReviewItem[];
  contact: {
    address: string;
    phone: string;
    email: string;
  };
}

export enum AdminView {
  LOGIN,
  DASHBOARD,
  EDITOR
}

export interface EditorProps {
  content: SiteContent;
  onUpdate: (newContent: SiteContent) => void;
  onBack: () => void;
  section: keyof SiteContent | null;
}