"use client";

import { Heart, Menu, X } from "lucide-react";
import { useState } from "react";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 glass-card border-b border-gray-100/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-medical-500 rounded-xl flex items-center justify-center shadow-lg shadow-primary-500/30">
              <Heart className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold gradient-text">HealthConnect</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <a href="#" className="text-gray-600 hover:text-primary-600 font-medium transition-colors">
              Home
            </a>
            <a href="#form" className="text-gray-600 hover:text-primary-600 font-medium transition-colors">
              Patient Intake
            </a>
            <a href="#faq" className="text-gray-600 hover:text-primary-600 font-medium transition-colors">
              FAQ
            </a>
            <a href="#contact" className="text-gray-600 hover:text-primary-600 font-medium transition-colors">
              Contact
            </a>
          </nav>

          {/* CTA Button */}
          <div className="hidden md:block">
            <button className="btn-primary text-sm">
              Emergency: 911
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 rounded-lg hover:bg-gray-100 transition-colors"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="w-6 h-6 text-gray-600" />
            ) : (
              <Menu className="w-6 h-6 text-gray-600" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-100 animate-fade-in">
            <nav className="flex flex-col gap-4">
              <a href="#" className="text-gray-600 hover:text-primary-600 font-medium transition-colors px-2 py-1">
                Home
              </a>
              <a href="#form" className="text-gray-600 hover:text-primary-600 font-medium transition-colors px-2 py-1">
                Patient Intake
              </a>
              <a href="#faq" className="text-gray-600 hover:text-primary-600 font-medium transition-colors px-2 py-1">
                FAQ
              </a>
              <a href="#contact" className="text-gray-600 hover:text-primary-600 font-medium transition-colors px-2 py-1">
                Contact
              </a>
              <button className="btn-primary text-sm mt-2">
                Emergency: 911
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
