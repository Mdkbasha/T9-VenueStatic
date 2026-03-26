"use client"
import React from 'react';
import { ArrowRight, Flame } from 'lucide-react';
import { City } from '../../types/venue';

interface CitiesSectionProps {
  cities: City[];
}

const CityCard: React.FC<{ city: City }> = ({ city }) => (
  <div className="relative rounded-2xl overflow-hidden group cursor-pointer">
    <img 
      src={city.image}
      alt={city.name}
      className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-700"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-[#2c1a0e]/70 via-[#2c1a0e]/20 to-transparent" />
    <div className="absolute bottom-0 left-0 right-0 p-4 text-white">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-semibold text-lg">{city.name}</h3>
          <p className="text-sm text-white/80">{city.venues} spaces</p>
        </div>
        {city.trending && (
          <div className="flex items-center gap-1 bg-[#c2773b]/20 backdrop-blur-sm px-2 py-1 rounded-full text-xs">
            <Flame size={12} className="text-[#c2773b]" />
            <span className="text-white">Trending</span>
          </div>
        )}
      </div>
    </div>
  </div>
);

export const CitiesSection: React.FC<CitiesSectionProps> = ({ cities }) => {
  return (
    <section className="py-20">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
          <div>
            <span className="text-sm font-semibold uppercase tracking-wider text-[#c2773b]">Destinations</span>
            <h2 className="text-3xl md:text-4xl font-bold mt-2 text-[#2c1a0e]">Trending Cities</h2>
          </div>
          {/* <button className="font-medium flex items-center gap-2 hover:gap-3 transition-all text-[#c2773b]">
            View All Cities
            <ArrowRight size={20} />
          </button> */}
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4 animate-[slide-up_2s_ease-out_2s_forwards]">
          {cities.map((city, index) => (
            <CityCard key={index} city={city} />
          ))}
        </div>
      </div>
    </section>
  );
};