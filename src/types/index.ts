export interface QuoteFormData {
  name: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  propertyType: string;
  serviceNeeded: string;
  message?: string;
  honeypot?: string;
  turnstileToken?: string;
}

export interface NavLink {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
}

export interface ServiceArea {
  slug: string;
  city: string;
  state: string;
  description: string;
  nearby: readonly string[];
}

export interface Testimonial {
  name: string;
  city: string;
  rating: number;
  text: string;
  source: string;
}
