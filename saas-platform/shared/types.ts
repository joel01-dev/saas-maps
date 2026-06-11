export interface Location {
  lat: number;
  lng: number;
}

export interface SearchParams {
  location: Location;
  radius: number;
  category?: string;
  scoreThreshold: number;
}

export interface Establishment {
  id: string;
  googlePlaceId: string;
  name: string;
  address: string;
  location: Location;
  phone?: string;
  categories: string[];
  website?: string;
  socialProfiles?: Record<string, string>;
  aiScore?: number;
  verified: boolean;
}

export interface Lead {
  id: string;
  establishmentId: string;
  score: number;
  contactInfo?: Record<string, any>;
  status: 'new' | 'contacted' | 'converted';
}

export interface User {
  id: string;
  email: string;
  name?: string;
  role: 'USER' | 'ADMIN' | 'PARTNER';
}