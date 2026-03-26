"use client"
import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Category } from '../../types/venue';

interface CategoriesSectionProps {
  categoriesRef: React.RefObject<HTMLDivElement>;
  categories: Category[];
}

const CategoryCard: React.FC<{ category: Category }> = ({ category }) => (
  <div className={`${category.bgColor}  p-6 rounded-2xl hover:shadow-lg group cursor-pointer border border-[#ede5da]`}>
    <div className={`${category.color} mb-3 transform group-hover:scale-110 transition-transform`}>
      {category.icon}
    </div>
    <h3 className="font-semibold text-[#2c1a0e] mb-1">{category.name}</h3>
    <p className="text-sm text-[#5c3a1e]">{category.description}</p>
    <div className="mt-4 flex items-center text-sm font-medium text-[#2c1a0e] group-hover:gap-2 transition-all">
      <span>Explore</span>
      <ArrowRight size={16} className="opacity-0 group-hover:opacity-100 transition-opacity text-[#c2773b]" />
    </div>
  </div>
);

export const CategoriesSection: React.FC<CategoriesSectionProps> = ({ categoriesRef, categories }) => {
  return (
    <section ref={categoriesRef} className="py-20 bg-[#f5ede3]">
      <div className="max-w-screen-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-sm font-semibold uppercase tracking-wider text-[#c2773b]">Categories</span>
          <h2 className="text-3xl md:text-4xl font-bold mt-2 mb-4 text-[#2c1a0e]">Browse by Space Type</h2>
          <p className="text-[#5c3a1e] max-w-2xl mx-auto">
            Find the perfect venue for your specific needs, from creative studios to grand event spaces
          </p>
        </div>

        <div className="animate-fade-up animate-once grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-4">
          {categories.map((category, index) => (
            <CategoryCard key={index} category={category} />
          ))}
        </div>
      </div>
    </section>
  );
};