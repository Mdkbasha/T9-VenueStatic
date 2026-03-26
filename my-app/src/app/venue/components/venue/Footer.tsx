"use client"
import React, { useState } from 'react';
import { LuLinkedin,LuInstagram,LuFacebook,  } from "react-icons/lu";
import { FaXTwitter } from "react-icons/fa6";

export const Footer: React.FC = () => {
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Subscribe:', email);
    setEmail('');
  };

  const currentYear =  new Date().getFullYear();

  return (
    <footer className="bg-[#2c1a0e] text-white pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-16">
          <div className="col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <span className="font-semibold text-xl">Ticket9</span>
            </div>
            <p className="text-white/60 text-sm mb-4">
              Find and book unique spaces for meetings, events, productions, and more.
            </p>
            <div className="flex gap-3">
              <button className="p-2 bg-[#5c3a1e] rounded-full hover:bg-[#7a5c40] transition-colors">
                <LuInstagram size={18} />
              </button>
              <button className="p-2 bg-[#5c3a1e] rounded-full hover:bg-[#7a5c40] transition-colors">
                <FaXTwitter size={18} />
              </button>
              <button className="p-2 bg-[#5c3a1e] rounded-full hover:bg-[#7a5c40] transition-colors">
                <LuFacebook size={18} />
              </button>
              <button className="p-2 bg-[#5c3a1e] rounded-full hover:bg-[#7a5c40] transition-colors">
                <LuLinkedin size={18} />
              </button>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4">About</h3>
            <ul className="space-y-3 text-sm text-white/60">
              <li><button className="hover:text-white transition-colors">How it works</button></li>
              <li><button className="hover:text-white transition-colors">Newsroom</button></li>
              <li><button className="hover:text-white transition-colors">Careers</button></li>
              <li><button className="hover:text-white transition-colors">Investors</button></li>
              <li><button className="hover:text-white transition-colors">Blog</button></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Community</h3>
            <ul className="space-y-3 text-sm text-white/60">
              <li><button className="hover:text-white transition-colors">Diversity & Belonging</button></li>
              <li><button className="hover:text-white transition-colors">Against Discrimination</button></li>
              <li><button className="hover:text-white transition-colors">Accessibility</button></li>
              <li><button className="hover:text-white transition-colors">Community Guidelines</button></li>
              <li><button className="hover:text-white transition-colors">Safety</button></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Hosting</h3>
            <ul className="space-y-3 text-sm text-white/60">
              <li><button className="hover:text-white transition-colors">List your space</button></li>
              <li><button className="hover:text-white transition-colors">Host resources</button></li>
              <li><button className="hover:text-white transition-colors">Community Forum</button></li>
              <li><button className="hover:text-white transition-colors">Host Protection</button></li>
              <li><button className="hover:text-white transition-colors">Become a Superhost</button></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Support</h3>
            <ul className="space-y-3 text-sm text-white/60">
              <li><button className="hover:text-white transition-colors">Help Center</button></li>
              <li><button className="hover:text-white transition-colors">Safety information</button></li>
              <li><button className="hover:text-white transition-colors">Contact us</button></li>
              <li><button className="hover:text-white transition-colors">FAQs</button></li>
              <li><button className="hover:text-white transition-colors">Report an issue</button></li>
            </ul>
          </div>
        </div>

        <div className="py-8 border-y mb-8 border-[#5c3a1e]">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div>
              <h4 className="font-semibold mb-1">Subscribe to our newsletter</h4>
              <p className="text-sm text-white/60">Get the latest updates on new spaces and offers</p>
            </div>
            <form onSubmit={handleSubscribe} className="flex w-full md:w-auto">
              <input 
                type="email" 
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 md:w-80 px-4 py-3 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-[#c2773b] text-[#2c1a0e] bg-[#5c3a1e] placeholder-white/40"
                required
              />
              <button 
                type="submit"
                className="px-6 py-3 rounded-r-lg font-medium transition-colors bg-[#c2773b] hover:bg-[#a85e28] text-white"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="flex flex-col md:flex-row justify-between items-center text-sm text-white/60">
          <p>© {currentYear} Ticket9, Inc. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <button className="hover:text-white transition-colors">Privacy</button>
            <button className="hover:text-white transition-colors">Terms</button>
            <button className="hover:text-white transition-colors">Sitemap</button>
            <button className="hover:text-white transition-colors">Cookies</button>
          </div>
        </div>
      </div>
    </footer>
  );
};