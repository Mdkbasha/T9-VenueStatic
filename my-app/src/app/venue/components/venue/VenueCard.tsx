"use client"
import React, { useState } from 'react';
import {
  Heart, Share2, MapPin, Users, Clock, Star,
  Layers, Crown, Zap, BadgeCheck, ChevronLeft,
  ChevronRight, X
} from 'lucide-react';
import { Venue } from '../../types/venue';
import { getAmenityIcon } from '../../utils/venueUtils';
import Link from 'next/link';

interface VenueCardProps {
  venue: Venue;
  savedVenues: string[];
  setSavedVenues: React.Dispatch<React.SetStateAction<string[]>>;
}

export const VenueCard: React.FC<VenueCardProps> = ({ venue, savedVenues, setSavedVenues }) => {
  const [isLiked, setIsLiked] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [showQuickView, setShowQuickView] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  const handleLike = (e: React.MouseEvent) => {
    e.preventDefault();
    setIsLiked(!isLiked);
    if (!isLiked) {
      setSavedVenues([...savedVenues, venue.id]);
    } else {
      setSavedVenues(savedVenues.filter(id => id !== venue.id));
    }
  };

  return (
    <div 
      className="group cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Link href="/venue-detail/1234">
      <div className="relative rounded-xl overflow-hidden aspect-square">
        <img 
          src={venue.images[currentImageIndex]} 
          alt={venue.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        
        <div className="absolute inset-0 bg-gradient-to-t from-[#2c1a0e]/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        
        <button 
          onClick={handleLike}
          className="absolute top-3 right-3 p-2.5 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:scale-110 transition-transform z-10"
        >
          <Heart 
            size={20} 
            className={isLiked ? 'fill-[#c2773b] text-[#c2773b]' : 'text-[#5c3a1e]'}
          />
        </button>

        <button className="absolute top-3 right-14 p-2.5 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:scale-110 transition-transform opacity-0 group-hover:opacity-100 z-10">
          <Share2 size={16} className="text-[#5c3a1e]" />
        </button>

        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex justify-between px-2 opacity-0 group-hover:opacity-100 transition-opacity z-10">
          <button 
            onClick={(e) => {
              e.preventDefault();
              setCurrentImageIndex((prev) => 
                prev === 0 ? venue.images.length - 1 : prev - 1
              );
            }}
            className="p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:scale-110 transition-transform"
          >
            <ChevronLeft size={16} className="text-[#5c3a1e]" />
          </button>
          <button 
            onClick={(e) => {
              e.preventDefault();
              setCurrentImageIndex((prev) => 
                prev === venue.images.length - 1 ? 0 : prev + 1
              );
            }}
            className="p-2 bg-white/90 backdrop-blur-sm rounded-full shadow-lg hover:scale-110 transition-transform"
          >
            <ChevronRight size={16} className="text-[#5c3a1e]" />
          </button>
        </div>

        <div className="absolute bottom-3 left-3 px-2 py-1 bg-[#2c1a0e]/60 backdrop-blur-sm rounded-full text-white text-xs font-medium">
          {currentImageIndex + 1} / {venue.images.length}
        </div>

        {venue.host.isSuperhost && (
          <div className="absolute top-3 left-3 px-3 py-1.5 bg-white/90 backdrop-blur-sm rounded-full text-xs font-medium flex items-center gap-1 shadow-lg">
            <Crown size={12} className="text-[#c2773b]" />
            <span className="text-[#2c1a0e]">Superhost</span>
          </div>
        )}

        {venue.instantBook && (
          <div className="absolute bottom-3 right-3 px-3 py-1.5 bg-[#c2773b] text-white rounded-full text-xs font-medium flex items-center gap-1 shadow-lg">
            <Zap size={12} />
            <span>Instant Book</span>
          </div>
        )}

        <button 
          onClick={() => setShowQuickView(true)}
          className="absolute inset-x-0 bottom-0 py-3 bg-[#2c1a0e]/80 text-white text-sm font-medium translate-y-full group-hover:translate-y-0 transition-transform duration-300"
        >
          Quick View
        </button>
      </div>

      <div className="mt-3">
        <div className="flex justify-between items-start">
          <div>
            <h3 className="font-medium text-[#2c1a0e] line-clamp-1 group-hover:text-[#c2773b] transition-colors">
              {venue.title}
            </h3>
            <p className="text-sm text-[#7a5c40] flex items-center gap-1 mt-0.5">
              <MapPin size={14} />
              {venue.location}
            </p>
          </div>
          <div className="flex items-center gap-1 bg-[#f5ede3] px-2 py-1 rounded-full">
            <Star size={14} className="fill-current text-[#c2773b]" />
            <span className="text-sm font-medium text-[#2c1a0e]">{venue.rating}</span>
            <span className="text-sm text-[#7a5c40]">({venue.reviewCount})</span>
          </div>
        </div>

        <div className="flex items-center gap-3 mt-2 text-sm text-[#7a5c40]">
          <span className="flex items-center gap-1">
            <Users size={14} />
            {venue.capacity} guests
          </span>
          <span>•</span>
          <span className="flex items-center gap-1">
            <Clock size={14} />
            {venue.priceUnit}
          </span>
          {venue.features.squareFeet && (
            <>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Layers size={14} />
                {venue.features.squareFeet} sqft
              </span>
            </>
          )}
        </div>

        <div className="flex gap-2 mt-3">
          {venue.amenities.slice(0, 4).map((amenity, index) => (
            <div 
              key={index}
              className="p-1.5 bg-[#f5ede3] rounded-md text-[#5c3a1e] hover:bg-[#fce8cc] transition-colors"
              title={amenity}
            >
              {getAmenityIcon(amenity)}
            </div>
          ))}
          {venue.amenities.length > 4 && (
            <div className="p-1.5 bg-[#f5ede3] rounded-md text-[#5c3a1e] text-xs font-medium flex items-center">
              +{venue.amenities.length - 4}
            </div>
          )}
        </div>

        <div className="flex gap-1 mt-3 flex-wrap">
          {venue.tags.slice(0, 3).map((tag, index) => (
            <span 
              key={index}
              className="px-2 py-1 bg-[#f5ede3] rounded-full text-xs text-[#5c3a1e]"
            >
              #{tag}
            </span>
          ))}
        </div>

        <div className="mt-3 flex items-center justify-between">
          <div>
            <span className="font-semibold text-[#2c1a0e] text-lg">${venue.price}</span>
            <span className="text-[#7a5c40] text-sm">/{venue.priceUnit}</span>
          </div>
          
          <div className="flex items-center gap-2">
            <img 
              src={venue.host.avatar}
              alt={venue.host.name}
              className="w-6 h-6 rounded-full object-cover"
            />
            {venue.host.verified && (
              <BadgeCheck size={14} className="text-[#c2773b]" />
            )}
          </div>
        </div>
      </div>

      {showQuickView && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-[#2c1a0e]/60" onClick={() => setShowQuickView(false)} />
          <div className="relative bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            <button 
              onClick={() => setShowQuickView(false)}
              className="absolute top-4 right-4 p-2 bg-white rounded-full shadow-lg z-10"
            >
              <X size={20} className="text-[#2c1a0e]" />
            </button>
            <div className="p-6">
              <h2 className="text-2xl font-semibold text-[#2c1a0e] mb-4">{venue.title}</h2>
            </div>
          </div>
        </div>
      )}
      </Link>
    </div>
  );
};