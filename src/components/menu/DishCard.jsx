import React from 'react';
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Plus, Check } from 'lucide-react';
import { motion } from 'framer-motion';
import { useCart } from '../common/CartContext';

export default function DishCard({ dish }) {
  const { cart, addToCart } = useCart();
  const [added, setAdded] = React.useState(false);
  
  const inCart = cart.find(item => item.dish_id === dish.id);

  const handleAdd = () => {
    addToCart(dish);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
    >
      <Card className="group overflow-hidden rounded-2xl border-0 shadow-sm hover:shadow-xl transition-all duration-500 bg-white h-full flex flex-col">
        <div className="relative h-48 overflow-hidden">
          <img
            src={dish.image_url || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600&q=80'}
            alt={dish.name}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
          {inCart && (
            <div className="absolute top-3 left-3 px-3 py-1 bg-amber-500 text-white text-xs font-medium rounded-full flex items-center gap-1">
              <Check className="w-3 h-3" />
              In cart ({inCart.quantity})
            </div>
          )}
        </div>
        
        <div className="p-5 flex flex-col flex-grow">
          <div className="flex justify-between items-start mb-2">
            <h3 className="text-lg font-medium text-stone-900">{dish.name}</h3>
            <span className="text-amber-600 font-semibold">${dish.price.toFixed(2)}</span>
          </div>
          <p className="text-stone-500 text-sm mb-4 flex-grow line-clamp-2">{dish.description}</p>
          <Button 
            onClick={handleAdd}
            disabled={added}
            className={`w-full rounded-full transition-all ${
              added 
                ? 'bg-green-500 hover:bg-green-500' 
                : 'bg-stone-900 hover:bg-amber-600'
            }`}
          >
            {added ? (
              <>
                <Check className="w-4 h-4 mr-2" />
                Added!
              </>
            ) : (
              <>
                <Plus className="w-4 h-4 mr-2" />
                Add to Order
              </>
            )}
          </Button>
        </div>
      </Card>
    </motion.div>
  );
}