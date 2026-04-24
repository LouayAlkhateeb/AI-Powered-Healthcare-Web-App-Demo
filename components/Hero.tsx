"use client";

import { ArrowRight, Shield, Clock, Heart } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-gradient-to-br from-primary-200/40 to-medical-200/40 rounded-full blur-3xl transform translate-x-1/3 -translate-y-1/3" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-gradient-to-tr from-medical-200/30 to-primary-200/30 rounded-full blur-3xl transform -translate-x-1/3 translate-y-1/3" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="space-y-8 animate-fade-in">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-50 border border-primary-100 rounded-full">
              <span className="w-2 h-2 bg-primary-500 rounded-full animate-pulse" />
              <span className="text-sm font-medium text-primary-700">
                Now Accepting New Patients
              </span>
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              Your Health,{" "}
              <span className="gradient-text">Simplified</span>
            </h1>

            <p className="text-lg md:text-xl text-gray-600 max-w-xl">
              Experience modern healthcare with AI-powered patient intake, 
              instant support, and seamless communication with your healthcare team.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="#form"
                className="btn-primary inline-flex items-center gap-2"
              >
                Get Started
                <ArrowRight className="w-5 h-5" />
              </a>
              <a
                href="#faq"
                className="btn-secondary inline-flex items-center gap-2"
              >
                Learn More
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-gray-200">
              <div>
                <p className="text-3xl font-bold gradient-text">24/7</p>
                <p className="text-sm text-gray-500">AI Support</p>
              </div>
              <div>
                <p className="text-3xl font-bold gradient-text">50K+</p>
                <p className="text-sm text-gray-500">Patients Served</p>
              </div>
              <div>
                <p className="text-3xl font-bold gradient-text">4.9</p>
                <p className="text-sm text-gray-500">Patient Rating</p>
              </div>
            </div>
          </div>

          {/* Features Cards */}
          <div className="grid gap-6 animate-slide-up">
            <div className="glass-card rounded-2xl p-6 flex items-start gap-4 hover:shadow-2xl transition-shadow">
              <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center shrink-0">
                <Shield className="w-6 h-6 text-primary-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">Secure & Private</h3>
                <p className="text-gray-500 text-sm">
                  Your health data is encrypted and protected with industry-leading security standards.
                </p>
              </div>
            </div>

            <div className="glass-card rounded-2xl p-6 flex items-start gap-4 hover:shadow-2xl transition-shadow lg:translate-x-8">
              <div className="w-12 h-12 bg-medical-100 rounded-xl flex items-center justify-center shrink-0">
                <Clock className="w-6 h-6 text-medical-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">Faster Intake</h3>
                <p className="text-gray-500 text-sm">
                  AI-powered forms that adapt to your symptoms, reducing wait times by 60%.
                </p>
              </div>
            </div>

            <div className="glass-card rounded-2xl p-6 flex items-start gap-4 hover:shadow-2xl transition-shadow">
              <div className="w-12 h-12 bg-rose-100 rounded-xl flex items-center justify-center shrink-0">
                <Heart className="w-6 h-6 text-rose-600" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">Patient-Centered Care</h3>
                <p className="text-gray-500 text-sm">
                  Personalized attention with 24/7 AI support and dedicated healthcare coordinators.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
