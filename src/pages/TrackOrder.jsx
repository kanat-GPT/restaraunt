import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card } from "@/components/ui/card";
import { Search, ArrowLeft, Package, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { format } from 'date-fns';
import OrderStatusTracker from '../components/order/OrderStatusTracker';

export default function TrackOrder() {
  const urlParams = new URLSearchParams(window.location.search);
  const initialOrderId = urlParams.get('orderId') || '';
  
  const [searchId, setSearchId] = useState(initialOrderId);
  const [submittedId, setSubmittedId] = useState(initialOrderId);

  const { data: orders = [], isLoading, refetch } = useQuery({
    queryKey: ['order', submittedId],
    queryFn: () => base44.entities.Order.filter({ order_id: submittedId }),
    enabled: !!submittedId,
  });

  const order = orders[0];

  // Real-time subscription for order updates
  useEffect(() => {
    if (!order) return;
    
    const unsubscribe = base44.entities.Order.subscribe((event) => {
      if (event.data?.order_id === submittedId) {
        refetch();
      }
    });
    
    return () => unsubscribe();
  }, [order, submittedId, refetch]);

  const handleSearch = (e) => {
    e.preventDefault();
    setSubmittedId(searchId.trim());
  };

  return (
    <div className="min-h-screen bg-stone-50">
      {/* Header */}
      <div className="bg-stone-900 py-12">
        <div className="max-w-4xl mx-auto px-6">
          <Link to={createPageUrl('Home')} className="inline-flex items-center text-stone-400 hover:text-white mb-4 transition-colors">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Link>
          <h1 className="text-3xl font-light text-white">
            Track Your <span className="font-serif italic text-amber-400">Order</span>
          </h1>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-12">
        {/* Search Form */}
        <Card className="p-6 rounded-2xl border-0 shadow-lg mb-8">
          <form onSubmit={handleSearch} className="flex gap-4">
            <div className="relative flex-grow">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-stone-400" />
              <Input
                value={searchId}
                onChange={(e) => setSearchId(e.target.value)}
                placeholder="Enter your Order ID (e.g., ORD-ABC123)"
                className="pl-12 py-6 rounded-full border-stone-200 focus:border-amber-500"
              />
            </div>
            <Button 
              type="submit"
              className="bg-amber-500 hover:bg-amber-600 text-stone-900 rounded-full px-8"
            >
              Track
            </Button>
          </form>
        </Card>

        {/* Loading State */}
        {isLoading && (
          <Card className="p-12 rounded-2xl border-0 shadow-lg text-center">
            <Loader2 className="w-12 h-12 mx-auto text-amber-500 animate-spin mb-4" />
            <p className="text-stone-600">Looking for your order...</p>
          </Card>
        )}

        {/* No Order Found */}
        {!isLoading && submittedId && !order && (
          <Card className="p-12 rounded-2xl border-0 shadow-lg text-center">
            <Package className="w-16 h-16 mx-auto text-stone-300 mb-4" />
            <h3 className="text-xl font-medium text-stone-700 mb-2">Order Not Found</h3>
            <p className="text-stone-500">Please check your Order ID and try again</p>
          </Card>
        )}

        {/* Order Found */}
        {!isLoading && order && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Card className="rounded-2xl border-0 shadow-lg overflow-hidden">
              {/* Order Header */}
              <div className="bg-gradient-to-r from-stone-900 to-stone-800 p-8 text-white">
                <div className="flex flex-wrap justify-between items-start gap-4">
                  <div>
                    <p className="text-stone-400 text-sm mb-1">Order ID</p>
                    <p className="text-2xl font-mono font-bold">{order.order_id}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-stone-400 text-sm mb-1">Order Date</p>
                    <p className="text-lg">{format(new Date(order.created_date), 'MMM d, yyyy h:mm a')}</p>
                  </div>
                </div>
              </div>

              {/* Status Tracker */}
              <div className="p-8 border-b border-stone-100">
                <OrderStatusTracker currentStatus={order.status} />
              </div>

              {/* Order Details */}
              <div className="p-8">
                <div className="grid md:grid-cols-2 gap-8">
                  {/* Customer Info */}
                  <div>
                    <h3 className="font-medium text-stone-900 mb-4">Customer Details</h3>
                    <div className="space-y-2 text-stone-600">
                      <p><span className="text-stone-400">Name:</span> {order.customer_name}</p>
                      <p><span className="text-stone-400">Email:</span> {order.customer_email}</p>
                      {order.customer_phone && (
                        <p><span className="text-stone-400">Phone:</span> {order.customer_phone}</p>
                      )}
                      {order.notes && (
                        <p><span className="text-stone-400">Notes:</span> {order.notes}</p>
                      )}
                    </div>
                  </div>

                  {/* Order Items */}
                  <div>
                    <h3 className="font-medium text-stone-900 mb-4">Order Items</h3>
                    <div className="space-y-3">
                      {order.items?.map((item, index) => (
                        <div key={index} className="flex justify-between">
                          <span className="text-stone-600">
                            {item.dish_name} <span className="text-stone-400">×{item.quantity}</span>
                          </span>
                          <span className="font-medium">${(item.price * item.quantity).toFixed(2)}</span>
                        </div>
                      ))}
                      <div className="border-t border-stone-100 pt-3 flex justify-between">
                        <span className="font-semibold text-stone-900">Total</span>
                        <span className="font-semibold text-amber-600 text-lg">${order.total_amount?.toFixed(2)}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        )}

        {/* No Search Yet */}
        {!submittedId && (
          <Card className="p-12 rounded-2xl border-0 shadow-lg text-center">
            <Package className="w-16 h-16 mx-auto text-stone-300 mb-4" />
            <h3 className="text-xl font-medium text-stone-700 mb-2">Enter Your Order ID</h3>
            <p className="text-stone-500">Enter the order ID from your confirmation email</p>
          </Card>
        )}
      </div>
    </div>
  );
}