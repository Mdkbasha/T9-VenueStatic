"use client"
import React, { useState } from 'react';
import { Search, Bell, Menu, X } from 'lucide-react';
// import Logo from '@/app/headerComponents/Logo';
import { Notification } from '../../types/venue';
import Link from 'next/link';

interface HeaderProps {
  isScrolled: boolean;
  selectedLocation: string;
  setSelectedLocation: (value: string) => void;
  selectedDate: string;
  setSelectedDate: (value: string) => void;
  selectedGuests: number;
  setSelectedGuests: (value: number) => void;
  showSearch: boolean;
  setShowSearch: (value: boolean) => void;
}

export const Header: React.FC<HeaderProps> = ({
  isScrolled,
  selectedLocation,
  setSelectedLocation,
  selectedDate,
  setSelectedDate,
  selectedGuests,
  setSelectedGuests,
  showSearch,
  setShowSearch
}) => {
  const [showNotifications, setShowNotifications] = useState(false);
  const [notifications] = useState<Notification[]>([
    { id: 1, message: 'New booking request', read: false },
    { id: 2, message: 'Special offer: 20% off', read: false }
  ]);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 bg-white/95 backdrop-blur-md ${
      isScrolled ? 'bg-white/95 backdrop-blur-md shadow-sm' : 'bg-transparent'
    }`}>
      <div className="mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* <Logo /> */}

          <div className="flex-1 max-w-2xl mx-8 hidden lg:block">
            <div className="flex items-center bg-white border-2 rounded-full shadow-lg hover:shadow-xl transition-shadow" style={{ borderColor: '' }}>
              <div className="flex-1 px-6 py-3 border-r rounded-l-full transition-colors cursor-pointer" style={{ borderColor: '#ede5da' }}>
                <p className="text-xs font-medium" style={{ color: '#2c1a0e' }}>Where</p>
                <input 
                  type="text" 
                  placeholder="Search destinations"
                  value={selectedLocation}
                  onChange={(e) => setSelectedLocation(e.target.value)}
                  className="w-full outline-none bg-transparent text-sm"
                  style={{ color: '#2c1a0e' }}
                />
              </div>
              <div className="flex-1 px-6 py-3 border-r transition-colors cursor-pointer" style={{ borderColor: '#ede5da' }}>
                <p className="text-xs font-medium" style={{ color: '#2c1a0e' }}>Date</p>
                <input 
                  type="text" 
                  placeholder="Add dates"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full outline-none bg-transparent text-sm"
                  style={{ color: '#2c1a0e' }}
                />
              </div>
              <div className="flex-1 px-6 py-3 transition-colors cursor-pointer">
                <p className="text-xs font-medium" style={{ color: '#2c1a0e' }}>Guests</p>
                <div className="flex items-center justify-between">
                  <input 
                    type="number" 
                    placeholder="Add guests"
                    value={selectedGuests}
                    onChange={(e) => setSelectedGuests(Number(e.target.value))}
                    className="w-full outline-none bg-transparent text-sm"
                    style={{ color: '#2c1a0e' }}
                    min="1"
                  />
                </div>
              </div>
              <button className="p-3 m-2 text-white rounded-full hover:opacity-90 transition-colors bg-[#c2773b]">
                <Search size={20} />
              </button>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Link href="/create-venue">
            <button className="px-4 py-2 text-sm font-medium hover:bg-[#c2773b] hover:text-white border-2 border-[#c2773b] rounded-full hidden md:block transition-colors text-[#2c1a0e]">
              List your space
            </button>
            </Link>
            
            <div className="relative">
              <button 
                onClick={() => setShowNotifications(!showNotifications)}
                className="p-2 rounded-full relative transition-colors" style={{ color: '#2c1a0e' }}
              >
                <Bell size={20} />
                {notifications.filter(n => !n.read).length > 0 && (
                  <span className="absolute top-1 right-1 w-2 h-2 rounded-full" style={{ backgroundColor: '#c2773b' }} />
                )}
              </button>
              
              {showNotifications && (
                <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-xl border py-2" style={{ borderColor: '#ede5da' }}>
                  {notifications.map(notification => (
                    <div key={notification.id} className="px-4 py-3 hover:bg-[#f5ede3] cursor-pointer">
                      <p className="text-sm" style={{ color: '#2c1a0e' }}>{notification.message}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <button className="flex items-center gap-2 p-2 rounded-full transition-colors" style={{ color: '#2c1a0e' }}>
              <Menu size={20} />
              <div className="w-8 h-8 bg-[#d4c2b2] rounded-full overflow-hidden">
                <img 
                  src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&q=80"
                  alt="User"
                  className="w-full h-full object-cover"
                />
              </div>
            </button>
          </div>
        </div>
      </div>

      <div className="lg:hidden fixed top-20 left-0 right-0 bg-white border-b z-40 px-4 py-3" style={{ borderColor: '#ede5da' }}>
        <button 
          onClick={() => setShowSearch(true)}
          className="w-full flex items-center gap-3 p-3 border rounded-full shadow-sm" style={{ borderColor: '#d4c2b2' }}
        >
          <Search size={20} style={{ color: '#9a7a60' }} />
          <span style={{ color: '#7a5c40' }}>Where to?</span>
        </button>
      </div>

      {showSearch && (
        <div className="fixed inset-0 z-50 bg-white lg:hidden">
          <div className="p-4">
            <div className="flex items-center gap-4 mb-4">
              <button onClick={() => setShowSearch(false)}>
                <X size={24} style={{ color: '#2c1a0e' }} />
              </button>
              <h2 className="text-lg font-semibold" style={{ color: '#2c1a0e' }}>Search</h2>
            </div>
            <input 
              type="text"
              placeholder="Search destinations"
              className="w-full p-3 border rounded-lg" style={{ borderColor: '#d4c2b2' }}
            />
          </div>
        </div>
      )}
    </header>
  );
};