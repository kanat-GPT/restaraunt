import React from 'react';
import { motion } from 'framer-motion';
import { Utensils, Leaf, Award, Users } from 'lucide-react';

const features = [
  {
    icon: Utensils,
    title: 'Artisan Cooking',
    description: 'Every dish crafted with precision and passion by our expert chefs'
  },
  {
    icon: Leaf,
    title: 'Fresh Ingredients',
    description: 'Locally sourced, organic produce delivered daily to our kitchen'
  },
  {
    icon: Award,
    title: 'Award Winning',
    description: 'Recognized excellence in culinary arts and dining experience'
  },
  {
    icon: Users,
    title: 'Warm Service',
    description: 'Dedicated team committed to making every visit memorable'
  }
];

export default function AboutSection() {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Images */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative z-10">
              <img
                src="https://images.unsplash.com/photo-1600565193348-f74bd3c7ccdf?w=600&q=80"
                alt="Chef preparing food"
                className="rounded-3xl shadow-2xl w-full md:w-4/5"
              />
            </div>
            <div className="absolute -bottom-10 -right-0 md:right-10 w-48 md:w-64 z-20">
              <img
                src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&q=80"
                alt="Signature dish"
                className="rounded-2xl shadow-xl border-4 border-white"
              />
            </div>
            <div className="absolute top-10 -right-5 w-24 h-24 bg-amber-500 rounded-full opacity-20 blur-2xl" />
          </motion.div>

          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="text-amber-600 text-sm font-medium tracking-widest uppercase mb-4 block">
              Our Story
            </span>
            <h2 className="text-4xl md:text-5xl font-light text-stone-900 mb-6">
              A Passion for <span className="font-serif italic">Perfection</span>
            </h2>
            <p className="text-stone-600 leading-relaxed mb-8">
              Founded in 2009, our restaurant has been a cornerstone of culinary excellence 
              in the heart of the city. We believe that great food brings people together, 
              creating memories that last a lifetime. Our commitment to quality, innovation, 
              and hospitality defines everything we do.
            </p>
            
            <div className="grid grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="group"
                >
                  <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center mb-3 group-hover:bg-amber-500 transition-colors">
                    <feature.icon className="w-6 h-6 text-amber-600 group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="font-medium text-stone-900 mb-1">{feature.title}</h3>
                  <p className="text-stone-500 text-sm">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}