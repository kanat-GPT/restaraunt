import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { CartProvider, useCart } from './components/common/CartContext';
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { 
  Menu, X, ShoppingBag, Home, Utensils, Star, 
  MapPin, Phone, Mail, Instagram, Facebook, Settings
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

function Navigation({ currentPageName }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', page: 'Home', icon: Home },
    { name: 'Menu', page: 'Menu', icon: Utensils },
    { name: 'Reviews', page: 'Reviews', icon: Star },
    { name: 'Track Order', page: 'TrackOrder', icon: MapPin },
  ];

  const isHomePage = currentPageName === 'Home';
  const isAdminPage = currentPageName === 'Admin';

  if (isAdminPage) return null;

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled || !isHomePage
          ? 'bg-white/95 backdrop-blur-md shadow-sm' 
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link to={createPageUrl('Home')} className="flex items-center gap-2">
            <span className={`text-2xl font-light tracking-wide ${
              isScrolled || !isHomePage ? 'text-stone-900' : 'text-white'
            }`}>
              <span className="font-serif italic text-amber-500">T</span>astoria
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.page}
                to={createPageUrl(link.page)}
                className={`text-sm font-medium transition-colors hover:text-amber-500 ${
                  currentPageName === link.page
                    ? 'text-amber-500'
                    : isScrolled || !isHomePage ? 'text-stone-700' : 'text-white/90'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-4">
            <Link to={createPageUrl('Menu')}>
              <Button 
                className={`hidden sm:flex rounded-full ${
                  isScrolled || !isHomePage
                    ? 'bg-amber-500 hover:bg-amber-600 text-stone-900'
                    : 'bg-white/20 backdrop-blur hover:bg-white/30 text-white border border-white/30'
                }`}
              >
                Order Online
              </Button>
            </Link>

            {/* Mobile Menu */}
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild>
                <Button 
                  variant="ghost" 
                  size="icon" 
                  className={`md:hidden ${isScrolled || !isHomePage ? 'text-stone-900' : 'text-white'}`}
                >
                  <Menu className="w-6 h-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-80">
                <div className="flex flex-col h-full">
                  <div className="flex-grow py-8">
                    <nav className="space-y-4">
                      {navLinks.map((link) => (
                        <Link
                          key={link.page}
                          to={createPageUrl(link.page)}
                          onClick={() => setMobileMenuOpen(false)}
                          className={`flex items-center gap-3 px-4 py-3 rounded-xl transition-colors ${
                            currentPageName === link.page
                              ? 'bg-amber-100 text-amber-700'
                              : 'hover:bg-stone-100 text-stone-700'
                          }`}
                        >
                          <link.icon className="w-5 h-5" />
                          {link.name}
                        </Link>
                      ))}
                    </nav>
                  </div>
                  <Link to={createPageUrl('Menu')} onClick={() => setMobileMenuOpen(false)}>
                    <Button className="w-full bg-amber-500 hover:bg-amber-600 text-stone-900 rounded-full py-6">
                      Order Online
                    </Button>
                  </Link>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}

function Footer({ currentPageName }) {
  if (currentPageName === 'Admin') return null;

  return (
    <footer className="bg-stone-900 text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <Link to={createPageUrl('Home')} className="inline-block mb-4">
              <span className="text-3xl font-light tracking-wide">
                <span className="font-serif italic text-amber-500">T</span>astoria
              </span>
            </Link>
            <p className="text-stone-400 mb-6 max-w-md">
              Where every flavor tells a story. Experience culinary excellence 
              crafted with passion and served with love.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-stone-800 hover:bg-amber-600 flex items-center justify-center transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-stone-800 hover:bg-amber-600 flex items-center justify-center transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-medium mb-4">Quick Links</h3>
            <nav className="space-y-3">
              <Link to={createPageUrl('Menu')} className="block text-stone-400 hover:text-amber-500 transition-colors">
                Menu
              </Link>
              <Link to={createPageUrl('Reviews')} className="block text-stone-400 hover:text-amber-500 transition-colors">
                Reviews
              </Link>
              <Link to={createPageUrl('TrackOrder')} className="block text-stone-400 hover:text-amber-500 transition-colors">
                Track Order
              </Link>
              <Link to={createPageUrl('Admin')} className="block text-stone-400 hover:text-amber-500 transition-colors">
                Admin
              </Link>
            </nav>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-medium mb-4">Contact Us</h3>
            <div className="space-y-3 text-stone-400">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-amber-500" />
                <span>123 Culinary Street, NYC</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-amber-500" />
                <span>(555) 123-4567</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-500" />
                <span>hello@tastoria.com</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-stone-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-stone-500 text-sm">
            © 2024 Tastoria. All rights reserved.
          </p>
          <p className="text-stone-500 text-sm">
            Open Daily: 11:00 AM - 10:00 PM
          </p>
        </div>
      </div>
    </footer>
  );
}

export default function Layout({ children, currentPageName }) {
  const isHomePage = currentPageName === 'Home';

  return (
    <CartProvider>
      <div className="min-h-screen flex flex-col bg-white">
        <Navigation currentPageName={currentPageName} />
        <main className={`flex-grow ${!isHomePage && currentPageName !== 'Admin' ? 'pt-20' : ''}`}>
          {children}
        </main>
        <Footer currentPageName={currentPageName} />
      </div>
    </CartProvider>
  );
}