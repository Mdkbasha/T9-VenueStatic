"use client"
import React from 'react';
import { Star } from 'lucide-react';
import { Testimonial } from '../../types/venue';

interface TestimonialsSectionProps {
  testimonials: Testimonial[];
}

const TestimonialCard: React.FC<{ testimonial: Testimonial }> = ({ testimonial }) => (
  <div className="bg-white p-6 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-[#ede5da]">
    <div className="flex items-center gap-4 mb-4">
      <img 
        src={testimonial.avatar}
        alt={testimonial.name}
        className="w-12 h-12 rounded-full object-cover"
      />
      <div>
        <h4 className="font-semibold text-[#2c1a0e]">{testimonial.name}</h4>
        <p className="text-sm text-[#7a5c40]">{testimonial.role}</p>
      </div>
    </div>
    <div className="flex items-center gap-1 mb-3">
      {[...Array(5)].map((_, i) => (
        <Star 
          key={i} 
          size={16} 
          className={i < testimonial.rating ? 'fill-[#c2773b] text-[#c2773b]' : 'text-[#d4c2b2]'}
        />
      ))}
      <span className="text-sm text-[#7a5c40] ml-2">{testimonial.date}</span>
    </div>
    <p className="text-[#2c1a0e] mb-3">&quot;{testimonial.content}&quot;</p>
    <p className="text-sm text-[#7a5c40]">— {testimonial.venueName}</p>
  </div>
);

export const TestimonialsSection: React.FC<TestimonialsSectionProps> = ({ testimonials }) => {
  return (
    <section className="py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-sm font-semibold uppercase tracking-wider text-[#c2773b]">Testimonials</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4 text-[#2c1a0e]">Loved by Creators Everywhere</h2>
          <p className="text-[#5c3a1e] max-w-2xl mx-auto">
            See what our community has to say about their experiences
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.id} testimonial={testimonial} />
          ))}
        </div>

        <div className="mt-16 bg-[#2c1a0e] text-white rounded-3xl p-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">50K+</div>
              <div className="text-white/60">Spaces</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">2M+</div>
              <div className="text-white/60">Bookings</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">150+</div>
              <div className="text-white/60">Cities</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">4.9★</div>
              <div className="text-white/60">Average Rating</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};