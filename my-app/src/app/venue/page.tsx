"use client"
import React, { useState, useEffect, useRef } from 'react';
import { venues, categories, testimonials, cities, collections } from '@/app/venue/data/venueData';
import {Header} from '@/app/venue/components/venue/Header';
import { HeroSection } from '@/app/venue/components/venue/HeroSection';
import { CategoriesSection } from '@/app/venue/components/venue/CategoriesSection';
import { FeaturedSection } from '@/app/venue/components/venue/FeaturedSection';
import { CollectionsSection } from '@/app/venue/components/venue/CollectionsSection';
import { CitiesSection } from '@/app/venue/components/venue/CitiesSection';
import { HowItWorksSection } from '@/app/venue/components/venue/HowItWorksSection';
import { TestimonialsSection } from '@/app/venue/components/venue/TestimonialsSection';
import { CtaSection } from '@/app/venue/components/venue/CtaSection';
import { Footer } from '@/app/venue/components/venue/Footer';
import { ScrollToTop } from '@/app/venue/components/venue/ScrollToTop';

const VenueLandingPage: React.FC = () => {
  const [filters, setFilters] = useState({
    date: '',
    guests: 2,
    priceRange: [50, 500] as [number, number],
    amenities: [] as string[]
  });
  const [isScrolled, setIsScrolled] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const [selectedLocation, setSelectedLocation] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedGuests, setSelectedGuests] = useState(2);
  const [savedVenues, setSavedVenues] = useState<string[]>([]);

  const heroRef = useRef<HTMLDivElement>(null);
  const categoriesRef = useRef<HTMLDivElement>(null);
  const featuredRef = useRef<HTMLDivElement>(null);
  const collectionsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-white">
      <Header
        isScrolled={isScrolled}
        selectedLocation={selectedLocation}
        setSelectedLocation={setSelectedLocation}
        selectedDate={selectedDate}
        setSelectedDate={setSelectedDate}
        selectedGuests={selectedGuests}
        setSelectedGuests={setSelectedGuests}
        showSearch={showSearch}
        setShowSearch={setShowSearch}
      />

      <HeroSection heroRef={heroRef} />
      <CategoriesSection categoriesRef={categoriesRef} categories={categories} />
      <FeaturedSection
        featuredRef={featuredRef}
        venues={venues}
        savedVenues={savedVenues}
        setSavedVenues={setSavedVenues}
      />
      <CollectionsSection collectionsRef={collectionsRef} collections={collections} />
      <CitiesSection cities={cities} />
      <HowItWorksSection />
      <TestimonialsSection testimonials={testimonials} />
      <CtaSection />
      <Footer />
      <ScrollToTop isScrolled={isScrolled} />

      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }

        @keyframes slide-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fade-in 1s ease-out;
        }

        .animate-slide-up {
          animation: slide-up 0.8s ease-out forwards;
          opacity: 0;
        }

        .delay-100 {
          animation-delay: 0.1s;
        }

        .delay-200 {
          animation-delay: 0.2s;
        }

        .delay-300 {
          animation-delay: 0.3s;
        }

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

export default VenueLandingPage;