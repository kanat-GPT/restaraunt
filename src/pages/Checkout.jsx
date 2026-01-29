import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { useMutation } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { useCart } from '../components/common/CartContext';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { ArrowLeft, Loader2, ShoppingBag, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { toast } from 'sonner';

export default function Checkout() {
  const { cart, totalAmount, clearCart } = useCart();
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [notes, setNotes] = useState('');
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState('');

  const generateOrderId = () => {
    return 'ORD-' + Date.now().toString(36).toUpperCase() + Math.random().toString(36).substring(2, 5).toUpperCase();
  };

  const createOrderMutation = useMutation({
    mutationFn: async (orderData) => {
      const order = await base44.entities.Order.create(orderData);
      await base44.integrations.Core.SendEmail({
        to: orderData.customer_email,
        subject: `Order Confirmed - ${orderData.order_id}`,
        body: `
          <h2>Thank you for your order, ${orderData.customer_name}!</h2>
          <p>Your order <strong>${orderData.order_id}</strong> has been received and is being prepared.</p>
          <h3>Order Summary:</h3>
          <ul>
            ${orderData.items.map(item => `<li>${item.dish_name} x${item.quantity} - $${(item.price * item.quantity).toFixed(2)}</li>`).join('')}
          </ul>
          <p><strong>Total: $${orderData.total_amount.toFixed(2)}</strong></p>
          <p>Track your order status at any time.</p>
          <p>Best regards,<br/>Tastoria Restaurant</p>
        `
      });
      return order;
    },
    onSuccess: (data, variables) => {
      setOrderId(variables.order_id);
      setOrderPlaced(true);
      clearCart();
    },
    onError: () => {
      toast.error('Failed to place order. Please try again.');
    }
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (cart.length === 0) {
      toast.error('Your cart is empty');
      return;
    }
    if (!customerName.trim() || !customerEmail.trim()) {
      toast.error('Please fill in required fields');
      return;
    }

    const newOrderId = generateOrderId();
    createOrderMutation.mutate({
      order_id: newOrderId,
      customer_name: customerName.trim(),
      customer_email: customerEmail.trim(),
      customer_phone: customerPhone.trim(),
      items: cart,
      total_amount: totalAmount,
      notes: notes.trim(),
      status: 'received'
    });
  };

  if (orderPlaced) {
    return (
      <div className="min-h-screen bg-stone-50 flex items-center justify-center p-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-lg"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring' }}
            className="w-24 h-24 mx-auto mb-8 rounded-full bg-gradient-to-br from-green-400 to-emerald-500 flex items-center justify-center"
          >
            <CheckCircle className="w-12 h-12 text-white" />
          </motion.div>
          
          <h1 className="text-3xl font-light text-stone-900 mb-4">
            Order <span className="font-serif italic text-amber-600">Confirmed!</span>
          </h1>
          
          <p className="text-stone-600 mb-2">Thank you for your order</p>
          
          <div className="bg-white rounded-2xl p-6 mb-8 shadow-lg">
            <p className="text-stone-500 text-sm mb-2">Your Order ID</p>
            <p className="text-2xl font-mono font-bold text-stone-900">{orderId}</p>
          </div>

          <p className="text-stone-500 mb-8">
            We've sent a confirmation email to <strong>{customerEmail}</strong>
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to={createPageUrl('TrackOrder') + `?orderId=${orderId}`}>
              <Button className="bg-amber-500 hover:bg-amber-600 text-stone-900 rounded-full px-8">
                Track Your Order
              </Button>
            </Link>
            <Link to={createPageUrl('Home')}>
              <Button variant="outline" className="rounded-full px-8 border-stone-300">
                Back to Home
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-stone-50 flex items-center justify-center p-6">
        <div className="text-center">
          <ShoppingBag className="w-20 h-20 mx-auto text-stone-300 mb-6" />
          <h2 className="text-2xl font-light text-stone-700 mb-4">Your cart is empty</h2>
          <Link to={createPageUrl('Menu')}>
            <Button className="bg-amber-500 hover:bg-amber-600 text-stone-900 rounded-full">
              Browse Menu
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-stone-50">
      <div className="bg-stone-900 py-12">
        <div className="max-w-4xl mx-auto px-6">
          <Link to={createPageUrl('Menu')} className="inline-flex items-center text-stone-400 hover:text-white mb-4 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Menu
          </Link>
          <h1 className="text-3xl font-light text-white">
            Complete Your <span className="font-serif italic text-amber-400">Order</span>
          </h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-12">
        <div className="grid lg:grid-cols-5 gap-8">
          <Card className="lg:col-span-3 p-8 rounded-2xl border-0 shadow-lg">
            <h2 className="text-xl font-medium text-stone-900 mb-6">Your Details</h2>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <Label htmlFor="name" className="text-stone-700">Name *</Label>
                <Input
                  id="name"
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Your full name"
                  className="mt-2 rounded-xl border-stone-200"
                  required
                />
              </div>

              <div>
                <Label htmlFor="email" className="text-stone-700">Email *</Label>
                <Input
                  id="email"
                  type="email"
                  value={customerEmail}
                  onChange={(e) => setCustomerEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="mt-2 rounded-xl border-stone-200"
                  required
                />
              </div>

              <div>
                <Label htmlFor="phone" className="text-stone-700">Phone (optional)</Label>
                <Input
                  id="phone"
                  type="tel"
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  placeholder="(555) 123-4567"
                  className="mt-2 rounded-xl border-stone-200"
                />
              </div>

              <div>
                <Label htmlFor="notes" className="text-stone-700">Special Requests</Label>
                <Textarea
                  id="notes"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Any allergies or special instructions..."
                  className="mt-2 rounded-xl border-stone-200"
                />
              </div>

              <Button 
                type="submit"
                disabled={createOrderMutation.isPending}
                className="w-full bg-amber-500 hover:bg-amber-600 text-stone-900 font-medium py-6 rounded-full text-lg"
              >
                {createOrderMutation.isPending ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Placing Order...
                  </>
                ) : (
                  `Place Order • $${totalAmount.toFixed(2)}`
                )}
              </Button>
            </form>
          </Card>

          <Card className="lg:col-span-2 p-6 rounded-2xl border-0 shadow-lg h-fit">
            <h2 className="text-lg font-medium text-stone-900 mb-4">Order Summary</h2>
            
            <div className="space-y-4 mb-6">
              {cart.map((item) => (
                <div key={item.dish_id} className="flex gap-3">
                  <img
                    src={item.image_url || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=200&q=80'}
                    alt={item.dish_name}
                    className="w-16 h-16 object-cover rounded-lg"
                  />
                  <div className="flex-grow">
                    <p className="font-medium text-stone-900 text-sm">{item.dish_name}</p>
                    <p className="text-stone-500 text-sm">Qty: {item.quantity}</p>
                  </div>
                  <p className="font-medium text-stone-900">${(item.price * item.quantity).toFixed(2)}</p>
                </div>
              ))}
            </div>

            <div className="border-t border-stone-100 pt-4 space-y-2">
              <div className="flex justify-between text-stone-600">
                <span>Subtotal</span>
                <span>${totalAmount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-stone-600">
                <span>Tax</span>
                <span>Included</span>
              </div>
              <div className="flex justify-between text-xl font-semibold text-stone-900 pt-2">
                <span>Total</span>
                <span>${totalAmount.toFixed(2)}</span>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}