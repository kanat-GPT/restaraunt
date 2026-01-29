import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger, SheetFooter } from "@/components/ui/sheet";
import { ShoppingBag, Plus, Minus, Trash2, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '../common/CartContext';

export default function CartSidebar() {
  const { cart, totalItems, totalAmount, updateQuantity, removeFromCart } = useCart();

  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button 
          variant="outline" 
          size="icon" 
          className="relative rounded-full border-stone-300 hover:border-amber-500 hover:bg-amber-50"
        >
          <ShoppingBag className="w-5 h-5" />
          {totalItems > 0 && (
            <span className="absolute -top-2 -right-2 w-5 h-5 bg-amber-500 text-white text-xs rounded-full flex items-center justify-center font-medium">
              {totalItems}
            </span>
          )}
        </Button>
      </SheetTrigger>
      
      <SheetContent className="w-full sm:max-w-md flex flex-col">
        <SheetHeader>
          <SheetTitle className="text-xl font-light">
            Your Order
            {totalItems > 0 && (
              <span className="text-stone-400 text-sm ml-2">({totalItems} items)</span>
            )}
          </SheetTitle>
        </SheetHeader>

        <div className="flex-grow overflow-auto py-6">
          {cart.length === 0 ? (
            <div className="text-center py-16">
              <ShoppingBag className="w-16 h-16 mx-auto text-stone-200 mb-4" />
              <p className="text-stone-500 mb-2">Your cart is empty</p>
              <p className="text-stone-400 text-sm">Add some delicious dishes to get started</p>
            </div>
          ) : (
            <AnimatePresence mode="popLayout">
              {cart.map((item) => (
                <motion.div
                  key={item.dish_id}
                  layout
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="flex gap-4 p-4 rounded-xl hover:bg-stone-50 transition-colors mb-2"
                >
                  <img
                    src={item.image_url || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=200&q=80'}
                    alt={item.dish_name}
                    className="w-20 h-20 object-cover rounded-lg"
                  />
                  <div className="flex-grow">
                    <h4 className="font-medium text-stone-900">{item.dish_name}</h4>
                    <p className="text-amber-600 font-semibold">${(item.price * item.quantity).toFixed(2)}</p>
                    
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => updateQuantity(item.dish_id, item.quantity - 1)}
                        className="w-7 h-7 rounded-full bg-stone-100 hover:bg-stone-200 flex items-center justify-center transition-colors"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-8 text-center font-medium">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.dish_id, item.quantity + 1)}
                        className="w-7 h-7 rounded-full bg-stone-100 hover:bg-stone-200 flex items-center justify-center transition-colors"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                      <button
                        onClick={() => removeFromCart(item.dish_id)}
                        className="ml-auto w-7 h-7 rounded-full hover:bg-red-50 flex items-center justify-center text-stone-400 hover:text-red-500 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          )}
        </div>

        {cart.length > 0 && (
          <SheetFooter className="border-t pt-6 block">
            <div className="flex justify-between items-center mb-4">
              <span className="text-stone-600">Subtotal</span>
              <span className="text-xl font-semibold text-stone-900">${totalAmount.toFixed(2)}</span>
            </div>
            <Link to={createPageUrl('Checkout')} className="block">
              <Button className="w-full bg-amber-500 hover:bg-amber-600 text-stone-900 font-medium py-6 rounded-full text-lg">
                Checkout
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </Link>
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  );
}