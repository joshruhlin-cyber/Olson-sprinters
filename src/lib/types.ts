export interface VanListing {
  slug: string;
  name: string;
  year: number;
  model: string;
  price: string;
  status: "Available" | "Sold" | "Reserved";
  summary: string;
  specs: { label: string; value: string }[];
  features: string[];
  images: string[];
}

export interface PastBuild {
  slug: string;
  name: string;
  year: number;
  summary: string;
  highlights: string[];
  images: string[];
}

export interface Review {
  name: string;
  location: string;
  rating: number;
  quote: string;
  van: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface Capability {
  title: string;
  description: string;
  items: string[];
}
