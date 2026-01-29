import React, { useState, useEffect } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { 
  Package, ChefHat, Timer, CheckCircle, Star, Trash2, 
  Eye, Loader2, Plus, Utensils, RefreshCw, Search
} from 'lucide-react';
import { format } from 'date-fns';
import { toast } from 'sonner';

const statusConfig = {
  received: { label: 'Received', icon: Package, color: 'bg-blue-100 text-blue-700' },
  preparing: { label: 'Preparing', icon: ChefHat, color: 'bg-yellow-100 text-yellow-700' },
  almost_ready: { label: 'Almost Ready', icon: Timer, color: 'bg-orange-100 text-orange-700' },
  ready: { label: 'Ready', icon: CheckCircle, color: 'bg-green-100 text-green-700' }
};

export default function Admin() {
  const [activeTab, setActiveTab] = useState('orders');
  const [orderSearch, setOrderSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [dishDialogOpen, setDishDialogOpen] = useState(false);
  const [editingDish, setEditingDish] = useState(null);
  
  const queryClient = useQueryClient();

  // Orders Query
  const { data: orders = [], isLoading: ordersLoading, refetch: refetchOrders } = useQuery({
    queryKey: ['admin-orders'],
    queryFn: () => base44.entities.Order.list('-created_date'),
  });

  // Dishes Query
  const { data: dishes = [], isLoading: dishesLoading, refetch: refetchDishes } = useQuery({
    queryKey: ['admin-dishes'],
    queryFn: () => base44.entities.Dish.list(),
  });

  // Reviews Query
  const { data: reviews = [], isLoading: reviewsLoading } = useQuery({
    queryKey: ['admin-reviews'],
    queryFn: () => base44.entities.Review.list('-created_date'),
  });

  // Real-time subscriptions
  useEffect(() => {
    const unsubOrders = base44.entities.Order.subscribe(() => refetchOrders());
    return () => unsubOrders();
  }, [refetchOrders]);

  // Update Order Status
  const updateOrderMutation = useMutation({
    mutationFn: async ({ orderId, order, newStatus }) => {
      await base44.entities.Order.update(orderId, { status: newStatus });
      
      // Send email notification
      const statusLabels = {
        received: 'received',
        preparing: 'being prepared',
        almost_ready: 'almost ready',
        ready: 'ready for pickup'
      };
      
      await base44.integrations.Core.SendEmail({
        to: order.customer_email,
        subject: `Order Update - ${order.order_id}`,
        body: `
          <h2>Hi ${order.customer_name}!</h2>
          <p>Great news! Your order <strong>${order.order_id}</strong> is now <strong>${statusLabels[newStatus]}</strong>.</p>
          ${newStatus === 'ready' ? '<p style="font-size: 18px; color: #16a34a;">🎉 <strong>Your order is ready for pickup!</strong></p>' : ''}
          <p>Thank you for choosing Tastoria!</p>
        `
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-orders'] });
      toast.success('Order status updated and customer notified!');
    },
    onError: () => {
      toast.error('Failed to update order');
    }
  });

  // Create/Update Dish
  const saveDishMutation = useMutation({
    mutationFn: async (dishData) => {
      if (editingDish) {
        await base44.entities.Dish.update(editingDish.id, dishData);
      } else {
        await base44.entities.Dish.create(dishData);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-dishes'] });
      toast.success(editingDish ? 'Dish updated!' : 'Dish created!');
      setDishDialogOpen(false);
      setEditingDish(null);
    },
    onError: () => {
      toast.error('Failed to save dish');
    }
  });

  // Delete Dish
  const deleteDishMutation = useMutation({
    mutationFn: (id) => base44.entities.Dish.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-dishes'] });
      toast.success('Dish deleted');
    }
  });

  // Toggle Review Approval
  const toggleReviewMutation = useMutation({
    mutationFn: ({ id, is_approved }) => base44.entities.Review.update(id, { is_approved }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-reviews'] });
      toast.success('Review updated');
    }
  });

  // Delete Review
  const deleteReviewMutation = useMutation({
    mutationFn: (id) => base44.entities.Review.delete(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-reviews'] });
      toast.success('Review deleted');
    }
  });

  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.order_id.toLowerCase().includes(orderSearch.toLowerCase()) ||
      order.customer_name.toLowerCase().includes(orderSearch.toLowerCase());
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="min-h-screen bg-stone-100">
      {/* Header */}
      <div className="bg-stone-900 py-8">
        <div className="max-w-7xl mx-auto px-6">
          <h1 className="text-3xl font-light text-white">
            Admin <span className="font-serif italic text-amber-400">Dashboard</span>
          </h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="bg-white mb-8">
            <TabsTrigger value="orders" className="data-[state=active]:bg-amber-500 data-[state=active]:text-stone-900">
              <Package className="w-4 h-4 mr-2" />
              Orders
            </TabsTrigger>
            <TabsTrigger value="menu" className="data-[state=active]:bg-amber-500 data-[state=active]:text-stone-900">
              <Utensils className="w-4 h-4 mr-2" />
              Menu
            </TabsTrigger>
            <TabsTrigger value="reviews" className="data-[state=active]:bg-amber-500 data-[state=active]:text-stone-900">
              <Star className="w-4 h-4 mr-2" />
              Reviews
            </TabsTrigger>
          </TabsList>

          {/* ORDERS TAB */}
          <TabsContent value="orders">
            <Card className="rounded-2xl border-0 shadow-lg overflow-hidden">
              <div className="p-6 border-b bg-white">
                <div className="flex flex-wrap gap-4">
                  <div className="relative flex-grow max-w-sm">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400" />
                    <Input
                      placeholder="Search orders..."
                      value={orderSearch}
                      onChange={(e) => setOrderSearch(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                  <Select value={statusFilter} onValueChange={setStatusFilter}>
                    <SelectTrigger className="w-40">
                      <SelectValue placeholder="Filter by status" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="all">All Status</SelectItem>
                      <SelectItem value="received">Received</SelectItem>
                      <SelectItem value="preparing">Preparing</SelectItem>
                      <SelectItem value="almost_ready">Almost Ready</SelectItem>
                      <SelectItem value="ready">Ready</SelectItem>
                    </SelectContent>
                  </Select>
                  <Button variant="outline" onClick={() => refetchOrders()}>
                    <RefreshCw className="w-4 h-4 mr-2" />
                    Refresh
                  </Button>
                </div>
              </div>

              <Table>
                <TableHeader>
                  <TableRow className="bg-stone-50">
                    <TableHead>Order ID</TableHead>
                    <TableHead>Customer</TableHead>
                    <TableHead>Items</TableHead>
                    <TableHead>Total</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {ordersLoading ? (
                    <TableRow>
                      <TableCell colSpan={7} className="text-center py-12">
                        <Loader2 className="w-8 h-8 mx-auto animate-spin text-stone-400" />
                      </TableCell>
                    </TableRow>
                  ) : filteredOrders.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={7} className="text-center py-12 text-stone-500">
                        No orders found
                      </TableCell>
                    </TableRow>
                  ) : (
                    filteredOrders.map((order) => {
                      const status = statusConfig[order.status];
                      const StatusIcon = status?.icon || Package;
                      return (
                        <TableRow key={order.id}>
                          <TableCell className="font-mono font-medium">{order.order_id}</TableCell>
                          <TableCell>
                            <div>
                              <p className="font-medium">{order.customer_name}</p>
                              <p className="text-sm text-stone-500">{order.customer_email}</p>
                            </div>
                          </TableCell>
                          <TableCell>
                            <div className="text-sm">
                              {order.items?.map((item, i) => (
                                <span key={i}>{item.dish_name} ×{item.quantity}{i < order.items.length - 1 ? ', ' : ''}</span>
                              ))}
                            </div>
                          </TableCell>
                          <TableCell className="font-semibold">${order.total_amount?.toFixed(2)}</TableCell>
                          <TableCell>
                            <Badge className={`${status?.color} border-0`}>
                              <StatusIcon className="w-3 h-3 mr-1" />
                              {status?.label}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-stone-500 text-sm">
                            {format(new Date(order.created_date), 'MMM d, h:mm a')}
                          </TableCell>
                          <TableCell>
                            <Select
                              value={order.status}
                              onValueChange={(value) => updateOrderMutation.mutate({ 
                                orderId: order.id, 
                                order,
                                newStatus: value 
                              })}
                            >
                              <SelectTrigger className="w-36">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="received">Received</SelectItem>
                                <SelectItem value="preparing">Preparing</SelectItem>
                                <SelectItem value="almost_ready">Almost Ready</SelectItem>
                                <SelectItem value="ready">Ready</SelectItem>
                              </SelectContent>
                            </Select>
                          </TableCell>
                        </TableRow>
                      );
                    })
                  )}
                </TableBody>
              </Table>
            </Card>
          </TabsContent>

          {/* MENU TAB */}
          <TabsContent value="menu">
            <Card className="rounded-2xl border-0 shadow-lg overflow-hidden">
              <div className="p-6 border-b bg-white flex justify-between items-center">
                <h2 className="text-xl font-medium">Menu Items</h2>
                <Dialog open={dishDialogOpen} onOpenChange={setDishDialogOpen}>
                  <DialogTrigger asChild>
                    <Button 
                      onClick={() => setEditingDish(null)}
                      className="bg-amber-500 hover:bg-amber-600 text-stone-900"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Add Dish
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="max-w-md">
                    <DialogHeader>
                      <DialogTitle>{editingDish ? 'Edit Dish' : 'Add New Dish'}</DialogTitle>
                    </DialogHeader>
                    <DishForm 
                      dish={editingDish} 
                      onSave={(data) => saveDishMutation.mutate(data)}
                      isLoading={saveDishMutation.isPending}
                    />
                  </DialogContent>
                </Dialog>
              </div>

              <Table>
                <TableHeader>
                  <TableRow className="bg-stone-50">
                    <TableHead>Dish</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Price</TableHead>
                    <TableHead>Featured</TableHead>
                    <TableHead>Available</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {dishesLoading ? (
                    <TableRow>
                      <TableCell colSpan={6} className="text-center py-12">
                        <Loader2 className="w-8 h-8 mx-auto animate-spin text-stone-400" />
                      </TableCell>
                    </TableRow>
                  ) : dishes.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={6} className="text-center py-12 text-stone-500">
                        No dishes yet. Add your first dish!
                      </TableCell>
                    </TableRow>
                  ) : (
                    dishes.map((dish) => (
                      <TableRow key={dish.id}>
                        <TableCell>
                          <div className="flex items-center gap-3">
                            <img 
                              src={dish.image_url || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=100&q=80'} 
                              alt={dish.name}
                              className="w-12 h-12 rounded-lg object-cover"
                            />
                            <div>
                              <p className="font-medium">{dish.name}</p>
                              <p className="text-sm text-stone-500 line-clamp-1">{dish.description}</p>
                            </div>
                          </div>
                        </TableCell>
                        <TableCell className="capitalize">{dish.category?.replace('_', ' ')}</TableCell>
                        <TableCell className="font-semibold">${dish.price?.toFixed(2)}</TableCell>
                        <TableCell>
                          <Badge variant={dish.is_featured ? 'default' : 'outline'}>
                            {dish.is_featured ? 'Yes' : 'No'}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <Badge variant={dish.is_available ? 'default' : 'outline'} className={dish.is_available ? 'bg-green-100 text-green-700' : ''}>
                            {dish.is_available ? 'Yes' : 'No'}
                          </Badge>
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-2">
                            <Button 
                              variant="ghost" 
                              size="icon"
                              onClick={() => {
                                setEditingDish(dish);
                                setDishDialogOpen(true);
                              }}
                            >
                              <Eye className="w-4 h-4" />
                            </Button>
                            <Button 
                              variant="ghost" 
                              size="icon"
                              onClick={() => deleteDishMutation.mutate(dish.id)}
                              className="text-red-500 hover:text-red-700"
                            >
                              <Trash2 className="w-4 h-4" />
                            </Button>
                          </div>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </Card>
          </TabsContent>

          {/* REVIEWS TAB */}
          <TabsContent value="reviews">
            <Card className="rounded-2xl border-0 shadow-lg overflow-hidden">
              <div className="p-6 border-b bg-white">
                <h2 className="text-xl font-medium">Customer Reviews</h2>
              </div>

              <Table>
                <TableHeader>
                  <TableRow className="bg-stone-50">
                    <TableHead>Reviewer</TableHead>
                    <TableHead>Rating</TableHead>
                    <TableHead>Comment</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Approved</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {reviewsLoading ? (
                    <TableRow>
                      <TableCell colSpan={6} className="text-center py-12">
                        <Loader2 className="w-8 h-8 mx-auto animate-spin text-stone-400" />
                      </TableCell>
                    </TableRow>
                  ) : reviews.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={6} className="text-center py-12 text-stone-500">
                        No reviews yet
                      </TableCell>
                    </TableRow>
                  ) : (
                    reviews.map((review) => (
                      <TableRow key={review.id}>
                        <TableCell className="font-medium">
                          {review.is_anonymous ? 'Anonymous' : review.reviewer_name || 'Guest'}
                        </TableCell>
                        <TableCell>
                          <div className="flex gap-0.5">
                            {[...Array(5)].map((_, i) => (
                              <Star key={i} className={`w-4 h-4 ${i < review.rating ? 'fill-amber-400 text-amber-400' : 'text-stone-200'}`} />
                            ))}
                          </div>
                        </TableCell>
                        <TableCell className="max-w-xs truncate">{review.comment}</TableCell>
                        <TableCell className="text-stone-500 text-sm">
                          {format(new Date(review.created_date), 'MMM d, yyyy')}
                        </TableCell>
                        <TableCell>
                          <Switch
                            checked={review.is_approved}
                            onCheckedChange={(checked) => toggleReviewMutation.mutate({ id: review.id, is_approved: checked })}
                          />
                        </TableCell>
                        <TableCell>
                          <Button 
                            variant="ghost" 
                            size="icon"
                            onClick={() => deleteReviewMutation.mutate(review.id)}
                            className="text-red-500 hover:text-red-700"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

// Dish Form Component
function DishForm({ dish, onSave, isLoading }) {
  const [name, setName] = useState(dish?.name || '');
  const [description, setDescription] = useState(dish?.description || '');
  const [price, setPrice] = useState(dish?.price || '');
  const [category, setCategory] = useState(dish?.category || 'main_courses');
  const [imageUrl, setImageUrl] = useState(dish?.image_url || '');
  const [isFeatured, setIsFeatured] = useState(dish?.is_featured || false);
  const [isAvailable, setIsAvailable] = useState(dish?.is_available !== false);

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave({
      name,
      description,
      price: parseFloat(price),
      category,
      image_url: imageUrl,
      is_featured: isFeatured,
      is_available: isAvailable
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <Label>Name</Label>
        <Input value={name} onChange={(e) => setName(e.target.value)} required />
      </div>
      <div>
        <Label>Description</Label>
        <Textarea value={description} onChange={(e) => setDescription(e.target.value)} />
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label>Price ($)</Label>
          <Input type="number" step="0.01" value={price} onChange={(e) => setPrice(e.target.value)} required />
        </div>
        <div>
          <Label>Category</Label>
          <Select value={category} onValueChange={setCategory}>
            <SelectTrigger>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="starters">Starters</SelectItem>
              <SelectItem value="main_courses">Main Courses</SelectItem>
              <SelectItem value="desserts">Desserts</SelectItem>
              <SelectItem value="drinks">Drinks</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      <div>
        <Label>Image URL</Label>
        <Input value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} placeholder="https://..." />
      </div>
      <div className="flex gap-6">
        <div className="flex items-center gap-2">
          <Switch checked={isFeatured} onCheckedChange={setIsFeatured} />
          <Label>Featured</Label>
        </div>
        <div className="flex items-center gap-2">
          <Switch checked={isAvailable} onCheckedChange={setIsAvailable} />
          <Label>Available</Label>
        </div>
      </div>
      <Button type="submit" className="w-full bg-amber-500 hover:bg-amber-600 text-stone-900" disabled={isLoading}>
        {isLoading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
        {dish ? 'Update Dish' : 'Create Dish'}
      </Button>
    </form>
  );
}