import {
  Wifi, Monitor, Coffee, MapPin, Volume2, GlassWater,
  Sun, Utensils, Lamp, Camera, UserRound, Settings,
  Music, Mic, Palette, Theater, PartyPopper
} from 'lucide-react';
import React from 'react';

export const getAmenityIcon = (amenity: string): React.ReactNode => {
  switch(amenity) {
    case 'wifi':
      return React.createElement(Wifi, { size: 16 });
    case 'projector':
      return React.createElement(Monitor, { size: 16 });
    case 'kitchen':
      return React.createElement(Coffee, { size: 16 });
    case 'parking':
      return React.createElement(MapPin, { size: 16 });
    case 'sound-system':
      return React.createElement(Volume2, { size: 16 });
    case 'bar':
      return React.createElement(GlassWater, { size: 16 });
    case 'outdoor':
      return React.createElement(Sun, { size: 16 });
    case 'catering':
      return React.createElement(Utensils, { size: 16 });
    case 'lighting':
      return React.createElement(Lamp, { size: 16 });
    case 'backdrops':
      return React.createElement(Camera, { size: 16 });
    case 'dressing-room':
      return React.createElement(UserRound, { size: 16 });
    case 'equipment':
      return React.createElement(Settings, { size: 16 });
    case 'pro-audio':
      return React.createElement(Volume2, { size: 16 });
    case 'instruments':
      return React.createElement(Music, { size: 16 });
    case 'isolation-booth':
      return React.createElement(Mic, { size: 16 });
    case 'mixing-board':
      return React.createElement(Settings, { size: 16 });
    case 'vocal-booth':
      return React.createElement(Mic, { size: 16 });
    case 'gallery-lighting':
      return React.createElement(Lamp, { size: 16 });
    case 'wine-fridge':
      return React.createElement(GlassWater, { size: 16 });
    case 'curator':
      return React.createElement(UserRound, { size: 16 });
    case 'art-walls':
      return React.createElement(Palette, { size: 16 });
    case 'stage':
      return React.createElement(Theater, { size: 16 });
    case 'catering-kitchen':
      return React.createElement(Utensils, { size: 16 });
    case 'dance-floor':
      return React.createElement(PartyPopper, { size: 16 });
    case 'valet':
      return React.createElement(MapPin, { size: 16 });
    default:
      return null;
  }
};