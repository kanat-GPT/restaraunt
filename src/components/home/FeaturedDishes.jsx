import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Plus, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useCart } from '../common/CartContext';

export default function FeaturedDishes() {
  const { addToCart } = useCart();
  
  const { data: dishes = [], isLoading } = useQuery({
    queryKey: ['featured-dishes'],
    queryFn: () => base44.entities.Dish.filter({ is_featured: true, is_available: true }),
  });

  if (isLoading) {
    return (
      <section className="py-24 bg-stone-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-96 bg-stone-200 animate-pulse rounded-3xl" />
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="py-24 bg-stone-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="flex justify-between items-end mb-16">
          <div>
            <span className="text-amber-600 text-sm font-medium tracking-widest uppercase mb-4 block">
              Chef's Selection
            </span>
            <h2 className="text-4xl md:text-5xl font-light text-stone-900">
              Featured <span className="font-serif italic">Dishes</span>
            </h2>
          </div>
          <Link to={createPageUrl('Menu')}>
            <Button variant="ghost" className="text-stone-700 hover:text-amber-600 group">
              View Full Menu
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
          </Link>
        </div>

        {/* Dishes Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {dishes.slice(0, 6).map((dish, index) => (
            <motion.div
              key={dish.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="group overflow-hidden rounded-3xl border-0 shadow-lg hover:shadow-2xl transition-all duration-500 bg-white">
                <div className="relative h-64 overflow-hidden">
                  <img
                    src={dish.image_url || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&q=80'}
                    alt={dish.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950/60 via-transparent to-transparent" />
                  <div className="absolute top-4 right-4">
                    <span className="px-3 py-1 bg-white/90 backdrop-blur text-stone-800 text-xs font-medium rounded-full capitalize">
                      {dish.category?.replace('_', ' ')}
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <div className="flex justify-between items-start mb-3">
                    <h3 className="text-xl font-medium text-stone-900">{dish.name}</h3>
                    <span className="text-amber-600 font-semibold text-lg">${dish.price}</span>
                  </div>
                  <p className="text-stone-500 text-sm mb-6 line-clamp-2">{dish.description}</p>
                  <Button 
                    onClick={() => addToCart(dish)}
                    className="w-full bg-stone-900 hover:bg-amber-600 text-white rounded-full transition-colors"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Add to Order
                  </Button>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}