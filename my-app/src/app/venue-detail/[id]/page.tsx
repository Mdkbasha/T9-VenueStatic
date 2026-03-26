"use client"
import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import {
  Star,
  MapPin,
  Users,
  Clock,
  CalendarDays,
  ChevronLeft,
  ChevronRight,
  Heart,
  Share2,
  Wifi,
  Monitor,
  Volume2,
  GlassWater,
  Sun,
  Utensils,
  Lamp,
  UserRound,
  Settings,
  Crown,
  BadgeCheck,
  Zap,
  Layers,
  Maximize2,
  CheckCircle,
  ThumbsUp,
  AlertCircle,
  Building2,
  ParkingCircle,
  Music,
  Mic,
  Theater,
  PartyPopper,
  Briefcase,
  GraduationCap,
  Film,
  Palette,
  ExternalLink,
  Mail,
  Phone,
  Clock3,
  Shield,
  Sparkles,
  TrendingUp,
  Award,
  Quote,
  ChevronDown,
  XCircle,
  Dog,
  Settings2
} from 'lucide-react';
import Link from 'next/link';

interface Venue {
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
    responseTime: string;
    joinedDate: string;
    bio: string;
    totalReviews: number;
    languages: string[];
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
    outdoorSpace: boolean;
    kitchen: boolean;
    restrooms: number;
    wifiSpeed: string;
  };
  tags: string[];
  instantBook: boolean;
  selfCheckIn: boolean;
  allowsPets: boolean;
  allowsSmoking: boolean;
  allowsCatering: boolean;
  allowsAlcohol: boolean;
  description: string;
  operatingHours: {
    monday: string;
    tuesday: string;
    wednesday: string;
    thursday: string;
    friday: string;
    saturday: string;
    sunday: string;
  };
  cancellationPolicy: {
    type: string;
    description: string;
    deadline: string;
    refundAmount: number;
  };
  locationDetails: {
    address: string;
    city: string;
    state: string;
    zipCode: string;
    country: string;
    directions: string;
    nearbyTransport: string[];
  };
  rules: {
    checkIn: string;
    checkOut: string;
    noisePolicy: string;
    smoking: boolean;
    pets: boolean;
    outsideFood: boolean;
    alcohol: boolean;
  };
  reviews: Review[];
  qa: QnA[];
}

interface Review {
  id: string;
  user: {
    name: string;
    avatar: string;
    isVerified: boolean;
  };
  rating: number;
  date: string;
  content: string;
  hostResponse?: string;
  helpful: number;
}

interface QnA {
  id: string;
  user: {
    name: string;
    avatar: string;
  };
  question: string;
  questionDate: string;
  answer?: string;
  answerDate?: string;
  helpful: number;
}

const getVenueData = (id: string): Venue => {
  return {
    id: id,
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
      'https://images.unsplash.com/photo-1497366754035-f200968a6e72?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1497366811353-6870744d04b2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    ],
    amenities: [
      'High-speed WiFi', '4K Projector', 'Professional Kitchen', 'Private Parking', 
      'Premium Sound System', 'Full Bar Setup', 'Rooftop Access', 'Catering Kitchen',
      'Central Heating', 'Air Conditioning', 'Two Restrooms', 'Stage with Lighting',
      'Dance Floor', 'Coat Check', 'Green Room', 'Loading Dock'
    ],
    host: {
      name: 'Sarah Chen',
      avatar: 'https://images.unsplash.com/photo-1494790108777-385efef7a0cf?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80',
      isSuperhost: true,
      verified: true,
      responseRate: 98,
      responseTime: 'within an hour',
      joinedDate: '2019',
      bio: 'Event producer and designer with 10+ years of experience. I specialize in creating memorable experiences and helping clients bring their visions to life. My space is designed to inspire creativity and host amazing events of all sizes.',
      totalReviews: 156,
      languages: ['English', 'Mandarin', 'Spanish']
    },
    features: {
      squareFeet: 2500,
      ceilingHeight: '14ft',
      naturalLight: true,
      parkingSpots: 4,
      wheelchairAccessible: true,
      loadingDock: true,
      soundproofing: true,
      climateControl: true,
      outdoorSpace: true,
      kitchen: true,
      restrooms: 2,
      wifiSpeed: '500 Mbps'
    },
    tags: ['luxury', 'views', 'photoshoot', 'events', 'wedding', 'corporate', 'production'],
    instantBook: true,
    selfCheckIn: true,
    allowsPets: false,
    allowsSmoking: false,
    allowsCatering: true,
    allowsAlcohol: true,
    description: `Experience the epitome of luxury in this stunning penthouse loft located in the heart of SoHo. With floor-to-ceiling windows offering panoramic views of the Manhattan skyline, this space is perfect for high-end events, photoshoots, corporate gatherings, and intimate celebrations.

The space features an open floor plan with 14-foot ceilings, exposed brick walls, and modern industrial design elements. The interior has been professionally designed with curated artwork, premium furniture, and state-of-the-art lighting systems that can be adjusted to create any ambiance.

Natural light floods the space throughout the day, making it ideal for photography and videography. As evening falls, the city lights create a magical backdrop for cocktail hours and dinner parties. The space includes a fully equipped kitchen, premium sound system, and flexible seating arrangements that can accommodate up to 80 guests.

Whether you're planning a product launch, wedding reception, corporate retreat, or creative photoshoot, this versatile space provides the perfect canvas for your vision.`,
    operatingHours: {
      monday: '8:00 AM - 10:00 PM',
      tuesday: '8:00 AM - 10:00 PM',
      wednesday: '8:00 AM - 10:00 PM',
      thursday: '8:00 AM - 10:00 PM',
      friday: '8:00 AM - 12:00 AM',
      saturday: '9:00 AM - 12:00 AM',
      sunday: '9:00 AM - 8:00 PM'
    },
    cancellationPolicy: {
      type: 'Moderate',
      description: 'Full refund if canceled at least 7 days before the booking start time. 50% refund if canceled at least 3 days before the booking start time.',
      deadline: '7 days before booking',
      refundAmount: 100
    },
    locationDetails: {
      address: '123 Broadway Street',
      city: 'New York',
      state: 'NY',
      zipCode: '10013',
      country: 'USA',
      directions: 'Located in the heart of SoHo, easily accessible from Canal Street subway station (N,Q,R,W trains). Street parking available nearby, and valet service can be arranged upon request.',
      nearbyTransport: ['Canal Street Station (2 min walk)', 'Spring Street Station (5 min walk)', 'Multiple bus stops nearby', 'Citi Bike stations within 2 blocks']
    },
    rules: {
      checkIn: 'After 8:00 AM',
      checkOut: 'Before 10:00 PM',
      noisePolicy: 'No amplified music after 10:00 PM on weekdays, 12:00 AM on weekends',
      smoking: false,
      pets: false,
      outsideFood: true,
      alcohol: true
    },
    reviews: [
      {
        id: '1',
        user: {
          name: 'Jessica Martinez',
          avatar: 'https://images.unsplash.com/photo-1559893088-c0787ebfc084?w=200',
          isVerified: true
        },
        rating: 5,
        date: '2024-02-15',
        content: 'Absolutely incredible space! The views are breathtaking and the host was extremely responsive. We hosted our product launch here and received countless compliments. The natural lighting is perfect for photography, and the sound system is top-notch. Would definitely book again!',
        hostResponse: 'Thank you Jessica! It was a pleasure hosting your team. The product launch looked amazing, and we\'re so glad everything went smoothly. Looking forward to having you back!',
        helpful: 24
      },
      {
        id: '2',
        user: {
          name: 'David Kim',
          avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200',
          isVerified: true
        },
        rating: 5,
        date: '2024-01-20',
        content: 'Best venue we\'ve booked for our photoshoot. The space is incredibly versatile, with multiple backdrops and amazing natural light. Sarah was a fantastic host and made sure we had everything we needed. Will definitely be returning!',
        helpful: 18
      },
      {
        id: '3',
        user: {
          name: 'Rachel Thompson',
          avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200',
          isVerified: false
        },
        rating: 5,
        date: '2024-01-05',
        content: 'Beautiful space! The location is perfect and the amenities are excellent. The host was very accommodating and helped us set up for our event. Everything was clean and well-maintained. Highly recommend!',
        hostResponse: 'Thanks Rachel! It was wonderful hosting your event. Hope to see you again soon!',
        helpful: 12
      }
    ],
    qa: [
      {
        id: '1',
        user: {
          name: 'Emily Watson',
          avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200'
        },
        question: 'Is there parking available on-site?',
        questionDate: '2024-02-01',
        answer: 'Yes, we have 4 dedicated parking spots available. Additional street parking is available nearby. We can also help arrange valet service for larger events if needed.',
        answerDate: '2024-02-01',
        helpful: 15
      },
      {
        id: '2',
        user: {
          name: 'Michael Chen',
          avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200'
        },
        question: 'Can we bring our own caterer?',
        questionDate: '2024-01-25',
        answer: 'Absolutely! You\'re welcome to bring your own caterer. The space has a fully equipped kitchen that caterers can use. We also have a list of recommended caterers if you need suggestions.',
        answerDate: '2024-01-25',
        helpful: 8
      },
      {
        id: '3',
        user: {
          name: 'Sophia Rodriguez',
          avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=200'
        },
        question: 'What\'s the audio equipment like?',
        questionDate: '2024-01-15',
        answer: 'We have a professional-grade sound system with Bluetooth connectivity, multiple speakers throughout the space, and a wireless microphone system. The system is easy to use and can be connected to any device.',
        answerDate: '2024-01-15',
        helpful: 12
      }
    ]
  };
};


const amenityIcons: Record<string, React.ReactNode> = {
  'wifi': <Wifi size={20} />,
  'projector': <Monitor size={20} />,
  'kitchen': <Utensils size={20} />,
  'parking': <ParkingCircle size={20} />,
  'sound-system': <Volume2 size={20} />,
  'bar': <GlassWater size={20} />,
  'outdoor': <Sun size={20} />,
  'catering': <Utensils size={20} />,
  'lighting': <Lamp size={20} />,
  'stage': <Theater size={20} />,
  'heating': <Sun size={20} />,
  'air-conditioning': <Sparkles size={20} />,
  'restrooms': <UserRound size={20} />,
  'equipment': <Settings size={20} />,
};

export default function VenueDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [venue, setVenue] = useState<Venue | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [selectedDate, setSelectedDate] = useState('');
  const [startTime, setStartTime] = useState('');
  const [endTime, setEndTime] = useState('');
  const [guestCount, setGuestCount] = useState(2);
  const [isLiked, setIsLiked] = useState(false);
  const [showAllReviews, setShowAllReviews] = useState(false);
  const [showAllQA, setShowAllQA] = useState(false);
  const [newQuestion, setNewQuestion] = useState('');
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'details' | 'reviews' | 'qa'>('details');

  useEffect(() => {
    // const venueId = params.id as string;
    const venueId:any = 1234;
    const venueData = getVenueData(venueId);
    setVenue(venueData);
  }, []);

  if (!venue) {
    return (
      <div className="min-h-screen bg-[#fdf8f4] flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-[#c2773b] border-t-transparent rounded-full animate-spin mx-auto mb-4" />
          <p className="text-[#5c3a1e]">Loading venue details...</p>
        </div>
      </div>
    );
  }

  const calculateTotal = () => {
    if (!startTime || !endTime) return 0;
    const start = new Date(`2000-01-01 ${startTime}`);
    const end = new Date(`2000-01-01 ${endTime}`);
    const hours = (end.getTime() - start.getTime()) / (1000 * 60 * 60);
    return hours * venue.price;
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % venue.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev === 0 ? venue.images.length - 1 : prev - 1));
  };

  const displayedReviews = showAllReviews ? venue.reviews : venue.reviews.slice(0, 3);
  const displayedQA = showAllQA ? venue.qa : venue.qa.slice(0, 3);

  return (
    <div className="min-h-screen bg-[#fdf8f4] pt-20">
      <div className="sticky top-20 z-40 bg-white border-b border-[#ede5da]">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <button
              onClick={() => router.back()}
              className="flex items-center gap-2 text-[#5c3a1e] hover:text-[#c2773b] transition-colors"
            >
              <ChevronLeft size={20} />
              <span>Back to venues</span>
            </button>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setIsLiked(!isLiked)}
                className="p-2 rounded-full hover:bg-[#f5ede3] transition-colors"
              >
                <Heart
                  size={22}
                  className={isLiked ? 'fill-[#c2773b] text-[#c2773b]' : 'text-[#5c3a1e]'}
                />
              </button>
              <button className="p-2 rounded-full hover:bg-[#f5ede3] transition-colors">
                <Share2 size={20} className="text-[#5c3a1e]" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="relative mb-8">
          <Link href="/venue-media/1">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-2 h-[500px]">
            <div className="lg:col-span-2 relative overflow-hidden rounded-l-2xl">
              <img
                src={venue.images[currentImageIndex]}
                alt={venue.title}
                className="w-full h-full object-cover"
              />
            </div>
            <div className="hidden lg:grid lg:grid-cols-2 gap-2">
              {venue.images.slice(1, 5).map((image, index) => (
                <div key={index} className="relative overflow-hidden">
                  <img
                    src={image}
                    alt={`${venue.title} ${index + 2}`}
                    className="w-full h-full object-cover cursor-pointer hover:scale-105 transition-transform"
                    onClick={() => setCurrentImageIndex(index + 1)}
                  />
                </div>
              ))}
            </div>
          </div>
          </Link>
          
          <button
            onClick={prevImage}
            className="absolute left-4 top-1/2 -translate-y-1/2 p-2 bg-white/90 rounded-full shadow-lg hover:bg-white transition-colors"
          >
            <ChevronLeft size={24} className="text-[#2c1a0e]" />
          </button>
          <button
            onClick={nextImage}
            className="absolute right-4 top-1/2 -translate-y-1/2 p-2 bg-white/90 rounded-full shadow-lg hover:bg-white transition-colors"
          >
            <ChevronRight size={24} className="text-[#2c1a0e]" />
          </button>
          
          <div className="absolute bottom-4 right-4 px-3 py-1 bg-[#2c1a0e]/80 backdrop-blur-sm rounded-full text-white text-sm">
            {currentImageIndex + 1} / {venue.images.length}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2 space-y-8">
            <div>
              <div className="flex items-start justify-between">
                <div>
                  <h1 className="text-3xl md:text-4xl font-bold text-[#2c1a0e] mb-2">
                    {venue.title}
                  </h1>
                  <div className="flex items-center gap-2 text-[#7a5c40] mb-3">
                    <MapPin size={18} />
                    <span>{venue.location}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 bg-[#f5ede3] px-3 py-1.5 rounded-full">
                  <Star size={18} className="fill-[#c2773b] text-[#c2773b]" />
                  <span className="font-semibold text-[#2c1a0e]">{venue.rating}</span>
                  <span className="text-[#7a5c40]">({venue.reviewCount} reviews)</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-4 mt-4 pt-4 border-t border-[#ede5da]">
                <div className="flex items-center gap-2">
                  <Users size={18} className="text-[#c2773b]" />
                  <span className="text-[#5c3a1e]">Up to {venue.capacity} guests</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock size={18} className="text-[#c2773b]" />
                  <span className="text-[#5c3a1e]">Hourly rental</span>
                </div>
                <div className="flex items-center gap-2">
                  <Layers size={18} className="text-[#c2773b]" />
                  <span className="text-[#5c3a1e]">{venue.features.squareFeet} sq ft</span>
                </div>
                {venue.instantBook && (
                  <div className="flex items-center gap-2">
                    <Zap size={18} className="text-[#c2773b]" />
                    <span className="text-[#5c3a1e]">Instant Book</span>
                  </div>
                )}
              </div>
            </div>

            <div className="bg-[#f5ede3] rounded-2xl p-6">
              <div className="flex items-start gap-4">
                <img
                  src={venue.host.avatar}
                  alt={venue.host.name}
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <h3 className="font-semibold text-[#2c1a0e] text-lg">Hosted by {venue.host.name}</h3>
                    {venue.host.isSuperhost && (
                      <span className="flex items-center gap-1 px-2 py-0.5 bg-[#c2773b] text-white rounded-full text-xs">
                        <Crown size={12} />
                        Superhost
                      </span>
                    )}
                    {venue.host.verified && (
                      <BadgeCheck size={18} className="text-[#c2773b]" />
                    )}
                  </div>
                  <div className="flex flex-wrap gap-3 text-sm text-[#5c3a1e] mb-3">
                    <span>⭐ {venue.rating} average rating</span>
                    <span>•</span>
                    <span>📝 {venue.host.totalReviews} reviews</span>
                    <span>•</span>
                    <span>⚡ {venue.host.responseRate}% response rate</span>
                    <span>•</span>
                    <span>⏱️ Responds {venue.host.responseTime}</span>
                  </div>
                  <p className="text-[#5c3a1e] text-sm">{venue.host.bio}</p>
                  <div className="flex flex-wrap gap-2 mt-3">
                    {venue.host.languages.map((lang) => (
                      <span key={lang} className="px-2 py-1 bg-white rounded-full text-xs text-[#5c3a1e]">
                        {lang}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-[#2c1a0e] mb-4">About this space</h2>
              <p className="text-[#5c3a1e] leading-relaxed whitespace-pre-line">
                {venue.description}
              </p>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-[#2c1a0e] mb-4">Amenities</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {venue.amenities.map((amenity) => (
                  <div key={amenity} className="flex items-center gap-3 p-3 bg-[#f5ede3] rounded-lg">
                    {amenityIcons[amenity] || <Sparkles size={20} className="text-[#c2773b]" />}
                    <span className="text-[#5c3a1e] capitalize">{amenity.replace('-', ' ')}</span>
                  </div>
                ))}
              </div>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-[#2c1a0e] mb-4">Features & Details</h2>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                <div className="flex items-center gap-3">
                  <Maximize2 size={18} className="text-[#c2773b]" />
                  <div>
                    <p className="text-sm text-[#7a5c40]">Square Footage</p>
                    <p className="font-medium text-[#2c1a0e]">{venue.features.squareFeet} sq ft</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Building2 size={18} className="text-[#c2773b]" />
                  <div>
                    <p className="text-sm text-[#7a5c40]">Ceiling Height</p>
                    <p className="font-medium text-[#2c1a0e]">{venue.features.ceilingHeight}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <ParkingCircle size={18} className="text-[#c2773b]" />
                  <div>
                    <p className="text-sm text-[#7a5c40]">Parking Spots</p>
                    <p className="font-medium text-[#2c1a0e]">{venue.features.parkingSpots} spots</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Wifi size={18} className="text-[#c2773b]" />
                  <div>
                    <p className="text-sm text-[#7a5c40]">WiFi Speed</p>
                    <p className="font-medium text-[#2c1a0e]">{venue.features.wifiSpeed}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <UserRound size={18} className="text-[#c2773b]" />
                  <div>
                    <p className="text-sm text-[#7a5c40]">Restrooms</p>
                    <p className="font-medium text-[#2c1a0e]">{venue.features.restrooms} restrooms</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle size={18} className="text-[#c2773b]" />
                  <div>
                    <p className="text-sm text-[#7a5c40]">Natural Light</p>
                    <p className="font-medium text-[#2c1a0e]">{venue.features.naturalLight ? 'Yes' : 'No'}</p>
                  </div>
                </div>
              </div>
              <div className="flex flex-wrap gap-3 mt-4">
                {venue.features.soundproofing && (
                  <span className="px-3 py-1.5 bg-[#f5ede3] rounded-full text-sm text-[#5c3a1e]">✓ Soundproofed</span>
                )}
                {venue.features.climateControl && (
                  <span className="px-3 py-1.5 bg-[#f5ede3] rounded-full text-sm text-[#5c3a1e]">✓ Climate Control</span>
                )}
                {venue.features.wheelchairAccessible && (
                  <span className="px-3 py-1.5 bg-[#f5ede3] rounded-full text-sm text-[#5c3a1e]">✓ Wheelchair Accessible</span>
                )}
                {venue.features.loadingDock && (
                  <span className="px-3 py-1.5 bg-[#f5ede3] rounded-full text-sm text-[#5c3a1e]">✓ Loading Dock</span>
                )}
                {venue.features.outdoorSpace && (
                  <span className="px-3 py-1.5 bg-[#f5ede3] rounded-full text-sm text-[#5c3a1e]">✓ Outdoor Space</span>
                )}
                {venue.features.kitchen && (
                  <span className="px-3 py-1.5 bg-[#f5ede3] rounded-full text-sm text-[#5c3a1e]">✓ Kitchen</span>
                )}
              </div>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-[#2c1a0e] mb-4">Location</h2>
              <div className="bg-[#f5ede3] rounded-2xl p-6">
                <div className="flex items-start gap-3 mb-4">
                  <MapPin size={20} className="text-[#c2773b] flex-shrink-0 mt-1" />
                  <div>
                    <p className="text-[#2c1a0e] font-medium">{venue.locationDetails.address}</p>
                    <p className="text-[#5c3a1e]">
                      {venue.locationDetails.city}, {venue.locationDetails.state} {venue.locationDetails.zipCode}
                    </p>
                  </div>
                </div>
                <p className="text-[#5c3a1e] mb-4">{venue.locationDetails.directions}</p>
                <div>
                  <p className="font-medium text-[#2c1a0e] mb-2">Nearby Transportation:</p>
                  <ul className="space-y-1">
                    {venue.locationDetails.nearbyTransport.map((transport, index) => (
                      <li key={index} className="text-[#5c3a1e] text-sm flex items-center gap-2">
                        <span className="w-1.5 h-1.5 bg-[#c2773b] rounded-full" />
                        {transport}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-[#2c1a0e] mb-4">Operating Hours</h2>
              <div className="bg-[#f5ede3] rounded-2xl p-6">
                <div className="grid grid-cols-2 gap-3">
                  <div className="flex justify-between py-2 border-b border-[#ede5da]">
                    <span className="text-[#5c3a1e]">Monday</span>
                    <span className="text-[#2c1a0e]">{venue.operatingHours.monday}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-[#ede5da]">
                    <span className="text-[#5c3a1e]">Tuesday</span>
                    <span className="text-[#2c1a0e]">{venue.operatingHours.tuesday}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-[#ede5da]">
                    <span className="text-[#5c3a1e]">Wednesday</span>
                    <span className="text-[#2c1a0e]">{venue.operatingHours.wednesday}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-[#ede5da]">
                    <span className="text-[#5c3a1e]">Thursday</span>
                    <span className="text-[#2c1a0e]">{venue.operatingHours.thursday}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-[#ede5da]">
                    <span className="text-[#5c3a1e]">Friday</span>
                    <span className="text-[#2c1a0e]">{venue.operatingHours.friday}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-[#ede5da]">
                    <span className="text-[#5c3a1e]">Saturday</span>
                    <span className="text-[#2c1a0e]">{venue.operatingHours.saturday}</span>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-[#5c3a1e]">Sunday</span>
                    <span className="text-[#2c1a0e]">{venue.operatingHours.sunday}</span>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-xl font-semibold text-[#2c1a0e] mb-4">Cancellation Policy</h2>
              <div className="bg-[#f5ede3] rounded-2xl p-6">
                <div className="flex items-start gap-3">
                  <Shield size={20} className="text-[#c2773b] flex-shrink-0" />
                  <div>
                    <p className="font-medium text-[#2c1a0e] mb-1">{venue.cancellationPolicy.type} Policy</p>
                    <p className="text-[#5c3a1e] text-sm mb-2">{venue.cancellationPolicy.description}</p>
                    <p className="text-[#7a5c40] text-xs">Deadline: {venue.cancellationPolicy.deadline}</p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <div className="flex gap-4 border-b border-[#ede5da] mb-6">
                <button
                  onClick={() => setActiveTab('details')}
                  className={`pb-3 px-2 font-medium transition-colors ${
                    activeTab === 'details'
                      ? 'text-[#c2773b] border-b-2 border-[#c2773b]'
                      : 'text-[#7a5c40] hover:text-[#2c1a0e]'
                  }`}
                >
                  Details
                </button>
                <button
                  onClick={() => setActiveTab('reviews')}
                  className={`pb-3 px-2 font-medium transition-colors ${
                    activeTab === 'reviews'
                      ? 'text-[#c2773b] border-b-2 border-[#c2773b]'
                      : 'text-[#7a5c40] hover:text-[#2c1a0e]'
                  }`}
                >
                  Reviews ({venue.reviews.length})
                </button>
                <button
                  onClick={() => setActiveTab('qa')}
                  className={`pb-3 px-2 font-medium transition-colors ${
                    activeTab === 'qa'
                      ? 'text-[#c2773b] border-b-2 border-[#c2773b]'
                      : 'text-[#7a5c40] hover:text-[#2c1a0e]'
                  }`}
                >
                  Q&A ({venue.qa.length})
                </button>
              </div>

 {activeTab === 'details' && (
              <div className="space-y-8">
                <div>
                  <h2 className="text-xl font-semibold text-[#2c1a0e] mb-4 flex items-center gap-2">
                    <Sparkles size={20} className="text-[#c2773b]" />
                    Amenities
                  </h2>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {venue.amenities.map((amenity) => (
                      <div key={amenity} className="flex items-center gap-3 p-3 bg-[#f5ede3] rounded-lg">
                        {amenityIcons[amenity] || <CheckCircle size={18} className="text-[#c2773b]" />}
                        <span className="text-[#5c3a1e]">{amenity}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h2 className="text-xl font-semibold text-[#2c1a0e] mb-4 flex items-center gap-2">
                    <Settings2 size={20} className="text-[#c2773b]" />
                    Features & Details
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-3">
                      <div className="flex justify-between py-2 border-b border-[#ede5da]">
                        <span className="text-[#7a5c40]">Square Footage</span>
                        <span className="font-medium text-[#2c1a0e]">{venue.features.squareFeet} sq ft</span>
                      </div>
                      <div className="flex justify-between py-2 border-b border-[#ede5da]">
                        <span className="text-[#7a5c40]">Ceiling Height</span>
                        <span className="font-medium text-[#2c1a0e]">{venue.features.ceilingHeight}</span>
                      </div>
                      <div className="flex justify-between py-2 border-b border-[#ede5da]">
                        <span className="text-[#7a5c40]">Natural Light</span>
                        <span className="font-medium text-[#2c1a0e]">{venue.features.naturalLight ? 'Yes' : 'No'}</span>
                      </div>
                      <div className="flex justify-between py-2 border-b border-[#ede5da]">
                        <span className="text-[#7a5c40]">Parking Spots</span>
                        <span className="font-medium text-[#2c1a0e]">{venue.features.parkingSpots} spots</span>
                      </div>
                      <div className="flex justify-between py-2 border-b border-[#ede5da]">
                        <span className="text-[#7a5c40]">WiFi Speed</span>
                        <span className="font-medium text-[#2c1a0e]">{venue.features.wifiSpeed}</span>
                      </div>
                    </div>
                    <div className="space-y-3">
                      <div className="flex justify-between py-2 border-b border-[#ede5da]">
                        <span className="text-[#7a5c40]">Restrooms</span>
                        <span className="font-medium text-[#2c1a0e]">{venue.features.restrooms}</span>
                      </div>
                      <div className="flex justify-between py-2 border-b border-[#ede5da]">
                        <span className="text-[#7a5c40]">Wheelchair Accessible</span>
                        <span className="font-medium text-[#2c1a0e]">{venue.features.wheelchairAccessible ? 'Yes' : 'No'}</span>
                      </div>
                      <div className="flex justify-between py-2 border-b border-[#ede5da]">
                        <span className="text-[#7a5c40]">Soundproofing</span>
                        <span className="font-medium text-[#2c1a0e]">{venue.features.soundproofing ? 'Yes' : 'No'}</span>
                      </div>
                      <div className="flex justify-between py-2 border-b border-[#ede5da]">
                        <span className="text-[#7a5c40]">Climate Control</span>
                        <span className="font-medium text-[#2c1a0e]">{venue.features.climateControl ? 'Yes' : 'No'}</span>
                      </div>
                      <div className="flex justify-between py-2 border-b border-[#ede5da]">
                        <span className="text-[#7a5c40]">Outdoor Space</span>
                        <span className="font-medium text-[#2c1a0e]">{venue.features.outdoorSpace ? 'Yes' : 'No'}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h2 className="text-xl font-semibold text-[#2c1a0e] mb-4 flex items-center gap-2">
                    <Shield size={20} className="text-[#c2773b]" />
                    House Rules
                  </h2>
                  <div className="bg-[#f5ede3] rounded-2xl p-6 space-y-3">
                    <div className="flex items-start gap-3">
                      <Clock3 size={18} className="text-[#c2773b] mt-0.5" />
                      <div>
                        <p className="font-medium text-[#2c1a0e]">Check-in: {venue.rules.checkIn}</p>
                        <p className="text-sm text-[#5c3a1e]">Check-out: {venue.rules.checkOut}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Volume2 size={18} className="text-[#c2773b] mt-0.5" />
                      <div>
                        <p className="font-medium text-[#2c1a0e]">Noise Policy</p>
                        <p className="text-sm text-[#5c3a1e]">{venue.rules.noisePolicy}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <XCircle size={18} className={venue.rules.smoking ? 'text-green-600' : 'text-[#c2773b]'} />
                      <div>
                        <p className="font-medium text-[#2c1a0e]">Smoking</p>
                        <p className="text-sm text-[#5c3a1e]">{venue.rules.smoking ? 'Allowed' : 'Not allowed'}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Dog size={18} className={venue.rules.pets ? 'text-green-600' : 'text-[#c2773b]'} />
                      <div>
                        <p className="font-medium text-[#2c1a0e]">Pets</p>
                        <p className="text-sm text-[#5c3a1e]">{venue.rules.pets ? 'Allowed' : 'Not allowed'}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Utensils size={18} className="text-[#c2773b]" />
                      <div>
                        <p className="font-medium text-[#2c1a0e]">Outside Food</p>
                        <p className="text-sm text-[#5c3a1e]">{venue.rules.outsideFood ? 'Allowed' : 'Not allowed'}</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <GlassWater size={18} className="text-[#c2773b]" />
                      <div>
                        <p className="font-medium text-[#2c1a0e]">Alcohol</p>
                        <p className="text-sm text-[#5c3a1e]">{venue.rules.alcohol ? 'Allowed' : 'Not allowed'}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h2 className="text-xl font-semibold text-[#2c1a0e] mb-4 flex items-center gap-2">
                    <MapPin size={20} className="text-[#c2773b]" />
                    Location
                  </h2>
                  <div className="bg-[#f5ede3] rounded-2xl p-6">
                    <p className="text-[#2c1a0e] font-medium mb-2">{venue.locationDetails.address}</p>
                    <p className="text-[#5c3a1e] text-sm mb-4">
                      {venue.locationDetails.city}, {venue.locationDetails.state} {venue.locationDetails.zipCode}
                    </p>
                    <p className="text-[#5c3a1e] mb-4">{venue.locationDetails.directions}</p>
                    <div>
                      <p className="font-medium text-[#2c1a0e] mb-2">Nearby Transportation:</p>
                      <ul className="space-y-1">
                        {venue.locationDetails.nearbyTransport.map((transport, index) => (
                          <li key={index} className="text-[#5c3a1e] text-sm flex items-center gap-2">
                            <span className="w-1.5 h-1.5 bg-[#c2773b] rounded-full" />
                            {transport}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div>
                  <h2 className="text-xl font-semibold text-[#2c1a0e] mb-4 flex items-center gap-2">
                    <Clock size={20} className="text-[#c2773b]" />
                    Operating Hours
                  </h2>
                  <div className="bg-[#f5ede3] rounded-2xl p-6">
                    <div className="grid grid-cols-2 gap-3">
                      <div className="flex justify-between py-2 border-b border-[#ede5da]">
                        <span className="text-[#5c3a1e]">Monday</span>
                        <span className="text-[#2c1a0e]">{venue.operatingHours.monday}</span>
                      </div>
                      <div className="flex justify-between py-2 border-b border-[#ede5da]">
                        <span className="text-[#5c3a1e]">Tuesday</span>
                        <span className="text-[#2c1a0e]">{venue.operatingHours.tuesday}</span>
                      </div>
                      <div className="flex justify-between py-2 border-b border-[#ede5da]">
                        <span className="text-[#5c3a1e]">Wednesday</span>
                        <span className="text-[#2c1a0e]">{venue.operatingHours.wednesday}</span>
                      </div>
                      <div className="flex justify-between py-2 border-b border-[#ede5da]">
                        <span className="text-[#5c3a1e]">Thursday</span>
                        <span className="text-[#2c1a0e]">{venue.operatingHours.thursday}</span>
                      </div>
                      <div className="flex justify-between py-2 border-b border-[#ede5da]">
                        <span className="text-[#5c3a1e]">Friday</span>
                        <span className="text-[#2c1a0e]">{venue.operatingHours.friday}</span>
                      </div>
                      <div className="flex justify-between py-2 border-b border-[#ede5da]">
                        <span className="text-[#5c3a1e]">Saturday</span>
                        <span className="text-[#2c1a0e]">{venue.operatingHours.saturday}</span>
                      </div>
                      <div className="flex justify-between py-2">
                        <span className="text-[#5c3a1e]">Sunday</span>
                        <span className="text-[#2c1a0e]">{venue.operatingHours.sunday}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <div>
                  <h2 className="text-xl font-semibold text-[#2c1a0e] mb-4 flex items-center gap-2">
                    <Shield size={20} className="text-[#c2773b]" />
                    Cancellation Policy
                  </h2>
                  <div className="bg-[#f5ede3] rounded-2xl p-6">
                    <div className="flex items-start gap-3">
                      <AlertCircle size={20} className="text-[#c2773b] flex-shrink-0" />
                      <div>
                        <p className="font-medium text-[#2c1a0e] mb-1">{venue.cancellationPolicy.type} Policy</p>
                        <p className="text-[#5c3a1e] text-sm mb-2">{venue.cancellationPolicy.description}</p>
                        <p className="text-[#7a5c40] text-xs">Deadline: {venue.cancellationPolicy.deadline}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

              {activeTab === 'reviews' && (
                <div className="space-y-6">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="text-center">
                      <div className="text-4xl font-bold text-[#2c1a0e]">{venue.rating}</div>
                      <div className="flex items-center gap-1 mt-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            size={16}
                            className={i < Math.floor(venue.rating) ? 'fill-[#c2773b] text-[#c2773b]' : 'text-[#d4c2b2]'}
                          />
                        ))}
                      </div>
                      <div className="text-sm text-[#7a5c40] mt-1">{venue.reviewCount} reviews</div>
                    </div>
                    <div className="flex-1 h-32 bg-[#f5ede3] rounded-xl" />
                  </div>

                  {displayedReviews.map((review) => (
                    <div key={review.id} className="border-b border-[#ede5da] pb-6">
                      <div className="flex items-start gap-3 mb-3">
                        <img
                          src={review.user.avatar}
                          alt={review.user.name}
                          className="w-10 h-10 rounded-full object-cover"
                        />
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-medium text-[#2c1a0e]">{review.user.name}</span>
                            {review.user.isVerified && (
                              <BadgeCheck size={14} className="text-[#c2773b]" />
                            )}
                            <div className="flex items-center gap-1 ml-2">
                              {[...Array(5)].map((_, i) => (
                                <Star
                                  key={i}
                                  size={12}
                                  className={i < review.rating ? 'fill-[#c2773b] text-[#c2773b]' : 'text-[#d4c2b2]'}
                                />
                              ))}
                            </div>
                          </div>
                          <p className="text-xs text-[#7a5c40] mb-2">
                            {new Date(review.date).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                          </p>
                          <p className="text-[#5c3a1e]">{review.content}</p>
                          {review.hostResponse && (
                            <div className="mt-3 pl-4 border-l-2 border-[#c2773b]">
                              <p className="text-sm font-medium text-[#2c1a0e]">Host response:</p>
                              <p className="text-sm text-[#5c3a1e]">{review.hostResponse}</p>
                            </div>
                          )}
                          <button className="flex items-center gap-1 mt-2 text-xs text-[#7a5c40] hover:text-[#c2773b] transition-colors">
                            <ThumbsUp size={12} />
                            Helpful ({review.helpful})
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}

                  {venue.reviews.length > 3 && (
                    <button
                      onClick={() => setShowAllReviews(!showAllReviews)}
                      className="w-full py-3 bg-[#f5ede3] rounded-xl text-[#c2773b] font-medium hover:bg-[#fce8cc] transition-colors"
                    >
                      {showAllReviews ? 'Show less reviews' : `View all ${venue.reviews.length} reviews`}
                    </button>
                  )}
                </div>
              )}

              {activeTab === 'qa' && (
                <div className="space-y-6">
                  {/* Ask a Question */}
                  <div className="bg-[#f5ede3] rounded-2xl p-6">
                    <h3 className="font-semibold text-[#2c1a0e] mb-3">Ask a question</h3>
                    <textarea
                      value={newQuestion}
                      onChange={(e) => setNewQuestion(e.target.value)}
                      placeholder="What would you like to know about this space?"
                      className="w-full p-3 border border-[#ede5da] rounded-xl focus:outline-none focus:ring-2 focus:ring-[#c2773b] bg-white text-[#2c1a0e] resize-none"
                      rows={3}
                    />
                    <button className="mt-3 px-6 py-2 bg-[#c2773b] text-white rounded-lg font-medium hover:bg-[#a85e28] transition-colors">
                      Post Question
                    </button>
                  </div>

                  {displayedQA.map((qa) => (
                    <div key={qa.id} className="border-b border-[#ede5da] pb-6">
                      <div className="flex items-start gap-3 mb-3">
                        <img
                          src={qa.user.avatar}
                          alt={qa.user.name}
                          className="w-10 h-10 rounded-full object-cover"
                        />
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-medium text-[#2c1a0e]">{qa.user.name}</span>
                          </div>
                          <p className="text-xs text-[#7a5c40] mb-2">
                            Asked {new Date(qa.questionDate).toLocaleDateString()}
                          </p>
                          <p className="text-[#5c3a1e] mb-3">{qa.question}</p>
                          {qa.answer && (
                            <div className="ml-4 pl-4 border-l-2 border-[#c2773b]">
                              <div className="flex items-center gap-2 mb-1">
                                <img
                                  src={venue.host.avatar}
                                  alt={venue.host.name}
                                  className="w-6 h-6 rounded-full object-cover"
                                />
                                <span className="font-medium text-[#2c1a0e] text-sm">{venue.host.name}</span>
                                <span className="text-xs text-[#7a5c40]">
                                  Answered {new Date(qa.answerDate!).toLocaleDateString()}
                                </span>
                              </div>
                              <p className="text-[#5c3a1e] text-sm">{qa.answer}</p>
                            </div>
                          )}
                          <button className="flex items-center gap-1 mt-2 text-xs text-[#7a5c40] hover:text-[#c2773b] transition-colors">
                            <ThumbsUp size={12} />
                            Helpful ({qa.helpful})
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}

                  {venue.qa.length > 3 && (
                    <button
                      onClick={() => setShowAllQA(!showAllQA)}
                      className="w-full py-3 bg-[#f5ede3] rounded-xl text-[#c2773b] font-medium hover:bg-[#fce8cc] transition-colors"
                    >
                      {showAllQA ? 'Show less questions' : `View all ${venue.qa.length} questions`}
                    </button>
                  )}
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-1">
            <div className="sticky top-36 bg-white rounded-2xl border border-[#ede5da] p-6 shadow-lg">
              <div className="mb-6">
                <div className="flex items-baseline justify-between mb-4">
                  <div>
                    <span className="text-3xl font-bold text-[#2c1a0e]">${venue.price}</span>
                    <span className="text-[#7a5c40]">/{venue.priceUnit}</span>
                  </div>
                  <div className="flex items-center gap-1 bg-[#f5ede3] px-2 py-1 rounded-full">
                    <Star size={14} className="fill-[#c2773b] text-[#c2773b]" />
                    <span className="text-sm font-medium text-[#2c1a0e]">{venue.rating}</span>
                    <span className="text-xs text-[#7a5c40]">({venue.reviewCount})</span>
                  </div>
                </div>

                <div className="space-y-3">
                  <div>
                    <label className="block text-sm font-medium text-[#2c1a0e] mb-1">Date</label>
                    <div className="relative">
                      <CalendarDays size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#7a5c40]" />
                      <input
                        type="date"
                        value={selectedDate}
                        onChange={(e) => setSelectedDate(e.target.value)}
                        className="w-full pl-10 pr-3 py-2 border border-[#ede5da] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#c2773b]"
                      />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-sm font-medium text-[#2c1a0e] mb-1">Start time</label>
                      <input
                        type="time"
                        value={startTime}
                        onChange={(e) => setStartTime(e.target.value)}
                        className="w-full px-3 py-2 border border-[#ede5da] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#c2773b]"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-[#2c1a0e] mb-1">End time</label>
                      <input
                        type="time"
                        value={endTime}
                        onChange={(e) => setEndTime(e.target.value)}
                        className="w-full px-3 py-2 border border-[#ede5da] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#c2773b]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-[#2c1a0e] mb-1">Number of guests</label>
                    <div className="relative">
                      <Users size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#7a5c40]" />
                      <input
                        type="number"
                        min="1"
                        max={venue.capacity}
                        value={guestCount}
                        onChange={(e) => setGuestCount(Math.min(venue.capacity, Math.max(1, parseInt(e.target.value) || 1)))}
                        className="w-full pl-10 pr-3 py-2 border border-[#ede5da] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#c2773b]"
                      />
                    </div>
                    <p className="text-xs text-[#7a5c40] mt-1">Maximum {venue.capacity} guests</p>
                  </div>
                </div>

                {startTime && endTime && (
                  <div className="mt-4 pt-4 border-t border-[#ede5da]">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-[#5c3a1e]">
                        ${venue.price} × {(() => {
                          const start = new Date(`2000-01-01 ${startTime}`);
                          const end = new Date(`2000-01-01 ${endTime}`);
                          const hours = (end.getTime() - start.getTime()) / (1000 * 60 * 60);
                          return hours;
                        })()} hours
                      </span>
                      <span className="text-[#2c1a0e]">${calculateTotal()}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-[#5c3a1e">Service fee</span>
                      <span className="text-[#2c1a0e]">${Math.round(calculateTotal() * 0.1)}</span>
                    </div>
                    <div className="flex justify-between font-semibold mt-3 pt-3 border-t border-[#ede5da]">
                      <span className="text-[#2c1a0e]">Total</span>
                      <span className="text-[#2c1a0e]">${calculateTotal() + Math.round(calculateTotal() * 0.1)}</span>
                    </div>
                  </div>
                )}

                <button
                  onClick={() => setIsBookingModalOpen(true)}
                  className="w-full mt-6 py-3 bg-[#c2773b] text-white rounded-lg font-semibold hover:bg-[#a85e28] transition-colors"
                >
                  Request to Book
                </button>

                <p className="text-center text-xs text-[#7a5c40] mt-3">
                  You won&apos;t be charged yet
                </p>
              </div>

              <div className="border-t border-[#ede5da] pt-4 space-y-3">
                <div className="flex items-start gap-2">
                  <CheckCircle size={16} className="text-[#c2773b] mt-0.5" />
                  <span className="text-xs text-[#5c3a1e]">{venue.instantBook ? 'Instant Book available' : 'Request to book'}</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle size={16} className="text-[#c2773b] mt-0.5" />
                  <span className="text-xs text-[#5c3a1e]">{venue.selfCheckIn ? 'Self check-in available' : 'Host greeting required'}</span>
                </div>
                <div className="flex items-start gap-2">
                  <AlertCircle size={16} className="text-[#c2773b] mt-0.5" />
                  <span className="text-xs text-[#5c3a1e]">{venue.cancellationPolicy.type} cancellation policy</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {isBookingModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-[#2c1a0e]/60" onClick={() => setIsBookingModalOpen(false)} />
          <div className="relative bg-white rounded-2xl max-w-md w-full p-6">
            <h2 className="text-2xl font-bold text-[#2c1a0e] mb-4">Confirm Booking</h2>
            <div className="space-y-3 mb-6">
              <div className="flex justify-between">
                <span className="text-[#5c3a1e]">Venue</span>
                <span className="font-medium text-[#2c1a0e]">{venue.title}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#5c3a1e]">Date</span>
                <span className="font-medium text-[#2c1a0e]">{selectedDate || 'Not selected'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#5c3a1e]">Time</span>
                <span className="font-medium text-[#2c1a0e]">{startTime} - {endTime}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#5c3a1e]">Guests</span>
                <span className="font-medium text-[#2c1a0e]">{guestCount}</span>
              </div>
              <div className="flex justify-between pt-3 border-t border-[#ede5da]">
                <span className="font-semibold text-[#2c1a0e]">Total</span>
                <span className="font-bold text-[#c2773b]">
                  ${calculateTotal() + Math.round(calculateTotal() * 0.1)}
                </span>
              </div>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setIsBookingModalOpen(false)}
                className="flex-1 px-4 py-2 border border-[#ede5da] rounded-lg text-[#5c3a1e] hover:bg-[#f5ede3] transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  alert('Booking request sent! The host will confirm within 24 hours.');
                  setIsBookingModalOpen(false);
                }}
                className="flex-1 px-4 py-2 bg-[#c2773b] text-white rounded-lg font-medium hover:bg-[#a85e28] transition-colors"
              >
                Confirm Booking
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}