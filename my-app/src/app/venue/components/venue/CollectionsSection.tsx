"use client"
import React from 'react';
import { Collection } from '../../types/venue';

interface CollectionsSectionProps {
  collectionsRef: React.RefObject<HTMLDivElement>;
  collections: Collection[];
}

const CollectionCard: React.FC<{ collection: Collection }> = ({ collection }) => (
  <div className="relative rounded-2xl overflow-hidden group cursor-pointer">
    <img 
      src={collection.image}
      alt={collection.title}
      className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-[#2c1a0e]/80 via-[#2c1a0e]/40 to-transparent" />
    <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
      <h3 className="font-semibold text-xl mb-1">{collection.title}</h3>
      <p className="text-white/80 text-sm mb-2">{collection.description}</p>
      <p className="text-sm text-white/60">{collection.venueCount} spaces</p>
      <button className="mt-4 px-4 py-2 bg-[#c2773b] text-white rounded-full text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity hover:bg-[#a85e28]">
        Explore Collection
      </button>
    </div>
  </div>
);

export const CollectionsSection: React.FC<CollectionsSectionProps> = ({ collectionsRef, collections }) => {
  return (
    <section ref={collectionsRef} className="py-20 bg-[#f5ede3]">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-sm font-semibold uppercase tracking-wider text-[#c2773b]">Collections</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4 text-[#2c1a0e]">Curated Just for You</h2>
          <p className="text-[#5c3a1e] max-w-2xl mx-auto">
            Hand-picked collections of the most inspiring spaces for every occasion
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 animate-[slide-up_2s_ease-out_2s_forwards]">
          {collections.map((collection) => (
            <CollectionCard key={collection.id} collection={collection} />
          ))}
        </div>
      </div>
    </section>
  );
};