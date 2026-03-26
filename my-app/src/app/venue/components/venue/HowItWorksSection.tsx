"use client"
import React from 'react';
import {
  Search, CalendarDays, PartyPopper, Shield,
  BadgeCheck, Clock3, CircleDollarSign
} from 'lucide-react';

export const HowItWorksSection: React.FC = () => {
  return (
    <section className="py-20 bg-gradient-to-br from-[#2c1a0e] to-[#5c3a1e] text-white">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-sm font-semibold text-[#c2773b] uppercase tracking-wider">Simple Process</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4">How Ticket9 Works</h2>
          <p className="text-white/60 max-w-2xl mx-auto">
            Three simple steps to book the perfect space for your next event
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center group">
            <div className="relative mb-6 inline-block">
              <div className="w-20 h-20 bg-white/10 rounded-2xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
                <Search size={32} className="text-white" />
              </div>
              <div className="absolute -top-2 -right-2 w-8 h-8 bg-[#c2773b] rounded-full flex items-center justify-center text-[#2c1a0e] font-bold">
                1
              </div>
            </div>
            <h3 className="text-xl font-semibold mb-3">Find the Perfect Space</h3>
            <p className="text-white/60">
              Search thousands of unique spaces with advanced filters for your specific needs
            </p>
            <div className="mt-4 h-1 w-0 group-hover:w-20 bg-[#c2773b] mx-auto transition-all duration-300" />
          </div>

          <div className="text-center group">
            <div className="relative mb-6 inline-block">
              <div className="w-20 h-20 bg-white/10 rounded-2xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
                <CalendarDays size={32} className="text-white" />
              </div>
              <div className="absolute -top-2 -right-2 w-8 h-8 bg-[#c2773b] rounded-full flex items-center justify-center text-[#2c1a0e] font-bold">
                2
              </div>
            </div>
            <h3 className="text-xl font-semibold mb-3">Book Instantly</h3>
            <p className="text-white/60">
              Easy booking and secure payments with instant confirmation for most spaces
            </p>
            <div className="mt-4 h-1 w-0 group-hover:w-20 bg-[#c2773b] mx-auto transition-all duration-300" />
          </div>

          <div className="text-center group">
            <div className="relative mb-6 inline-block">
              <div className="w-20 h-20 bg-white/10 rounded-2xl flex items-center justify-center mx-auto group-hover:scale-110 transition-transform">
                <PartyPopper size={32} className="text-white" />
              </div>
              <div className="absolute -top-2 -right-2 w-8 h-8 bg-[#c2773b] rounded-full flex items-center justify-center text-[#2c1a0e] font-bold">
                3
              </div>
            </div>
            <h3 className="text-xl font-semibold mb-3">Make It Happen</h3>
            <p className="text-white/60">
              Host your event with confidence and 24/7 support from our team
            </p>
            <div className="mt-4 h-1 w-0 group-hover:w-20 bg-[#c2773b] mx-auto transition-all duration-300" />
          </div>
        </div>

        <div className="mt-16 pt-16 border-t border-white/10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="text-center">
              <Shield size={32} className="mx-auto mb-3 text-[#c2773b]" />
              <h4 className="font-semibold mb-1">Secure Payments</h4>
              <p className="text-sm text-white/60">Your transactions are protected</p>
            </div>
            <div className="text-center">
              <BadgeCheck size={32} className="mx-auto mb-3 text-[#c2773b]" />
              <h4 className="font-semibold mb-1">Verified Hosts</h4>
              <p className="text-sm text-white/60">All hosts are vetted</p>
            </div>
            <div className="text-center">
              <Clock3 size={32} className="mx-auto mb-3 text-[#c2773b]" />
              <h4 className="font-semibold mb-1">24/7 Support</h4>
              <p className="text-sm text-white/60">We&apos;re here to help anytime</p>
            </div>
            <div className="text-center">
              <CircleDollarSign size={32} className="mx-auto mb-3 text-[#c2773b]" />
              <h4 className="font-semibold mb-1">Best Price Guarantee</h4>
              <p className="text-sm text-white/60">Find a better price? We&apos;ll match it</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};