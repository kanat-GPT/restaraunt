import React from 'react';
import { Card } from "@/components/ui/card";
import { Star, Quote } from 'lucide-react';
import { motion } from 'framer-motion';
import { format } from 'date-fns';

export default function ReviewCard({ review, index = 0 }) {
  const renderStars = (rating) => {
    return [...Array(5)].map((_, i) => (
      <Star
        key={i}
        className={`w-4 h-4 ${i < rating ? 'fill-amber-400 text-amber-400' : 'text-stone-200'}`}
      />
    ));
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.05 }}
    >
      <Card className="p-6 rounded-2xl border-stone-100 hover:border-amber-200 hover:shadow-lg transition-all duration-300 h-full flex flex-col">
        <div className="flex justify-between items-start mb-4">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-white font-semibold text-lg">
              {review.is_anonymous ? 'A' : (review.reviewer_name?.[0] || 'G').toUpperCase()}
            </div>
            <div>
              <p className="font-medium text-stone-900">
                {review.is_anonymous ? 'Anonymous' : review.reviewer_name || 'Guest'}
              </p>
              <p className="text-stone-400 text-sm">
                {format(new Date(review.created_date), 'MMM d, yyyy')}
              </p>
            </div>
          </div>
          <Quote className="w-8 h-8 text-amber-100" />
        </div>

        <div className="flex gap-1 mb-4">
          {renderStars(review.rating)}
        </div>

        <p className="text-stone-600 leading-relaxed flex-grow">
          "{review.comment}"
        </p>
      </Card>
    </motion.div>
  );
}