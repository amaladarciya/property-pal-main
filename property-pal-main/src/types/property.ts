export interface Property {
  id: string;
  title: string;
  description: string;
  price: number;
  priceType: 'sale' | 'rent';
  type: 'house' | 'apartment' | 'villa' | 'penthouse' | 'studio' | 'land';
  status: 'available' | 'pending' | 'sold' | 'rented';
  isPremium: boolean;
  isFeatured: boolean;
  images: string[];
  bedrooms: number;
  bathrooms: number;
  area: number;
  yearBuilt?: number;
  amenities: string[];
  location: {
    address: string;
    city: string;
    state: string;
    country: string;
    zipCode: string;
    lat: number;
    lng: number;
  };
  owner: {
    id: string;
    name: string;
    email: string;
    phone: string;
    avatar?: string;
  };
  createdAt: string;
  updatedAt: string;
}

export interface PropertyFilter {
  search?: string;
  city?: string;
  type?: Property['type'];
  priceType?: Property['priceType'];
  minPrice?: number;
  maxPrice?: number;
  minBedrooms?: number;
  maxBedrooms?: number;
  minArea?: number;
  maxArea?: number;
  isPremium?: boolean;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
  role: 'user' | 'admin';
  createdAt: string;
}
