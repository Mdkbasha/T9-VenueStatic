export interface Venue {
  id: string;
  title: string;
  location: string;
  price: number;
  priceUnit: string;
  rating: number;
  reviewCount: number;
  capacity: number;
  images: string[];
  amenities: string[];
  host: {
    name: string;
    avatar: string;
    isSuperhost: boolean;
    verified: boolean;
    responseRate: number;
    joinedDate: string;
  };
  features: {
    squareFeet: number;
    ceilingHeight: string;
    naturalLight: boolean;
    parkingSpots: number;
    wheelchairAccessible: boolean;
    loadingDock: boolean;
    soundproofing: boolean;
    climateControl: boolean;
  };
  tags: string[];
  instantBook: boolean;
  selfCheckIn: boolean;
  allowsPets: boolean;
  allowsSmoking: boolean;
  allowsCatering: boolean;
  allowsAlcohol: boolean;
}

export interface Category {
  icon: React.ReactNode;
  name: string;
  description: string;
  color: string;
  bgColor: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  content: string;
  rating: number;
  venueName: string;
  date: string;
}

export interface City {
  name: string;
  image: string;
  venues: number;
  trending: boolean;
}

export interface Collection {
  id: string;
  title: string;
  description: string;
  image: string;
  venueCount: number;
}

export interface Notification {
  id: number;
  message: string;
  read: boolean;
}