"use client"
import React, { useState, useEffect, useRef } from 'react';
import {
  Search,
  MapPin,
  SlidersHorizontal,
  X,
  ChevronDown,
  Grid3x3,
  Map as MapIcon,
  Filter,
  Star,
  Users,
  Wifi,
  Camera,
  Mic,
  Briefcase,
  PartyPopper,
  Music,
  Building2,
  Utensils,
  Palette,
  Theater,
  GlassWater,
  GraduationCap,
  Film,
  ArrowLeft,
  ArrowRight,
  Heart,
  Share2,
  Crown,
  Zap,
  Layers,
  Maximize2,
  Sun,
  Moon,
  Sparkles,
  Clock3
} from 'lucide-react';
import { venues, categories } from '../../app/venue/data/venueData';
import { Venue } from '../../app/venue/types/venue';

interface VenueListingProps {
  initialCategory?: string | null;
  showMap?: boolean;
  className?: string;
}

interface FilterState {
  category: string | null;
  priceRange: [number, number];
  capacity: number | null;
  amenities: string[];
  instantBook: boolean;
  superhost: boolean;
  rating: number | null;
  searchQuery: string;
  spaceType: string | null;
  timeOfDay: string | null;
}

const amenityIcons: Record<string, React.ReactNode> = {
  'wifi': <Wifi size={16} />,
  'projector': <Film size={16} />,
  'kitchen': <Utensils size={16} />,
  'parking': <MapPin size={16} />,
  'sound-system': <Music size={16} />,
  'bar': <GlassWater size={16} />,
  'outdoor': <Sun size={16} />,
  'catering': <Utensils size={16} />,
  'lighting': <Sparkles size={16} />,
  'stage': <Theater size={16} />,
  'dance-floor': <PartyPopper size={16} />,
};

export const VenueListing: React.FC<VenueListingProps> = ({
  initialCategory = null,
  showMap = false,
  className = ''
}) => {
  const [savedVenues, setSavedVenues] = useState<string[]>([]);
  const [filteredVenues, setFilteredVenues] = useState(venues);
  const [displayedVenues, setDisplayedVenues] = useState(venues);
  const [showFilters, setShowFilters] = useState(false);
  const [showMobileFilters, setShowMobileFilters] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'map'>('grid');
  const [sortBy, setSortBy] = useState('recommended');
  const [currentPage, setCurrentPage] = useState(1);
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1000]);
  const [activeQuickView, setActiveQuickView] = useState<string | null>(null);
  
  const venuesPerPage = 12;
  const filtersRef = useRef<HTMLDivElement>(null);
  const [isFilterSticky, setIsFilterSticky] = useState(false);

  const [filters, setFilters] = useState<FilterState>({
    category: initialCategory,
    priceRange: [0, 1000],
    capacity: null,
    amenities: [],
    instantBook: false,
    superhost: false,
    rating: null,
    searchQuery: '',
    spaceType: null,
    timeOfDay: null
  });

  const allAmenities = Array.from(
    new Set(venues.flatMap(venue => venue.amenities))
  ).sort();

  const spaceTypes = [
    { value: 'indoor', label: 'Indoor', icon: <Building2 size={16} /> },
    { value: 'outdoor', label: 'Outdoor', icon: <Sun size={16} /> },
    { value: 'rooftop', label: 'Rooftop', icon: <Maximize2 size={16} /> },
  ];

  const timeOfDayOptions = [
    { value: 'day', label: 'Daytime', icon: <Sun size={16} /> },
    { value: 'night', label: 'Night', icon: <Moon size={16} /> },
    { value: 'any', label: 'Any Time', icon: <Clock3 size={16} /> },
  ];

  const categoryTagMap: Record<string, string[]> = {
    'Photoshoot': ['photoshoot', 'studio', 'photography', 'creative', 'natural light'],
    'Podcast': ['podcast', 'recording', 'music', 'rehearsal', 'audio'],
    'Meeting': ['corporate', 'meeting', 'networking', 'conference'],
    'Party': ['party', 'cocktail', 'events', 'wedding', 'gala', 'celebration'],
    'Workshop': ['workshop', 'creative', 'art', 'class', 'learning'],
    'Corporate': ['corporate', 'meeting', 'off-site', 'team building'],
    'Film': ['film', 'production', 'studio', 'video', 'commercial'],
    'Dining': ['dining', 'catering', 'private chef', 'restaurant'],
    'Art': ['art', 'exhibition', 'gallery', 'showcase'],
    'Concert': ['concert', 'music', 'performance', 'live music'],
    'Theater': ['theater', 'performance', 'stage', 'rehearsal'],
    'Cocktail': ['cocktail', 'bar', 'lounge', 'rooftop', 'mixology']
  };

  useEffect(() => {
    let filtered = [...venues];
    if (filters.searchQuery) {
      const query = filters.searchQuery.toLowerCase();
      filtered = filtered.filter(venue => 
        venue.title.toLowerCase().includes(query) ||
        venue.location.toLowerCase().includes(query) ||
        venue.tags.some(tag => tag.toLowerCase().includes(query))
      );
    }

    if (filters.category) {
      const tags = categoryTagMap[filters.category] || [];
      filtered = filtered.filter(venue => 
        venue.tags.some(tag => tags.includes(tag))
      );
    }

    filtered = filtered.filter(
      venue => venue.price >= filters.priceRange[0] && venue.price <= filters.priceRange[1]
    );

    if (filters.capacity) {
      filtered = filtered.filter(venue => venue.capacity >= filters.capacity!);
    }

    if (filters.amenities.length > 0) {
      filtered = filtered.filter(venue =>
        filters.amenities.every(amenity => venue.amenities.includes(amenity))
      );
    }

    if (filters.instantBook) {
      filtered = filtered.filter(venue => venue.instantBook);
    }

    if (filters.superhost) {
      filtered = filtered.filter(venue => venue.host.isSuperhost);
    }

    if (filters.rating) {
      filtered = filtered.filter(venue => venue.rating >= filters.rating!);
    }

    if (filters.spaceType === 'outdoor') {
      filtered = filtered.filter(venue => 
        venue.amenities.includes('outdoor') || venue.tags.includes('outdoor')
      );
    } else if (filters.spaceType === 'rooftop') {
      filtered = filtered.filter(venue => venue.tags.includes('rooftop'));
    }

    if (filters.timeOfDay === 'day') {
      filtered = filtered.filter(venue => venue.features.naturalLight);
    }

    setFilteredVenues(filtered);
    setCurrentPage(1);
  }, [filters]);

  useEffect(() => {
    let sorted = [...filteredVenues];

    switch (sortBy) {
      case 'price_low':
        sorted.sort((a, b) => a.price - b.price);
        break;
      case 'price_high':
        sorted.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        sorted.sort((a, b) => b.rating - a.rating);
        break;
      case 'capacity':
        sorted.sort((a, b) => b.capacity - a.capacity);
        break;
      case 'popular':
        sorted.sort((a, b) => b.reviewCount - a.reviewCount);
        break;
      default:
        break;
    }

    const start = (currentPage - 1) * venuesPerPage;
    const end = start + venuesPerPage;
    setDisplayedVenues(sorted.slice(start, end));
  }, [filteredVenues, sortBy, currentPage]);

  useEffect(() => {
    const handleScroll = () => {
      if (filtersRef.current) {
        const offset = filtersRef.current.getBoundingClientRect().top;
        setIsFilterSticky(offset <= 80);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const totalPages = Math.ceil(filteredVenues.length / venuesPerPage);

  const handleCategoryClick = (categoryName: string) => {
    setFilters(prev => ({
      ...prev,
      category: prev.category === categoryName ? null : categoryName
    }));
  };

  const clearFilters = () => {
    setFilters({
      category: null,
      priceRange: [0, 1000],
      capacity: null,
      amenities: [],
      instantBook: false,
      superhost: false,
      rating: null,
      searchQuery: '',
      spaceType: null,
      timeOfDay: null
    });
    setPriceRange([0, 1000]);
  };

  const handleSaveVenue = (venueId: string) => {
    setSavedVenues(prev => [...prev, venueId]);
  };

  const handleUnsaveVenue = (venueId: string) => {
    setSavedVenues(prev => prev.filter(id => id !== venueId));
  };

  const getCategoryIcon = (categoryName: string) => {
    const iconMap: Record<string, React.ReactNode> = {
      'Photoshoot': <Camera size={18} />,
      'Podcast': <Mic size={18} />,
      'Meeting': <Briefcase size={18} />,
      'Party': <PartyPopper size={18} />,
      'Workshop': <GraduationCap size={18} />,
      'Corporate': <Building2 size={18} />,
      'Film': <Film size={18} />,
      'Dining': <Utensils size={18} />,
      'Art': <Palette size={18} />,
      'Concert': <Music size={18} />,
      'Theater': <Theater size={18} />,
      'Cocktail': <GlassWater size={18} />
    };
    return iconMap[categoryName] || <Building2 size={18} />;
  };

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0
    }).format(price);
  };

  return (
    <div className={`bg-[#fdf8f4] ${className}`}>
      <div className="relative bg-gradient-to-r from-[#2c1a0e] to-[#5c3a1e] text-white py-16">
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">
              {filters.category ? `${filters.category} Venues` : 'Find Your Perfect Space'}
            </h1>
            <p className="text-white/80 text-lg mb-8">
              Discover unique venues for meetings, photoshoots, events, and productions
            </p>
            
            <div className="relative max-w-2xl mx-auto">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-[#9a7a60]" size={20} />
              <input
                type="text"
                placeholder="Search by city, venue name, or keyword..."
                value={filters.searchQuery}
                onChange={(e) => setFilters(prev => ({ ...prev, searchQuery: e.target.value }))}
                className="w-full pl-12 pr-4 py-4 rounded-2xl bg-white text-[#2c1a0e] placeholder:text-[#9a7a60] focus:outline-none focus:ring-2 focus:ring-[#c2773b] shadow-lg text-lg"
              />
            </div>
          </div>
        </div>
      </div>

      <div 
        ref={filtersRef}
        className={`bg-white border-b border-[#ede5da] transition-all duration-300 ${
          isFilterSticky ? 'sticky top-20 z-40 shadow-sm' : ''
        }`}
      >
        <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-hide flex-1">
              <button
                onClick={() => setFilters(prev => ({ ...prev, category: null }))}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  !filters.category
                    ? 'bg-[#c2773b] text-white'
                    : 'bg-[#f5ede3] text-[#5c3a1e] hover:bg-[#fce8cc]'
                }`}
              >
                All Spaces
              </button>
              {categories.slice(0, 8).map((category) => (
                <button
                  key={category.name}
                  onClick={() => handleCategoryClick(category.name)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                    filters.category === category.name
                      ? 'bg-[#c2773b] text-white'
                      : 'bg-[#f5ede3] text-[#5c3a1e] hover:bg-[#fce8cc]'
                  }`}
                >
                  {getCategoryIcon(category.name)}
                  {category.name}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="appearance-none px-4 py-2 pr-8 border border-[#ede5da] rounded-lg text-sm text-[#2c1a0e] bg-white focus:outline-none focus:ring-2 focus:ring-[#c2773b] cursor-pointer"
                >
                  <option value="recommended">Recommended</option>
                  <option value="popular">Most Popular</option>
                  <option value="rating">Top Rated</option>
                  <option value="price_low">Price: Low to High</option>
                  <option value="price_high">Price: High to Low</option>
                  <option value="capacity">Largest Capacity</option>
                </select>
                <ChevronDown size={14} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#7a5c40]" />
              </div>

              <button
                onClick={() => setShowFilters(!showFilters)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  showFilters 
                    ? 'bg-[#c2773b] text-white' 
                    : 'border border-[#ede5da] text-[#5c3a1e] hover:bg-[#f5ede3]'
                }`}
              >
                <Filter size={16} />
                Filters
                {/* {Object.values(filters).some(v => v !== null && v !== '' && v !== false && v !== []) && (
                  <span className="w-2 h-2 bg-[#c2773b] rounded-full" />
                )} */}
              </button>

              <div className="hidden sm:flex items-center gap-1 border-l border-[#ede5da] pl-3">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-lg transition-colors ${
                    viewMode === 'grid' 
                      ? 'bg-[#c2773b] text-white' 
                      : 'text-[#5c3a1e] hover:bg-[#f5ede3]'
                  }`}
                >
                  <Grid3x3 size={18} />
                </button>
                {showMap && (
                  <button
                    onClick={() => setViewMode('map')}
                    className={`p-2 rounded-lg transition-colors ${
                      viewMode === 'map' 
                        ? 'bg-[#c2773b] text-white' 
                        : 'text-[#5c3a1e] hover:bg-[#f5ede3]'
                    }`}
                  >
                    <MapIcon size={18} />
                  </button>
                )}
              </div>

              <button
                onClick={() => setShowMobileFilters(true)}
                className="lg:hidden flex items-center gap-2 px-4 py-2 bg-[#f5ede3] rounded-lg text-[#5c3a1e]"
              >
                <SlidersHorizontal size={18} />
                Filters
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex gap-8">
          {showFilters && (
            <div className="hidden lg:block w-80 flex-shrink-0">
              <div className="bg-white rounded-2xl border border-[#ede5da] p-6 sticky top-40">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="font-semibold text-[#2c1a0e] text-lg">Filters</h2>
                  <button
                    onClick={clearFilters}
                    className="text-sm text-[#c2773b] hover:text-[#a85e28] transition-colors"
                  >
                    Clear all
                  </button>
                </div>

                <div className="mb-8">
                  <h3 className="font-medium text-[#2c1a0e] mb-4">Price per hour</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-[#5c3a1e]">${priceRange[0]}</span>
                      <span className="text-[#5c3a1e]">${priceRange[1]}+</span>
                    </div>
                    <input
                      type="range"
                      min="0"
                      max="1000"
                      step="25"
                      value={priceRange[1]}
                      onChange={(e) => {
                        const newRange: [number, number] = [priceRange[0], parseInt(e.target.value)];
                        setPriceRange(newRange);
                        setFilters(prev => ({ ...prev, priceRange: newRange }));
                      }}
                      className="w-full h-2 bg-[#ede5da] rounded-lg appearance-none cursor-pointer accent-[#c2773b]"
                    />
                    <div className="flex gap-2">
                      <input
                        type="number"
                        value={priceRange[0]}
                        onChange={(e) => {
                          const val = parseInt(e.target.value) || 0;
                          setPriceRange([val, priceRange[1]]);
                          setFilters(prev => ({ ...prev, priceRange: [val, priceRange[1]] }));
                        }}
                        className="w-full px-3 py-2 border border-[#ede5da] rounded-lg text-sm text-[#2c1a0e]"
                        placeholder="Min"
                      />
                      <input
                        type="number"
                        value={priceRange[1]}
                        onChange={(e) => {
                          const val = parseInt(e.target.value) || 1000;
                          setPriceRange([priceRange[0], val]);
                          setFilters(prev => ({ ...prev, priceRange: [priceRange[0], val] }));
                        }}
                        className="w-full px-3 py-2 border border-[#ede5da] rounded-lg text-sm text-[#2c1a0e]"
                        placeholder="Max"
                      />
                    </div>
                  </div>
                </div>

                <div className="mb-8">
                  <h3 className="font-medium text-[#2c1a0e] mb-3">Capacity</h3>
                  <div className="grid grid-cols-2 gap-2">
                    {[10, 25, 50, 100, 200, 500].map((cap) => (
                      <button
                        key={cap}
                        onClick={() => setFilters(prev => ({ 
                          ...prev, 
                          capacity: prev.capacity === cap ? null : cap 
                        }))}
                        className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                          filters.capacity === cap
                            ? 'bg-[#c2773b] text-white'
                            : 'bg-[#f5ede3] text-[#5c3a1e] hover:bg-[#fce8cc]'
                        }`}
                      >
                        {cap}+ guests
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mb-8">
                  <h3 className="font-medium text-[#2c1a0e] mb-3">Space type</h3>
                  <div className="flex flex-wrap gap-2">
                    {spaceTypes.map((type) => (
                      <button
                        key={type.value}
                        onClick={() => setFilters(prev => ({ 
                          ...prev, 
                          spaceType: prev.spaceType === type.value ? null : type.value 
                        }))}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                          filters.spaceType === type.value
                            ? 'bg-[#c2773b] text-white'
                            : 'bg-[#f5ede3] text-[#5c3a1e] hover:bg-[#fce8cc]'
                        }`}
                      >
                        {type.icon}
                        {type.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mb-8">
                  <h3 className="font-medium text-[#2c1a0e] mb-3">Time of day</h3>
                  <div className="flex flex-wrap gap-2">
                    {timeOfDayOptions.map((time) => (
                      <button
                        key={time.value}
                        onClick={() => setFilters(prev => ({ 
                          ...prev, 
                          timeOfDay: prev.timeOfDay === time.value ? null : time.value 
                        }))}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                          filters.timeOfDay === time.value
                            ? 'bg-[#c2773b] text-white'
                            : 'bg-[#f5ede3] text-[#5c3a1e] hover:bg-[#fce8cc]'
                        }`}
                      >
                        {time.icon}
                        {time.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="mb-8">
                  <h3 className="font-medium text-[#2c1a0e] mb-3">Amenities</h3>
                  <div className="space-y-2 max-h-64 overflow-y-auto">
                    {allAmenities.map((amenity) => (
                      <label key={amenity} className="flex items-center gap-3 cursor-pointer group">
                        <input
                          type="checkbox"
                          checked={filters.amenities.includes(amenity)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setFilters(prev => ({
                                ...prev,
                                amenities: [...prev.amenities, amenity]
                              }));
                            } else {
                              setFilters(prev => ({
                                ...prev,
                                amenities: prev.amenities.filter(a => a !== amenity)
                              }));
                            }
                          }}
                          className="w-4 h-4 rounded border-[#ede5da] text-[#c2773b] focus:ring-[#c2773b] focus:ring-offset-0"
                        />
                        <span className="flex items-center gap-2 text-sm text-[#5c3a1e] group-hover:text-[#2c1a0e] transition-colors">
                          {amenityIcons[amenity] || <Sparkles size={14} />}
                          {amenity.replace('-', ' ').replace(/-/g, ' ')}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="space-y-4 pt-4 border-t border-[#ede5da]">
                  <label className="flex items-center justify-between cursor-pointer">
                    <span className="text-sm text-[#5c3a1e]">Instant Book</span>
                    <div
                      onClick={() => setFilters(prev => ({ ...prev, instantBook: !prev.instantBook }))}
                      className={`relative w-11 h-6 rounded-full transition-colors cursor-pointer ${
                        filters.instantBook ? 'bg-[#c2773b]' : 'bg-[#ede5da]'
                      }`}
                    >
                      <div
                        className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${
                          filters.instantBook ? 'right-1' : 'left-1'
                        }`}
                      />
                    </div>
                  </label>
                  
                  <label className="flex items-center justify-between cursor-pointer">
                    <span className="text-sm text-[#5c3a1e]">Superhost only</span>
                    <div
                      onClick={() => setFilters(prev => ({ ...prev, superhost: !prev.superhost }))}
                      className={`relative w-11 h-6 rounded-full transition-colors cursor-pointer ${
                        filters.superhost ? 'bg-[#c2773b]' : 'bg-[#ede5da]'
                      }`}
                    >
                      <div
                        className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${
                          filters.superhost ? 'right-1' : 'left-1'
                        }`}
                      />
                    </div>
                  </label>

                  <div>
                    <h3 className="font-medium text-[#2c1a0e] mb-2">Minimum rating</h3>
                    <div className="flex gap-2">
                      {[4.5, 4.0, 3.5].map((rating) => (
                        <button
                          key={rating}
                          onClick={() => setFilters(prev => ({ 
                            ...prev, 
                            rating: prev.rating === rating ? null : rating 
                          }))}
                          className={`flex items-center gap-1 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                            filters.rating === rating
                              ? 'bg-[#c2773b] text-white'
                              : 'bg-[#f5ede3] text-[#5c3a1e] hover:bg-[#fce8cc]'
                          }`}
                        >
                          <Star size={14} className={filters.rating === rating ? 'fill-white' : 'fill-[#c2773b]'} />
                          {rating}+
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="flex-1">
            <div className="flex items-center justify-between mb-6">
              <p className="text-[#5c3a1e]">
                <span className="font-semibold text-[#2c1a0e]">{filteredVenues.length}</span> spaces found
              </p>
              <p className="text-sm text-[#7a5c40] hidden sm:block">
                Showing {displayedVenues.length} of {filteredVenues.length}
              </p>
            </div>

            {(filters.category || filters.amenities.length > 0 || filters.instantBook || filters.superhost || filters.rating || filters.spaceType || filters.timeOfDay || filters.capacity) && (
              <div className="flex flex-wrap gap-2 mb-6">
                {filters.category && (
                  <span className="inline-flex items-center gap-1 px-3 py-1.5 bg-[#f5ede3] rounded-full text-sm text-[#5c3a1e]">
                    {getCategoryIcon(filters.category)}
                    {filters.category}
                    <button
                      onClick={() => setFilters(prev => ({ ...prev, category: null }))}
                      className="ml-1 hover:text-[#c2773b]"
                    >
                      <X size={14} />
                    </button>
                  </span>
                )}
                {filters.capacity && (
                  <span className="inline-flex items-center gap-1 px-3 py-1.5 bg-[#f5ede3] rounded-full text-sm text-[#5c3a1e]">
                    <Users size={14} />
                    {filters.capacity}+ guests
                    <button
                      onClick={() => setFilters(prev => ({ ...prev, capacity: null }))}
                      className="ml-1 hover:text-[#c2773b]"
                    >
                      <X size={14} />
                    </button>
                  </span>
                )}
                {filters.spaceType && (
                  <span className="inline-flex items-center gap-1 px-3 py-1.5 bg-[#f5ede3] rounded-full text-sm text-[#5c3a1e]">
                    {spaceTypes.find(t => t.value === filters.spaceType)?.icon}
                    {spaceTypes.find(t => t.value === filters.spaceType)?.label}
                    <button
                      onClick={() => setFilters(prev => ({ ...prev, spaceType: null }))}
                      className="ml-1 hover:text-[#c2773b]"
                    >
                      <X size={14} />
                    </button>
                  </span>
                )}
                {filters.timeOfDay && filters.timeOfDay !== 'any' && (
                  <span className="inline-flex items-center gap-1 px-3 py-1.5 bg-[#f5ede3] rounded-full text-sm text-[#5c3a1e]">
                    {timeOfDayOptions.find(t => t.value === filters.timeOfDay)?.icon}
                    {timeOfDayOptions.find(t => t.value === filters.timeOfDay)?.label}
                    <button
                      onClick={() => setFilters(prev => ({ ...prev, timeOfDay: null }))}
                      className="ml-1 hover:text-[#c2773b]"
                    >
                      <X size={14} />
                    </button>
                  </span>
                )}
                {filters.amenities.map(amenity => (
                  <span key={amenity} className="inline-flex items-center gap-1 px-3 py-1.5 bg-[#f5ede3] rounded-full text-sm text-[#5c3a1e]">
                    {amenityIcons[amenity] || <Sparkles size={12} />}
                    {amenity.replace('-', ' ')}
                    <button
                      onClick={() => setFilters(prev => ({
                        ...prev,
                        amenities: prev.amenities.filter(a => a !== amenity)
                      }))}
                      className="ml-1 hover:text-[#c2773b]"
                    >
                      <X size={14} />
                    </button>
                  </span>
                ))}
                {filters.instantBook && (
                  <span className="inline-flex items-center gap-1 px-3 py-1.5 bg-[#f5ede3] rounded-full text-sm text-[#5c3a1e]">
                    <Zap size={14} />
                    Instant Book
                    <button
                      onClick={() => setFilters(prev => ({ ...prev, instantBook: false }))}
                      className="ml-1 hover:text-[#c2773b]"
                    >
                      <X size={14} />
                    </button>
                  </span>
                )}
                {filters.superhost && (
                  <span className="inline-flex items-center gap-1 px-3 py-1.5 bg-[#f5ede3] rounded-full text-sm text-[#5c3a1e]">
                    <Crown size={14} />
                    Superhost
                    <button
                      onClick={() => setFilters(prev => ({ ...prev, superhost: false }))}
                      className="ml-1 hover:text-[#c2773b]"
                    >
                      <X size={14} />
                    </button>
                  </span>
                )}
                {filters.rating && (
                  <span className="inline-flex items-center gap-1 px-3 py-1.5 bg-[#f5ede3] rounded-full text-sm text-[#5c3a1e]">
                    <Star size={14} className="fill-[#c2773b]" />
                    {filters.rating}+
                    <button
                      onClick={() => setFilters(prev => ({ ...prev, rating: null }))}
                      className="ml-1 hover:text-[#c2773b]"
                    >
                      <X size={14} />
                    </button>
                  </span>
                )}
                <button
                  onClick={clearFilters}
                  className="px-3 py-1.5 text-sm text-[#c2773b] hover:text-[#a85e28] transition-colors"
                >
                  Clear all
                </button>
              </div>
            )}

            {displayedVenues.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {displayedVenues.map((venue) => (
                  <div
                    key={venue.id}
                    className="group cursor-pointer"
                    onMouseEnter={() => setActiveQuickView(venue.id)}
                    onMouseLeave={() => setActiveQuickView(null)}
                  >
                    <div className="relative rounded-2xl overflow-hidden aspect-[4/3]">
                      <img
                        src={venue.images[0]}
                        alt={venue.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                      
                      <button
                        onClick={() => {
                          if (savedVenues.includes(venue.id)) {
                            handleUnsaveVenue(venue.id);
                          } else {
                            handleSaveVenue(venue.id);
                          }
                        }}
                        className="absolute top-3 right-3 p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:scale-110 transition-transform z-10"
                      >
                        <Heart
                          size={18}
                          className={savedVenues.includes(venue.id) ? 'fill-[#c2773b] text-[#c2773b]' : 'text-[#5c3a1e]'}
                        />
                      </button>

                      <button className="absolute top-3 right-14 p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:scale-110 transition-transform opacity-0 group-hover:opacity-100 z-10">
                        <Share2 size={16} className="text-[#5c3a1e]" />
                      </button>

                      {venue.host.isSuperhost && (
                        <div className="absolute top-3 left-3 px-2.5 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-medium flex items-center gap-1 shadow-lg">
                          <Crown size={10} className="text-[#c2773b]" />
                          <span className="text-[#2c1a0e]">Superhost</span>
                        </div>
                      )}

                      {venue.instantBook && (
                        <div className="absolute bottom-3 right-3 px-2.5 py-1 bg-[#c2773b] text-white rounded-full text-xs font-medium flex items-center gap-1 shadow-lg">
                          <Zap size={10} />
                          <span>Instant Book</span>
                        </div>
                      )}

                      <div className="absolute bottom-3 left-3 px-3 py-1.5 bg-white/90 backdrop-blur-sm rounded-full text-sm font-semibold text-[#2c1a0e] shadow-lg">
                        {formatPrice(venue.price)}<span className="text-xs font-normal text-[#7a5c40]">/hr</span>
                      </div>

                      <div className={`absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent p-4 transform transition-transform duration-300 ${
                        activeQuickView === venue.id ? 'translate-y-0' : 'translate-y-full'
                      }`}>
                        <button className="w-full py-2 bg-white text-[#2c1a0e] rounded-full text-sm font-medium hover:bg-[#c2773b] hover:text-white transition-colors">
                          Quick View
                        </button>
                      </div>
                    </div>

                    <div className="mt-3">
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <h3 className="font-semibold text-[#2c1a0e] line-clamp-1 group-hover:text-[#c2773b] transition-colors">
                            {venue.title}
                          </h3>
                          <p className="text-sm text-[#7a5c40] flex items-center gap-1 mt-0.5">
                            <MapPin size={12} />
                            {venue.location}
                          </p>
                        </div>
                        <div className="flex items-center gap-1 bg-[#f5ede3] px-2 py-1 rounded-full">
                          <Star size={12} className="fill-[#c2773b] text-[#c2773b]" />
                          <span className="text-sm font-medium text-[#2c1a0e]">{venue.rating}</span>
                          <span className="text-xs text-[#7a5c40]">({venue.reviewCount})</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-3 mt-2 text-xs text-[#7a5c40]">
                        <span className="flex items-center gap-1">
                          <Users size={12} />
                          {venue.capacity} guests
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <Layers size={12} />
                          {venue.features.squareFeet} sqft
                        </span>
                      </div>

                      <div className="flex gap-1.5 mt-3">
                        {venue.amenities.slice(0, 4).map((amenity, index) => (
                          <div
                            key={index}
                            className="p-1.5 bg-[#f5ede3] rounded-md text-[#5c3a1e]"
                            title={amenity}
                          >
                            {amenityIcons[amenity] || <Sparkles size={12} />}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <div className="w-24 h-24 mx-auto mb-4 bg-[#f5ede3] rounded-full flex items-center justify-center">
                  <Search size={32} className="text-[#c2773b]" />
                </div>
                <h3 className="text-xl font-semibold text-[#2c1a0e] mb-2">No venues found</h3>
                <p className="text-[#7a5c40] mb-4 max-w-md mx-auto">
                  We couldn&apos;t find any spaces matching your criteria. Try adjusting your filters or search query.
                </p>
                <button
                  onClick={clearFilters}
                  className="px-6 py-2.5 bg-[#c2773b] text-white rounded-lg hover:bg-[#a85e28] transition-colors font-medium"
                >
                  Clear all filters
                </button>
              </div>
            )}

            {filteredVenues.length > 0 && totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 mt-12">
                <button
                  onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                  disabled={currentPage === 1}
                  className={`p-2 border rounded-lg transition-colors ${
                    currentPage === 1
                      ? 'border-[#ede5da] text-[#d4c2b2] cursor-not-allowed'
                      : 'border-[#ede5da] text-[#5c3a1e] hover:border-[#c2773b] hover:text-[#c2773b]'
                  }`}
                >
                  <ArrowLeft size={18} />
                </button>
                
                {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                  let pageNum;
                  if (totalPages <= 5) {
                    pageNum = i + 1;
                  } else if (currentPage <= 3) {
                    pageNum = i + 1;
                  } else if (currentPage >= totalPages - 2) {
                    pageNum = totalPages - 4 + i;
                  } else {
                    pageNum = currentPage - 2 + i;
                  }
                  
                  return (
                    <button
                      key={pageNum}
                      onClick={() => setCurrentPage(pageNum)}
                      className={`w-10 h-10 rounded-lg font-medium transition-colors ${
                        currentPage === pageNum
                          ? 'bg-[#c2773b] text-white'
                          : 'border border-[#ede5da] text-[#5c3a1e] hover:border-[#c2773b] hover:text-[#c2773b]'
                      }`}
                    >
                      {pageNum}
                    </button>
                  );
                })}
                
                <button
                  onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                  disabled={currentPage === totalPages}
                  className={`p-2 border rounded-lg transition-colors ${
                    currentPage === totalPages
                      ? 'border-[#ede5da] text-[#d4c2b2] cursor-not-allowed'
                      : 'border-[#ede5da] text-[#5c3a1e] hover:border-[#c2773b] hover:text-[#c2773b]'
                  }`}
                >
                  <ArrowRight size={18} />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {showMobileFilters && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-[#2c1a0e]/60" onClick={() => setShowMobileFilters(false)} />
          <div className="absolute right-0 top-0 bottom-0 w-full max-w-md bg-white overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-[#ede5da] p-4 flex items-center justify-between">
              <h2 className="font-semibold text-[#2c1a0e] text-lg">Filters</h2>
              <button onClick={() => setShowMobileFilters(false)} className="p-1">
                <X size={20} className="text-[#5c3a1e]" />
              </button>
            </div>
            
            <div className="p-4">
              <div className="mb-6">
                <h3 className="font-medium text-[#2c1a0e] mb-3">Price per hour</h3>
                <div className="space-y-2">
                  <input
                    type="range"
                    min="0"
                    max="1000"
                    step="25"
                    value={priceRange[1]}
                    onChange={(e) => {
                      const newRange: [number, number] = [priceRange[0], parseInt(e.target.value)];
                      setPriceRange(newRange);
                      setFilters(prev => ({ ...prev, priceRange: newRange }));
                    }}
                    className="w-full accent-[#c2773b]"
                  />
                  <div className="flex gap-2">
                    <input
                      type="number"
                      value={priceRange[0]}
                      onChange={(e) => {
                        const val = parseInt(e.target.value) || 0;
                        setPriceRange([val, priceRange[1]]);
                        setFilters(prev => ({ ...prev, priceRange: [val, priceRange[1]] }));
                      }}
                      className="w-full px-3 py-2 border border-[#ede5da] rounded-lg text-sm"
                      placeholder="Min"
                    />
                    <input
                      type="number"
                      value={priceRange[1]}
                      onChange={(e) => {
                        const val = parseInt(e.target.value) || 1000;
                        setPriceRange([priceRange[0], val]);
                        setFilters(prev => ({ ...prev, priceRange: [priceRange[0], val] }));
                      }}
                      className="w-full px-3 py-2 border border-[#ede5da] rounded-lg text-sm"
                      placeholder="Max"
                    />
                  </div>
                </div>
              </div>

              <div className="mb-6">
                <h3 className="font-medium text-[#2c1a0e] mb-3">Capacity</h3>
                <div className="grid grid-cols-3 gap-2">
                  {[10, 25, 50, 100, 200, 500].map((cap) => (
                    <button
                      key={cap}
                      onClick={() => setFilters(prev => ({ 
                        ...prev, 
                        capacity: prev.capacity === cap ? null : cap 
                      }))}
                      className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                        filters.capacity === cap
                          ? 'bg-[#c2773b] text-white'
                          : 'bg-[#f5ede3] text-[#5c3a1e]'
                      }`}
                    >
                      {cap}+
                    </button>
                  ))}
                </div>
              </div>

              <div className="mb-6">
                <h3 className="font-medium text-[#2c1a0e] mb-3">Amenities</h3>
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {allAmenities.map((amenity) => (
                    <label key={amenity} className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={filters.amenities.includes(amenity)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setFilters(prev => ({
                              ...prev,
                              amenities: [...prev.amenities, amenity]
                            }));
                          } else {
                            setFilters(prev => ({
                              ...prev,
                              amenities: prev.amenities.filter(a => a !== amenity)
                            }));
                          }
                        }}
                        className="w-4 h-4 rounded border-[#ede5da] text-[#c2773b]"
                      />
                      <span className="text-sm text-[#5c3a1e] capitalize">{amenity.replace('-', ' ')}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="space-y-4 mb-6">
                <label className="flex items-center justify-between cursor-pointer">
                  <span className="text-sm text-[#5c3a1e]">Instant Book</span>
                  <div
                    onClick={() => setFilters(prev => ({ ...prev, instantBook: !prev.instantBook }))}
                    className={`relative w-11 h-6 rounded-full transition-colors cursor-pointer ${
                      filters.instantBook ? 'bg-[#c2773b]' : 'bg-[#ede5da]'
                    }`}
                  >
                    <div
                      className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${
                        filters.instantBook ? 'right-1' : 'left-1'
                      }`}
                    />
                  </div>
                </label>
                
                <label className="flex items-center justify-between cursor-pointer">
                  <span className="text-sm text-[#5c3a1e]">Superhost only</span>
                  <div
                    onClick={() => setFilters(prev => ({ ...prev, superhost: !prev.superhost }))}
                    className={`relative w-11 h-6 rounded-full transition-colors cursor-pointer ${
                      filters.superhost ? 'bg-[#c2773b]' : 'bg-[#ede5da]'
                    }`}
                  >
                    <div
                      className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${
                        filters.superhost ? 'right-1' : 'left-1'
                      }`}
                    />
                  </div>
                </label>
              </div>

              <div className="flex gap-3 pt-4 border-t border-[#ede5da]">
                <button
                  onClick={clearFilters}
                  className="flex-1 px-4 py-2.5 border border-[#ede5da] rounded-lg text-[#5c3a1e] font-medium hover:bg-[#f5ede3] transition-colors"
                >
                  Clear all
                </button>
                <button
                  onClick={() => setShowMobileFilters(false)}
                  className="flex-1 px-4 py-2.5 bg-[#c2773b] text-white rounded-lg font-medium hover:bg-[#a85e28] transition-colors"
                >
                  Show {filteredVenues.length} spaces
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
};