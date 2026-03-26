"use client"
import React, { useState } from 'react';
import { Sparkles, ArrowRight, Camera, Calendar, Users, Search, MapPin } from 'lucide-react';
import Link from 'next/link';

interface HeroSectionProps {
  heroRef: React.RefObject<HTMLDivElement>;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ heroRef }) => {
  const [selectedLocation, setSelectedLocation] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedGuests, setSelectedGuests] = useState(1);

  const handleSearch = () => {
    console.log('Searching:', { selectedLocation, selectedDate, selectedGuests });
  };

  return (
    <section 
      ref={heroRef} 
      className="relative h-screen min-h-[800px] mt-20 flex items-center justify-center overflow-hidden"
    >
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-black/30 z-10" />
        <img 
          src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80"
          alt="Hero background"
          className="w-full h-full object-cover scale-105 transition-transform duration-[20s] hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-amber-950/90 via-amber-900/50 to-transparent z-20" />
      </div>

      <div className="relative z-30 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full mb-6 border border-white/20 opacity-0 animate-[fade-in_1s_ease-out_forwards]">
            <Sparkles size={16} className="text-amber-300" />
            <span className="text-sm font-medium text-white/90">Premium Venue Marketplace</span>
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
            <span className="text-white block opacity-0 animate-[slide-up_0.8s_ease-out_forwards]">Find Your Perfect</span>
            <span className="block mt-2 opacity-0 animate-[slide-up_0.8s_ease-out_0.1s_forwards]">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-amber-300 to-amber-400">
                Creative Space
              </span>
            </span>
          </h1>

          <p className="text-lg md:text-xl text-white/80 mb-10 max-w-2xl mx-auto leading-relaxed opacity-0 animate-[slide-up_0.8s_ease-out_0.2s_forwards]">
            Discover thousands of unique venues for photoshoots, events, and productions. 
            Book instantly with complete peace of mind.
          </p>
          
          <div className="max-w-3xl mx-auto mb-12 opacity-0 animate-[slide-up_0.8s_ease-out_0.3s_forwards]">
            <div className="flex items-center bg-white rounded-2xl shadow-2xl hover:shadow-3xl transition-all duration-300 p-1">
              <div className="flex-1 px-6 py-4 rounded-l-2xl hover:bg-amber-50/50 transition-colors cursor-pointer group">
                <p className="text-xs font-medium text-gray-500 flex items-center gap-1 mb-1 group-hover:text-[#c2773b] transition-colors">
                  <MapPin size={12} className="text-[#c2773b]" />
                  Where
                </p>
                <input 
                  type="text" 
                  placeholder="Search destinations"
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className="w-full outline-none bg-transparent text-sm text-gray-800 placeholder:text-gray-400"
                />
              </div>

              <div className="flex-1 px-6 py-4 hover:bg-amber-50/50 transition-colors cursor-pointer border-l border-gray-200 group">
                <p className="text-xs font-medium text-gray-500 flex items-center gap-1 mb-1 group-hover:text-[#c2773b] transition-colors">
                  <Calendar size={12} className="text-[#c2773b]" />
                  Date
                </p>
                <input 
                  type="text" 
                  placeholder="Add dates"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full outline-none bg-transparent text-sm text-gray-800 placeholder:text-gray-400"
                />
              </div>

              <div className="flex-1 px-6 py-4 hover:bg-amber-50/50 transition-colors cursor-pointer border-l border-gray-200 group">
                <p className="text-xs font-medium text-gray-500 flex items-center gap-1 mb-1 group-hover:text-[#c2773b] transition-colors">
                  <Users size={12} className="text-[#c2773b]" />
                  Guests
                </p>
                <div className="flex items-center">
                  <input 
                    type="number" 
                    placeholder="Add guests"
                    value={selectedGuests}
                    onChange={(e) => setSelectedGuests(Number(e.target.value))}
                    className="w-full outline-none bg-transparent text-sm text-gray-800 placeholder:text-gray-400 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                    min="1"
                  />
                </div>
              </div>

              <button 
                onClick={handleSearch}
                className="p-4 m-1 bg-[#c2773b] text-white rounded-xl hover:bg-[#a85e28] transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl"
              >
                <Search size={24} />
              </button>
            </div>

            <div className="flex flex-wrap gap-3 mt-4 justify-center">
              {['Los Angeles', 'New York', 'Miami', 'Chicago', 'Austin', 'Seattle'].map((city) => (
                <button
                  key={city}
                  onClick={() => setSelectedLocation(city)}
                  className="px-4 py-2 text-sm bg-white/10 backdrop-blur-sm rounded-full border border-white/20 text-white hover:bg-white/20 transition-all duration-300 hover:scale-105 hover:border-amber-300/50"
                >
                  📍 {city}
                </button>
              ))}
            </div>

            <div className="flex gap-2 mt-3 justify-center">
              <button className="px-3 py-1 text-xs bg-white/10 backdrop-blur-sm rounded-full text-white/80 hover:bg-white/20 transition-colors">
                🎬 Photoshoot
              </button>
              <button className="px-3 py-1 text-xs bg-white/10 backdrop-blur-sm rounded-full text-white/80 hover:bg-white/20 transition-colors">
                💼 Corporate
              </button>
              <button className="px-3 py-1 text-xs bg-white/10 backdrop-blur-sm rounded-full text-white/80 hover:bg-white/20 transition-colors">
                🎉 Party
              </button>
              <button className="px-3 py-1 text-xs bg-white/10 backdrop-blur-sm rounded-full text-white/80 hover:bg-white/20 transition-colors">
                🎨 Workshop
              </button>
            </div>
          </div>

          <div className="flex flex-wrap gap-4 justify-center mb-12 opacity-0 animate-[slide-up_0.8s_ease-out_0.4s_forwards]">
            <Link href="/venue-listing">
            <button className="group px-8 py-4 bg-white text-amber-950 rounded-full font-semibold hover:bg-amber-50 transition-all duration-300 flex items-center gap-2 shadow-lg hover:shadow-xl">
              Explore Spaces
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
            </Link>
            <Link href="/create-venue">
            <button className="px-8 py-4 backdrop-blur-sm bg-white/10 border border-white/30 text-white rounded-full font-semibold hover:bg-white/20 transition-all duration-300">
              List Your Space
            </button>
            </Link>
          </div>

          <div className="grid grid-cols-3 gap-8 md:gap-12 opacity-0 animate-[slide-up_0.8s_ease-out_0.5s_forwards] max-w-2xl mx-auto">
            <div className="text-center group cursor-default">
              <div className="text-3xl md:text-4xl font-bold text-white mb-1 group-hover:scale-110 transition-transform duration-300">50K+</div>
              <div className="text-sm md:text-base text-white/60 flex items-center gap-2 justify-center">
                <Camera size={16} className="text-amber-300 group-hover:rotate-12 transition-transform" />
                <span>Spaces</span>
              </div>
            </div>
            <div className="text-center group cursor-default">
              <div className="text-3xl md:text-4xl font-bold text-white mb-1 group-hover:scale-110 transition-transform duration-300">2M+</div>
              <div className="text-sm md:text-base text-white/60 flex items-center gap-2 justify-center">
                <Users size={16} className="text-amber-300 group-hover:rotate-12 transition-transform" />
                <span>Customers</span>
              </div>
            </div>
            <div className="text-center group cursor-default">
              <div className="text-3xl md:text-4xl font-bold text-white mb-1 group-hover:scale-110 transition-transform duration-300">4.9</div>
              <div className="text-sm md:text-base text-white/60 flex items-center gap-2 justify-center">
                <Calendar size={16} className="text-amber-300 group-hover:rotate-12 transition-transform" />
                <span>Reviews</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-30 animate-bounce">
        <div className="w-6 h-10 rounded-full border-2 border-white/30 backdrop-blur-sm flex justify-center">
          <div className="w-1 h-2 bg-white/60 rounded-full mt-2 animate-pulse" />
        </div>
      </div>

      <div className="absolute top-1/4 right-0 w-64 h-64 bg-amber-500/10 rounded-full blur-3xl z-20 animate-pulse" />
      <div className="absolute bottom-1/4 left-0 w-96 h-96 bg-amber-600/10 rounded-full blur-3xl z-20 animate-pulse" />
    </section>
  );
};