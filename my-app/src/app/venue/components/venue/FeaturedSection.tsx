"use client"
import React from 'react';
import { ChevronLeft, ChevronRight, Filter, ArrowRight } from 'lucide-react';
import { Venue } from '../../types/venue';
import { VenueCard } from './VenueCard';
import Link from 'next/link';

interface FeaturedSectionProps {
  featuredRef: React.RefObject<HTMLDivElement>;
  venues: Venue[];
  savedVenues: string[];
  setSavedVenues: React.Dispatch<React.SetStateAction<string[]>>;
}

export const FeaturedSection: React.FC<FeaturedSectionProps> = ({
  featuredRef,
  venues,
  savedVenues,
  setSavedVenues
}) => {
  return (
    <section ref={featuredRef} className="py-20 animate-[slide-up_2s_ease-out_2s_forwards]">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <span className="text-sm font-semibold text-[#c2773b] uppercase tracking-wider">Featured</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 text-[#2c1a0e]">Popular Spaces Near You</h2>
          </div>
          {/* <div className="flex gap-2">
            <button className="p-3 border border-[#d4c2b2] rounded-full hover:border-[#c2773b] transition-colors">
              <ChevronLeft size={20} className="text-[#2c1a0e]" />
            </button>
            <button className="p-3 border border-[#d4c2b2] rounded-full hover:border-[#c2773b] transition-colors">
              <ChevronRight size={20} className="text-[#2c1a0e]" />
            </button>
          </div> */}
        </div>

        <div className="flex items-center gap-4 mb-8 overflow-x-auto pb-2 scrollbar-hide">
          <button className="px-4 py-2 bg-[#c2773b] text-white rounded-full text-sm font-medium whitespace-nowrap">
            All Spaces
          </button>
          <button className="px-4 py-2 border border-[#d4c2b2] rounded-full text-sm font-medium whitespace-nowrap hover:border-[#c2773b] transition-colors text-[#5c3a1e]">
            Most Popular
          </button>
          <button className="px-4 py-2 border border-[#d4c2b2] rounded-full text-sm font-medium whitespace-nowrap hover:border-[#c2773b] transition-colors text-[#5c3a1e]">
            New
          </button>
          <button className="px-4 py-2 border border-[#d4c2b2] rounded-full text-sm font-medium whitespace-nowrap hover:border-[#c2773b] transition-colors text-[#5c3a1e]">
            Top Rated
          </button>
          <button className="px-4 py-2 border border-[#d4c2b2] rounded-full text-sm font-medium whitespace-nowrap hover:border-[#c2773b] transition-colors text-[#5c3a1e]">
            Instant Book
          </button>
          <button className="px-4 py-2 border border-[#d4c2b2] rounded-full text-sm font-medium whitespace-nowrap hover:border-[#c2773b] transition-colors text-[#5c3a1e]">
            <Filter size={16} className="inline mr-1" />
            Filters
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {venues.map((venue) => (
            <VenueCard
              key={venue.id}
              venue={venue}
              savedVenues={savedVenues}
              setSavedVenues={setSavedVenues}
            />
          ))}
        </div>

        <div className="text-center mt-12">
          <Link href="/venue-listing">
          <button className="px-8 py-3 border-2 border-[#c2773b] text-[#c2773b] rounded-full font-medium hover:bg-[#c2773b] hover:text-white transition-colors inline-flex items-center gap-2">
            View All Spaces
            <ArrowRight size={20} />
          </button>
          </Link>
        </div>
      </div>
    </section>
  );
};