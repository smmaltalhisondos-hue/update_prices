export interface PackageFeature {
  label: string;
  detail?: string;
}

export interface PricingPackage {
  id: string;
  number: string;
  name: string;
  price: string;
  currency: string;
  period: string;
  bestFor: string;
  goal: string;
  features: PackageFeature[];
  isPopular?: boolean;
  theme: 'beige' | 'green' | 'black';
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}