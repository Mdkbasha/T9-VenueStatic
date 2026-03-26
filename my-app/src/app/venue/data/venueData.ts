import React from 'react';
import {
  Camera,
  Mic,
  Briefcase,
  PartyPopper,
  GraduationCap,
  Building2,
  Film,
  Utensils,
  Palette,
  Music,
  Theater,
  GlassWater,
} from 'lucide-react';
import { Venue, Category, Testimonial, City, Collection } from '../types/venue';

export const venues: Venue[] = [
  {
    id: '1',
    title: 'The Penthouse Loft with Panoramic Views',
    location: 'SoHo, New York',
    price: 350,
    priceUnit: 'hour',
    rating: 4.98,
    reviewCount: 256,
    capacity: 80,
    images: [
      'https://images.unsplash.com/photo-1497366754035-f200968a6e72?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1497366811353-6870744d04b2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    ],
    amenities: ['wifi', 'projector', 'kitchen', 'parking', 'sound-system', 'bar', 'outdoor', 'catering'],
    host: {
      name: 'Sarah Chen',
      avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
      isSuperhost: true,
      verified: true,
      responseRate: 98,
      joinedDate: '2019'
    },
    features: {
      squareFeet: 2500,
      ceilingHeight: '14ft',
      naturalLight: true,
      parkingSpots: 4,
      wheelchairAccessible: true,
      loadingDock: true,
      soundproofing: true,
      climateControl: true
    },
    tags: ['luxury', 'views', 'photoshoot', 'events'],
    instantBook: true,
    selfCheckIn: true,
    allowsPets: false,
    allowsSmoking: false,
    allowsCatering: true,
    allowsAlcohol: true
  },
  {
    id: '2',
    title: 'Rooftop Oasis with City Skyline',
    location: 'Williamsburg, Brooklyn',
    price: 425,
    priceUnit: 'hour',
    rating: 4.95,
    reviewCount: 189,
    capacity: 120,
    images: [
      'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'
    ],
    amenities: ['wifi', 'outdoor', 'bar', 'sound-system', 'heating', 'lighting'],
    host: {
      name: 'Michael Torres',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
      isSuperhost: true,
      verified: true,
      responseRate: 95,
      joinedDate: '2020'
    },
    features: {
      squareFeet: 1800,
      ceilingHeight: 'Open',
      naturalLight: true,
      parkingSpots: 0,
      wheelchairAccessible: false,
      loadingDock: false,
      soundproofing: false,
      climateControl: true
    },
    tags: ['rooftop', 'outdoor', 'sunset', 'cocktails'],
    instantBook: true,
    selfCheckIn: true,
    allowsPets: true,
    allowsSmoking: true,
    allowsCatering: true,
    allowsAlcohol: true
  },
  {
    id: '3',
    title: 'Industrial Photography Studio with Cyclorama Wall',
    location: 'Arts District, Los Angeles',
    price: 175,
    priceUnit: 'hour',
    rating: 4.99,
    reviewCount: 312,
    capacity: 25,
    images: [
      'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'
    ],
    amenities: ['wifi', 'lighting', 'backdrops', 'dressing-room', 'equipment', 'editing-suite'],
    host: {
      name: 'Alex Rivera',
      avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
      isSuperhost: false,
      verified: true,
      responseRate: 100,
      joinedDate: '2021'
    },
    features: {
      squareFeet: 3200,
      ceilingHeight: '20ft',
      naturalLight: true,
      parkingSpots: 6,
      wheelchairAccessible: true,
      loadingDock: true,
      soundproofing: true,
      climateControl: true
    },
    tags: ['studio', 'photography', 'production', 'creative'],
    instantBook: true,
    selfCheckIn: true,
    allowsPets: false,
    allowsSmoking: false,
    allowsCatering: false,
    allowsAlcohol: false
  },
  {
    id: '4',
    title: 'Historic Ballroom with Crystal Chandeliers',
    location: 'The Mission, San Francisco',
    price: 550,
    priceUnit: 'hour',
    rating: 4.97,
    reviewCount: 98,
    capacity: 250,
    images: [
      'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'
    ],
    amenities: ['wifi', 'sound-system', 'stage', 'bar', 'catering-kitchen', 'dance-floor', 'valet'],
    host: {
      name: 'Emma Watson',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
      isSuperhost: true,
      verified: true,
      responseRate: 97,
      joinedDate: '2018'
    },
    features: {
      squareFeet: 4500,
      ceilingHeight: '25ft',
      naturalLight: false,
      parkingSpots: 20,
      wheelchairAccessible: true,
      loadingDock: true,
      soundproofing: true,
      climateControl: true
    },
    tags: ['wedding', 'gala', 'corporate', 'historic'],
    instantBook: false,
    selfCheckIn: false,
    allowsPets: false,
    allowsSmoking: false,
    allowsCatering: true,
    allowsAlcohol: true
  },
  {
    id: '5',
    title: 'Minimalist Art Gallery & Event Space',
    location: 'Chelsea, New York',
    price: 280,
    priceUnit: 'hour',
    rating: 4.94,
    reviewCount: 167,
    capacity: 60,
    images: [
      'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'
    ],
    amenities: ['wifi', 'gallery-lighting', 'projector', 'wine-fridge', 'curator', 'art-walls'],
    host: {
      name: 'James Wilson',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
      isSuperhost: true,
      verified: true,
      responseRate: 99,
      joinedDate: '2020'
    },
    features: {
      squareFeet: 1800,
      ceilingHeight: '12ft',
      naturalLight: true,
      parkingSpots: 2,
      wheelchairAccessible: true,
      loadingDock: false,
      soundproofing: true,
      climateControl: true
    },
    tags: ['art', 'exhibition', 'cocktail', 'networking'],
    instantBook: true,
    selfCheckIn: true,
    allowsPets: false,
    allowsSmoking: false,
    allowsCatering: true,
    allowsAlcohol: true
  },
  {
    id: '6',
    title: 'Recording Studio with Live Room',
    location: 'Nashville, Tennessee',
    price: 95,
    priceUnit: 'hour',
    rating: 4.96,
    reviewCount: 203,
    capacity: 15,
    images: [
      'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'
    ],
    amenities: ['wifi', 'pro-audio', 'instruments', 'isolation-booth', 'mixing-board', 'vocal-booth'],
    host: {
      name: 'Marcus King',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
      isSuperhost: true,
      verified: true,
      responseRate: 100,
      joinedDate: '2019'
    },
    features: {
      squareFeet: 800,
      ceilingHeight: '10ft',
      naturalLight: false,
      parkingSpots: 4,
      wheelchairAccessible: false,
      loadingDock: false,
      soundproofing: true,
      climateControl: true
    },
    tags: ['music', 'recording', 'podcast', 'rehearsal'],
    instantBook: true,
    selfCheckIn: true,
    allowsPets: false,
    allowsSmoking: false,
    allowsCatering: false,
    allowsAlcohol: false
  }
];

export const categories: Category[] = [
  { 
    icon: React.createElement(Camera, { size: 28 }), 
    name: 'Photoshoot', 
    description: 'Natural light studios & creative spaces',
    color: 'text-purple-600',
    bgColor: 'bg-purple-50'
  },
  { 
    icon: React.createElement(Mic, { size: 28 }), 
    name: 'Podcast', 
    description: 'Sound-treated rooms & equipment',
    color: 'text-blue-600',
    bgColor: 'bg-blue-50'
  },
  { 
    icon: React.createElement(Briefcase, { size: 28 }), 
    name: 'Meeting', 
    description: 'Professional conference rooms',
    color: 'text-green-600',
    bgColor: 'bg-green-50'
  },
  { 
    icon: React.createElement(PartyPopper, { size: 28 }), 
    name: 'Party', 
    description: 'Celebration & social gatherings',
    color: 'text-pink-600',
    bgColor: 'bg-pink-50'
  },
  { 
    icon: React.createElement(GraduationCap, { size: 28 }), 
    name: 'Workshop', 
    description: 'Learning & creative classes',
    color: 'text-orange-600',
    bgColor: 'bg-orange-50'
  },
  { 
    icon: React.createElement(Building2, { size: 28 }), 
    name: 'Corporate', 
    description: 'Off-sites & team building',
    color: 'text-indigo-600',
    bgColor: 'bg-indigo-50'
  },
  { 
    icon: React.createElement(Film, { size: 28 }), 
    name: 'Film', 
    description: 'Production & video shoots',
    color: 'text-red-600',
    bgColor: 'bg-red-50'
  },
  { 
    icon: React.createElement(Utensils, { size: 28 }), 
    name: 'Dining', 
    description: 'Private chef experiences',
    color: 'text-yellow-600',
    bgColor: 'bg-yellow-50'
  },
  { 
    icon: React.createElement(Palette, { size: 28 }), 
    name: 'Art', 
    description: 'Gallery & exhibition spaces',
    color: 'text-cyan-600',
    bgColor: 'bg-cyan-50'
  },
  { 
    icon: React.createElement(Music, { size: 28 }), 
    name: 'Concert', 
    description: 'Live music & performances',
    color: 'text-rose-600',
    bgColor: 'bg-rose-50'
  },
  { 
    icon: React.createElement(Theater, { size: 28 }), 
    name: 'Theater', 
    description: 'Stage & performing arts',
    color: 'text-amber-600',
    bgColor: 'bg-amber-50'
  },
  { 
    icon: React.createElement(GlassWater, { size: 28 }), 
    name: 'Cocktail', 
    description: 'Bars & lounge spaces',
    color: 'text-emerald-600',
    bgColor: 'bg-emerald-50'
  }
];

export const testimonials: Testimonial[] = [
  {
    id: '1',
    name: 'Jessica Martinez',
    role: 'Event Planner',
    avatar: 'https://images.unsplash.com/photo-1559893088-c0787ebfc084?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w0NTYwODZ8MHwxfHNlYXJjaHwxMnx8bWVufGVufDF8fHx8MTc3MjcxMTQxNnww&ixlib=rb-4.1.0&q=80&w=1080',
    content: 'The penthouse loft was absolutely stunning! Perfect for our product launch. The natural light and views were incredible, and the host provided exceptional support throughout.',
    rating: 5,
    venueName: 'The Penthouse Loft',
    date: '2 weeks ago'
  },
  {
    id: '2',
    name: 'David Kim',
    role: 'Photographer',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
    content: 'Best photography studio I\'ve booked! The cyclorama wall is perfect, and the equipment provided saved us from bringing our own. Already planning my next shoot here.',
    rating: 5,
    venueName: 'Industrial Photography Studio',
    date: '1 week ago'
  },
  {
    id: '3',
    name: 'Rachel Thompson',
    role: 'Producer',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
    content: 'The recording studio exceeded our expectations. The live room has amazing acoustics, and the engineer was super helpful. Will definitely be back!',
    rating: 5,
    venueName: 'Recording Studio',
    date: '3 days ago'
  }
];

export const cities: City[] = [
  { 
    name: 'New York', 
    image: 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', 
    venues: 1250, 
    trending: true 
  },
  { 
    name: 'Los Angeles', 
    image: 'https://images.unsplash.com/photo-1639164510693-ee574a33362a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w0NTYwODZ8MHwxfHNlYXJjaHw5fHxsb3MlMjBhbmdlbHxlbnwxfHx8fDE3NzI3MTA5MDB8MA&ixlib=rb-4.1.0&q=80&w=1080', 
    venues: 980, 
    trending: true 
  },
  { 
    name: 'Chicago', 
    image: 'https://images.unsplash.com/photo-1494522855154-9297ac14b55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', 
    venues: 750, 
    trending: false 
  },
  { 
    name: 'San Francisco', 
    image: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', 
    venues: 620, 
    trending: true 
  },
  { 
    name: 'Miami', 
    image: 'https://images.unsplash.com/photo-1506966953602-c20cc11f75e3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', 
    venues: 540, 
    trending: true 
  },
  { 
    name: 'Austin', 
    image: 'https://images.unsplash.com/photo-1531218150217-54595bc2b934?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', 
    venues: 480, 
    trending: true 
  },
  { 
    name: 'Seattle', 
    image: 'https://images.unsplash.com/photo-1502175353174-a7a70e73b362?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', 
    venues: 420, 
    trending: false 
  },
  { 
    name: 'Boston', 
    image: 'https://images.unsplash.com/photo-1683527610794-1e7930de16bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w0NTYwODZ8MHwxfHNlYXJjaHwxMXx8bG9zJTIwYW5nZWx8ZW58MXx8fHwxNzcyNzEwOTAwfDA&ixlib=rb-4.1.0&q=80&w=1080', 
    venues: 390, 
    trending: false 
  },
  { 
    name: 'Denver', 
    image: 'https://images.unsplash.com/photo-1639164507206-91fe76f7cf7c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w0NTYwODZ8MHwxfHNlYXJjaHwxMnx8bG9zJTIwYW5nZWx8ZW58MXx8fHwxNzcyNzEwOTAwfDA&ixlib=rb-4.1.0&q=80&w=1080', 
    venues: 350, 
    trending: true 
  },
  { 
    name: 'Nashville', 
    image: 'https://images.unsplash.com/photo-1556033681-83abea291a96?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w0NTYwODZ8MHwxfHNlYXJjaHwxfHxOYXNodmlsbGV8ZW58MXx8fHwxNzcyNzExMjUxfDA&ixlib=rb-4.1.0&q=80&w=1080', 
    venues: 320, 
    trending: true 
  },
  { 
    name: 'Portland', 
    image: 'https://images.unsplash.com/photo-1748372755407-a3abb0f6f50a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w0NTYwODZ8MHwxfHNlYXJjaHwyMHx8TmFzaHZpbGxlfGVufDF8fHx8MTc3MjcxMTI1MXww&ixlib=rb-4.1.0&q=80&w=1080', 
    venues: 290, 
    trending: false 
  },
  { 
    name: 'San Diego', 
    image: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', 
    venues: 280, 
    trending: true 
  }
];

export const collections: Collection[] = [
  {
    id: '1',
    title: 'Perfect for Photos',
    description: 'Spaces with amazing natural light',
    image: 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    venueCount: 245
  },
  {
    id: '2',
    title: 'Rooftop Views',
    description: 'Take in the city skyline',
    image: 'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    venueCount: 128
  },
  {
    id: '3',
    title: 'Historic Charm',
    description: 'Venues with character',
    image: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    venueCount: 189
  },
  {
    id: '4',
    title: 'Creative Studios',
    description: 'For artists and makers',
    image: 'https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    venueCount: 312
  }
];