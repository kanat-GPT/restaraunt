import React from 'react';
import { motion } from 'framer-motion';
import { Clock, MapPin, Phone, Mail, Instagram, Facebook } from 'lucide-react';

export default function ContactInfo() {
  const hours = [
    { day: 'Monday - Thursday', time: '11:00 AM - 10:00 PM' },
    { day: 'Friday - Saturday', time: '11:00 AM - 11:00 PM' },
    { day: 'Sunday', time: '12:00 PM - 9:00 PM' }
  ];

  return (
    <section className="py-24 bg-stone-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-12">
          {/* Hours */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center md:text-left"
          >
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-amber-500/10 mb-6">
              <Clock className="w-7 h-7 text-amber-600" />
            </div>
            <h3 className="text-xl font-medium text-stone-900 mb-4">Opening Hours</h3>
            <div className="space-y-2">
              {hours.map((h, i) => (
                <div key={i} className="flex justify-between text-stone-600">
                  <span>{h.day}</span>
                  <span className="font-medium">{h.time}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Location */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-center md:text-left"
          >
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-amber-500/10 mb-6">
              <MapPin className="w-7 h-7 text-amber-600" />
            </div>
            <h3 className="text-xl font-medium text-stone-900 mb-4">Find Us</h3>
            <p className="text-stone-600 mb-4">
              123 Culinary Street<br />
              Downtown, New York<br />
              NY 10001
            </p>
            <a 
              href="https://maps.google.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-amber-600 hover:text-amber-700 font-medium"
            >
              Get Directions →
            </a>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-center md:text-left"
          >
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-amber-500/10 mb-6">
              <Phone className="w-7 h-7 text-amber-600" />
            </div>
            <h3 className="text-xl font-medium text-stone-900 mb-4">Contact Us</h3>
            <div className="space-y-3 text-stone-600 mb-6">
              <div className="flex items-center justify-center md:justify-start gap-2">
                <Phone className="w-4 h-4" />
                <span>(555) 123-4567</span>
              </div>
              <div className="flex items-center justify-center md:justify-start gap-2">
                <Mail className="w-4 h-4" />
                <span>hello@tastoria.com</span>
              </div>
            </div>
            <div className="flex gap-4 justify-center md:justify-start">
              <a 
                href="#" 
                className="w-10 h-10 rounded-full bg-stone-900 flex items-center justify-center text-white hover:bg-amber-600 transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a 
                href="#" 
                className="w-10 h-10 rounded-full bg-stone-900 flex items-center justify-center text-white hover:bg-amber-600 transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}