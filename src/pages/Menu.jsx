import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import DishCard from '../components/menu/DishCard';
import CartSidebar from '../components/menu/CartSidebar';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Utensils } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const categories = [
  { key: 'all', label: 'All Dishes', icon: '🍽️' },
  { key: 'starters', label: 'Starters', icon: '🥗' },
  { key: 'main_courses', label: 'Main Courses', icon: '🍝' },
  { key: 'desserts', label: 'Desserts', icon: '🍰' },
  { key: 'drinks', label: 'Drinks', icon: '🍹' }
];

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const { data: dishes = [], isLoading } = useQuery({
    queryKey: ['dishes'],
    queryFn: () => base44.entities.Dish.filter({ is_available: true }),
  });

  const filteredDishes = dishes.filter(dish => {
    const matchesCategory = activeCategory === 'all' || dish.category === activeCategory;
    const matchesSearch = dish.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      dish.description?.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Header */}
      <div className="bg-stone-900 py-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img 
            src="https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=1920&q=80"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center">
            <div>
              <span className="text-amber-500 text-sm font-medium tracking-widest uppercase mb-2 block">
                Explore Our
              </span>
              <h1 className="text-4xl md:text-5xl font-light text-white">
                Delicious <span className="font-serif italic text-amber-400">Menu</span>
              </h1>
            </div>
            <CartSidebar />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        {/* Search & Filters */}
        <div className="flex flex-col md:flex-row gap-6 mb-12">
          {/* Search */}
          <div className="relative flex-grow max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-400" />
            <Input
              placeholder="Search dishes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 py-6 rounded-full border-stone-200 focus:border-amber-500 focus:ring-amber-500"
            />
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <Button
                key={cat.key}
                variant={activeCategory === cat.key ? 'default' : 'outline'}
                onClick={() => setActiveCategory(cat.key)}
                className={`rounded-full ${
                  activeCategory === cat.key
                    ? 'bg-stone-900 hover:bg-stone-800'
                    : 'border-stone-200 hover:border-amber-500 hover:bg-amber-50'
                }`}
              >
                <span className="mr-2">{cat.icon}</span>
                {cat.label}
              </Button>
            ))}
          </div>
        </div>

        {/* Loading State */}
        {isLoading && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {[...Array(8)].map((_, i) => (
              <div key={i} className="h-80 bg-stone-200 animate-pulse rounded-2xl" />
            ))}
          </div>
        )}

        {/* Dishes Grid */}
        {!isLoading && (
          <AnimatePresence mode="wait">
            {filteredDishes.length > 0 ? (
              <motion.div
                key={activeCategory + searchQuery}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
              >
                {filteredDishes.map((dish) => (
                  <DishCard key={dish.id} dish={dish} />
                ))}
              </motion.div>
            ) : (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-20"
              >
                <Utensils className="w-16 h-16 mx-auto text-stone-300 mb-4" />
                <h3 className="text-xl font-medium text-stone-700 mb-2">No dishes found</h3>
                <p className="text-stone-500">Try adjusting your search or filter</p>
              </motion.div>
            )}
          </AnimatePresence>
        )}
      </div>
    </div>
  );
}