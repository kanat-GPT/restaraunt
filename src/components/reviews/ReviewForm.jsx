import React, { useState } from 'react';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Card } from "@/components/ui/card";
import { Star, Send, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';

export default function ReviewForm() {
  const [rating, setRating] = useState(0);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [reviewerName, setReviewerName] = useState('');

  const queryClient = useQueryClient();

  const createReviewMutation = useMutation({
    mutationFn: (data) => base44.entities.Review.create(data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['reviews'] });
      toast.success('Thank you for your review!');
      setRating(0);
      setComment('');
      setReviewerName('');
      setIsAnonymous(false);
    },
    onError: () => {
      toast.error('Failed to submit review. Please try again.');
    }
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (rating === 0) {
      toast.error('Please select a rating');
      return;
    }
    if (!comment.trim()) {
      toast.error('Please write a comment');
      return;
    }

    createReviewMutation.mutate({
      rating,
      comment: comment.trim(),
      is_anonymous: isAnonymous,
      reviewer_name: isAnonymous ? '' : reviewerName.trim(),
      is_approved: true
    });
  };

  return (
    <Card className="p-8 rounded-3xl border-0 shadow-xl bg-white">
      <h3 className="text-2xl font-light text-stone-900 mb-6">
        Share Your <span className="font-serif italic text-amber-600">Experience</span>
      </h3>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Rating */}
        <div>
          <Label className="text-stone-700 mb-3 block">Your Rating</Label>
          <div className="flex gap-2">
            {[1, 2, 3, 4, 5].map((star) => (
              <motion.button
                key={star}
                type="button"
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setRating(star)}
                onMouseEnter={() => setHoverRating(star)}
                onMouseLeave={() => setHoverRating(0)}
                className="focus:outline-none"
              >
                <Star
                  className={`w-8 h-8 transition-colors ${
                    star <= (hoverRating || rating)
                      ? 'fill-amber-400 text-amber-400'
                      : 'text-stone-200'
                  }`}
                />
              </motion.button>
            ))}
          </div>
        </div>

        {/* Comment */}
        <div>
          <Label htmlFor="comment" className="text-stone-700 mb-3 block">
            Your Review
          </Label>
          <Textarea
            id="comment"
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder="Tell us about your experience..."
            className="min-h-32 rounded-xl border-stone-200 focus:border-amber-500 focus:ring-amber-500"
          />
        </div>

        {/* Anonymous Toggle */}
        <div className="flex items-center justify-between p-4 bg-stone-50 rounded-xl">
          <div>
            <Label htmlFor="anonymous" className="text-stone-700">Submit Anonymously</Label>
            <p className="text-stone-400 text-sm">Your name won't be displayed</p>
          </div>
          <Switch
            id="anonymous"
            checked={isAnonymous}
            onCheckedChange={setIsAnonymous}
          />
        </div>

        {/* Name Input */}
        {!isAnonymous && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
          >
            <Label htmlFor="name" className="text-stone-700 mb-3 block">
              Your Name
            </Label>
            <Input
              id="name"
              value={reviewerName}
              onChange={(e) => setReviewerName(e.target.value)}
              placeholder="Enter your name"
              className="rounded-xl border-stone-200 focus:border-amber-500 focus:ring-amber-500"
            />
          </motion.div>
        )}

        <Button 
          type="submit" 
          disabled={createReviewMutation.isPending}
          className="w-full bg-amber-500 hover:bg-amber-600 text-stone-900 font-medium py-6 rounded-full text-lg"
        >
          {createReviewMutation.isPending ? (
            <>
              <Loader2 className="w-5 h-5 mr-2 animate-spin" />
              Submitting...
            </>
          ) : (
            <>
              <Send className="w-5 h-5 mr-2" />
              Submit Review
            </>
          )}
        </Button>
      </form>
    </Card>
  );
}