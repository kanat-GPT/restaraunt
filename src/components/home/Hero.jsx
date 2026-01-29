import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Button } from "@/components/ui/button";
import { ArrowRight, Clock, MapPin, Phone } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-stone-950/95 via-stone-950/80 to-transparent z-10" />
        <img
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&q=80"
          alt="Restaurant interior"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Content */}
      <div className="relative z-20 max-w-7xl mx-auto px-6 lg:px-8 py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          <span className="inline-block px-4 py-2 bg-amber-500/20 text-amber-400 text-sm font-medium tracking-wide rounded-full mb-6">
            ARTISAN CUISINE
          </span>
          
          <h1 className="text-5xl md:text-7xl font-light text-white mb-6 leading-tight">
            Where Every
            <span className="block font-serif italic text-amber-400">Flavor Tells</span>
            a Story
          </h1>
          
          <p className="text-lg text-stone-300 mb-10 leading-relaxed max-w-xl">
            Experience culinary excellence crafted with passion. Fresh ingredients, 
            timeless recipes, and modern techniques unite in every dish we serve.
          </p>

          <div className="flex flex-wrap gap-4 mb-16">
            <Link to={createPageUrl('Menu')}>
              <Button 
                size="lg" 
                className="bg-amber-500 hover:bg-amber-600 text-stone-950 font-medium px-8 py-6 rounded-full text-lg group"
              >
                Order Online
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
            <Link to={createPageUrl('Menu')}>
              <Button 
                size="lg" 
                variant="outline"
                className="border-stone-500 text-white hover:bg-white/10 px-8 py-6 rounded-full text-lg"
              >
                View Menu
              </Button>
            </Link>
          </div>

          {/* Info Pills */}
          <div className="flex flex-wrap gap-6 text-stone-400">
            <div className="flex items-center gap-2">
              <Clock className="w-4 h-4 text-amber-500" />
              <span className="text-sm">11:00 AM - 10:00 PM</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-amber-500" />
              <span className="text-sm">123 Culinary Street, NYC</span>
            </div>
            <div className="flex items-center gap-2">
              <Phone className="w-4 h-4 text-amber-500" />
              <span className="text-sm">(555) 123-4567</span>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Decorative Element */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.3 }}
        className="absolute bottom-10 right-10 hidden lg:block z-20"
      >
        <div className="w-64 h-64 rounded-full border border-amber-500/30 flex items-center justify-center">
          <div className="w-48 h-48 rounded-full border border-amber-500/50 flex items-center justify-center">
            <div className="text-center">
              <span className="block text-6xl font-light text-amber-400">15</span>
              <span className="text-sm text-stone-400 tracking-widest">YEARS OF<br/>EXCELLENCE</span>
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}