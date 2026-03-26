"use client"
import React from 'react';
import { CheckCircle2 } from 'lucide-react';

export const CtaSection: React.FC = () => {
  return (
    <section className="py-20 bg-gradient-to-r from-[#c2773b] to-[#a85e28] text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-4xl md:text-5xl font-bold mb-6">List Your Space</h2>
        <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
          Join thousands of hosts earning extra income by sharing their unique spaces
        </p>
        <div className="flex flex-wrap gap-4 justify-center">
          <button className="px-8 py-4 bg-white text-[#2c1a0e] rounded-full font-medium hover:bg-gray-100 transition-colors">
            Get Started
          </button>
          <button className="px-8 py-4 border-2 border-white text-white rounded-full font-medium hover:bg-white/10 transition-colors">
            Learn More
          </button>
        </div>
        <div className="mt-12 flex items-center justify-center gap-8 text-sm">
          <div className="flex items-center gap-2">
            <CheckCircle2 size={16} className="text-[#c2773b]" />
            <span>Easy setup</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 size={16} className="text-[#c2773b]" />
            <span>No hidden fees</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircle2 size={16} className="text-[#c2773b]" />
            <span>Dedicated support</span>
          </div>
        </div>
      </div>
    </section>
  );
};