import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Star, ArrowRight, Quote } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ReviewsPreview() {
  const { data: reviews = [], isLoading } = useQuery({
    queryKey: ['reviews-preview'],
    queryFn: () => base44.entities.Review.filter({ is_approved: true }, '-created_date', 4),
  });

  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${i < rating ? 'fill-amber-400 text-amber-400' : 'text-stone-300'}`}
      />
    ));
  };

  return (
    <section className="py-24 bg-stone-900 relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-20 left-20 w-96 h-96 bg-amber-500/5 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-20 w-64 h-64 bg-amber-500/10 rounded-full blur-2xl" />
      
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="text-amber-500 text-sm font-medium tracking-widest uppercase mb-4 block">
            Testimonials
          </span>
          <h2 className="text-4xl md:text-5xl font-light text-white mb-4">
            What Our <span className="font-serif italic text-amber-400">Guests</span> Say
          </h2>
          <p className="text-stone-400 max-w-xl mx-auto">
            Real experiences from our valued customers who have dined with us
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {isLoading ? (
            [...Array(4)].map((_, i) => (
              <div key={i} className="h-48 bg-stone-800 animate-pulse rounded-2xl" />
            ))
          ) : reviews.length > 0 ? (
            reviews.map((review, index) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="p-8 bg-stone-800/50 backdrop-blur border-stone-700/50 rounded-2xl h-full">
                  <Quote className="w-10 h-10 text-amber-500/30 mb-4" />
                  <div className="flex gap-1 mb-4">
                    {renderStars(review.rating)}
                  </div>
                  <p className="text-stone-300 leading-relaxed mb-6 line-clamp-3">
                    "{review.comment}"
                  </p>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center text-white font-medium">
                      {review.is_anonymous ? 'A' : (review.reviewer_name?.[0] || 'G').toUpperCase()}
                    </div>
                    <div>
                      <p className="text-white font-medium">
                        {review.is_anonymous ? 'Anonymous Guest' : review.reviewer_name || 'Guest'}
                      </p>
                      <p className="text-stone-500 text-sm">Verified Customer</p>
                    </div>
                  </div>
                </Card>
              </motion.div>
            ))
          ) : (
            <div className="col-span-2 text-center py-12">
              <p className="text-stone-400">Be the first to share your experience!</p>
            </div>
          )}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Link to={createPageUrl('Reviews')}>
            <Button 
              variant="outline" 
              className="border-amber-500 text-amber-400 hover:bg-amber-500 hover:text-stone-900 rounded-full px-8"
            >
              Read All Reviews
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}