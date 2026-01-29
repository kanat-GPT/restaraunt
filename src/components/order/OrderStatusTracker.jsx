import React from 'react';
import { motion } from 'framer-motion';
import { Package, ChefHat, Timer, CheckCircle } from 'lucide-react';

const statuses = [
  { key: 'received', label: 'Order Received', icon: Package, description: 'We got your order!' },
  { key: 'preparing', label: 'Preparing', icon: ChefHat, description: 'Chef is cooking your food' },
  { key: 'almost_ready', label: 'Almost Ready', icon: Timer, description: 'Just a few more minutes' },
  { key: 'ready', label: 'Ready', icon: CheckCircle, description: 'Ready for pickup!' }
];

export default function OrderStatusTracker({ currentStatus }) {
  const currentIndex = statuses.findIndex(s => s.key === currentStatus);

  return (
    <div className="py-8">
      <div className="relative">
        {/* Progress Line */}
        <div className="absolute top-8 left-0 right-0 h-1 bg-stone-200 mx-8 hidden md:block">
          <motion.div
            className="h-full bg-gradient-to-r from-amber-500 to-orange-500"
            initial={{ width: '0%' }}
            animate={{ width: `${(currentIndex / (statuses.length - 1)) * 100}%` }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
          />
        </div>

        {/* Steps */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-0">
          {statuses.map((status, index) => {
            const isCompleted = index <= currentIndex;
            const isCurrent = index === currentIndex;
            const Icon = status.icon;

            return (
              <div key={status.key} className="relative flex flex-col items-center text-center">
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className={`
                    relative z-10 w-16 h-16 rounded-2xl flex items-center justify-center mb-4
                    transition-all duration-500
                    ${isCompleted 
                      ? 'bg-gradient-to-br from-amber-500 to-orange-500 text-white shadow-lg shadow-amber-500/30' 
                      : 'bg-stone-100 text-stone-400'
                    }
                    ${isCurrent ? 'ring-4 ring-amber-200' : ''}
                  `}
                >
                  <Icon className="w-7 h-7" />
                  {isCurrent && (
                    <motion.div
                      className="absolute inset-0 rounded-2xl bg-amber-500"
                      animate={{ scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      style={{ opacity: 0.3 }}
                    />
                  )}
                </motion.div>
                
                <h4 className={`font-medium mb-1 ${isCompleted ? 'text-stone-900' : 'text-stone-400'}`}>
                  {status.label}
                </h4>
                <p className={`text-sm ${isCompleted ? 'text-stone-500' : 'text-stone-300'}`}>
                  {status.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}