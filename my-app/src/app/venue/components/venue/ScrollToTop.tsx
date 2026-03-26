"use client"
import React from 'react';
import { ArrowRight } from 'lucide-react';

interface ScrollToTopProps {
  isScrolled: boolean;
}

export const ScrollToTop: React.FC<ScrollToTopProps> = ({ isScrolled }) => {
  return (
    <button 
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className={`fixed bottom-8 right-8 p-4 bg-[#c2773b] text-white rounded-full shadow-lg hover:bg-[#a85e28] transition-all transform ${
        isScrolled ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
      }`}
    >
      <ArrowRight size={20} className="rotate-[-90deg]" />
    </button>
  );
};