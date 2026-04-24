"use client";

import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";

export default function Contact() {
  return (
    <section id="contact" className="py-16 md:py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="section-title mb-4">Get in Touch</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Have questions? We're here to help. Reach out to our team through any of the channels below.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* Phone */}
          <div className="glass-card rounded-2xl p-6 text-center hover:shadow-xl transition-shadow group">
            <div className="w-14 h-14 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
              <Phone className="w-7 h-7 text-primary-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Phone</h3>
            <p className="text-gray-500 text-sm mb-3">Mon-Fri 8am-6pm</p>
            <a 
              href="tel:+15551234567" 
              className="text-primary-600 font-medium hover:text-primary-700 transition-colors"
            >
              (555) 123-4567
            </a>
          </div>

          {/* Email */}
          <div className="glass-card rounded-2xl p-6 text-center hover:shadow-xl transition-shadow group">
            <div className="w-14 h-14 bg-medical-100 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
              <Mail className="w-7 h-7 text-medical-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Email</h3>
            <p className="text-gray-500 text-sm mb-3">24/7 Response</p>
            <a 
              href="mailto:support@healthconnect.com" 
              className="text-medical-600 font-medium hover:text-medical-700 transition-colors"
            >
              support@healthconnect.com
            </a>
          </div>

          {/* Location */}
          <div className="glass-card rounded-2xl p-6 text-center hover:shadow-xl transition-shadow group">
            <div className="w-14 h-14 bg-rose-100 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
              <MapPin className="w-7 h-7 text-rose-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Location</h3>
            <p className="text-gray-500 text-sm mb-3">Main Campus</p>
            <span className="text-rose-600 font-medium">
              123 Health Ave, Medical City
            </span>
          </div>

          {/* Hours */}
          <div className="glass-card rounded-2xl p-6 text-center hover:shadow-xl transition-shadow group">
            <div className="w-14 h-14 bg-amber-100 rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform">
              <Clock className="w-7 h-7 text-amber-600" />
            </div>
            <h3 className="font-semibold text-gray-900 mb-2">Hours</h3>
            <p className="text-gray-500 text-sm mb-3">Weekdays & Saturday</p>
            <span className="text-amber-600 font-medium">
              Mon-Fri: 8am-6pm
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
