import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { ArrowLeft, Star } from 'lucide-react';
import { motion } from 'framer-motion';
import ReviewCard from '../components/reviews/ReviewCard';
import ReviewForm from '../components/reviews/ReviewForm';

export default function Reviews() {
  const { data: reviews = [], isLoading } = useQuery({
    queryKey: ['reviews'],
    queryFn: () => base44.entities.Review.filter({ is_approved: true }, '-created_date'),
  });

  const averageRating = reviews.length > 0 
    ? (reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)
    : 0;

  const ratingDistribution = [5, 4, 3, 2, 1].map(rating => ({
    rating,
    count: reviews.filter(r => r.rating === rating).length,
    percentage: reviews.length > 0 
      ? (reviews.filter(r => r.rating === rating).length / reviews.length) * 100 
      : 0
  }));

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Header */}
      <div className="bg-stone-900 py-16 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img 
            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=80"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
          <Link to={createPageUrl('Home')} className="inline-flex items-center text-stone-400 hover:text-white mb-4 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>
          <h1 className="text-4xl md:text-5xl font-light text-white">
            Guest <span className="font-serif italic text-amber-400">Reviews</span>
          </h1>
          <p className="text-stone-400 mt-4 max-w-xl">
            Read what our guests have to say about their dining experience
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Left Column - Stats & Form */}
          <div className="lg:col-span-1 space-y-8">
            {/* Rating Overview */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white rounded-3xl p-8 shadow-lg"
            >
              <div className="text-center mb-6">
                <div className="text-5xl font-light text-stone-900 mb-2">{averageRating}</div>
                <div className="flex justify-center gap-1 mb-2">
                  {[1, 2, 3, 4, 5].map(star => (
                    <Star
                      key={star}
                      className={`w-5 h-5 ${star <= Math.round(averageRating) ? 'fill-amber-400 text-amber-400' : 'text-stone-200'}`}
                    />
                  ))}
                </div>
                <p className="text-stone-500">{reviews.length} reviews</p>
              </div>

              {/* Rating Distribution */}
              <div className="space-y-3">
                {ratingDistribution.map(({ rating, count, percentage }) => (
                  <div key={rating} className="flex items-center gap-3">
                    <span className="w-3 text-stone-600 text-sm">{rating}</span>
                    <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                    <div className="flex-grow h-2 bg-stone-100 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${percentage}%` }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="h-full bg-amber-400 rounded-full"
                      />
                    </div>
                    <span className="w-8 text-stone-400 text-sm text-right">{count}</span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Review Form */}
            <ReviewForm />
          </div>

          {/* Right Column - Reviews List */}
          <div className="lg:col-span-2">
            {isLoading ? (
              <div className="grid gap-6">
                {[...Array(4)].map((_, i) => (
                  <div key={i} className="h-48 bg-stone-200 animate-pulse rounded-2xl" />
                ))}
              </div>
            ) : reviews.length > 0 ? (
              <div className="grid gap-6">
                {reviews.map((review, index) => (
                  <ReviewCard key={review.id} review={review} index={index} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <Star className="w-16 h-16 mx-auto text-stone-200 mb-4" />
                <h3 className="text-xl font-medium text-stone-700 mb-2">No reviews yet</h3>
                <p className="text-stone-500">Be the first to share your experience!</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}