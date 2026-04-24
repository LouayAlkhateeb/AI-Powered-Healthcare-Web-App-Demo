"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, HelpCircle } from "lucide-react";

const faqs = [
  {
    question: "How does the AI-powered patient intake work?",
    answer:
      "Our intelligent intake system analyzes your initial symptoms and concerns using advanced AI. Based on your input, it generates personalized follow-up questions to gather comprehensive information before your appointment. This helps our healthcare providers better understand your needs and reduces consultation time.",
  },
  {
    question: "Is my health information secure?",
    answer:
      "Absolutely. We employ industry-leading encryption and security protocols to protect your data. All information is stored in HIPAA-compliant systems, and we never share your data with third parties without your explicit consent.",
  },
  {
    question: "What should I do in case of a medical emergency?",
    answer:
      "For life-threatening emergencies, always call 911 immediately. For urgent but non-life-threatening concerns, contact our 24/7 nurse hotline at (555) 123-4567 or visit the nearest emergency room.",
  },
  {
    question: "How quickly can I get an appointment?",
    answer:
      "We offer same-day appointments for urgent concerns and typically schedule routine visits within 24-48 hours. Our telehealth option allows you to consult with a provider from the comfort of your home within hours.",
  },
  {
    question: "Do you accept insurance?",
    answer:
      "Yes, we accept most major insurance plans including Medicare and Medicaid. We also offer competitive self-pay rates and payment plans for uninsured patients. Contact our billing department for specific coverage questions.",
  },
  {
    question: "Can I communicate with my healthcare provider online?",
    answer:
      "Yes! Our patient portal allows secure messaging with your care team, access to test results, prescription refills, and appointment scheduling. You can also use our AI assistant for quick questions about our services.",
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-16 md:py-24 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-primary-50 border border-primary-100 rounded-full mb-4">
            <HelpCircle className="w-4 h-4 text-primary-600" />
            <span className="text-sm font-medium text-primary-700">FAQ</span>
          </div>
          <h2 className="section-title mb-4">Frequently Asked Questions</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Find answers to common questions about our services, or chat with our AI assistant for immediate help.
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="glass-card rounded-xl overflow-hidden transition-all duration-300"
            >
              <button
                onClick={() =>
                  setOpenIndex(openIndex === index ? null : index)
                }
                className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50/50 transition-colors"
              >
                <span className="font-semibold text-gray-900 pr-4">
                  {faq.question}
                </span>
                {openIndex === index ? (
                  <ChevronUp className="w-5 h-5 text-primary-500 shrink-0" />
                ) : (
                  <ChevronDown className="w-5 h-5 text-gray-400 shrink-0" />
                )}
              </button>
              {openIndex === index && (
                <div className="px-6 pb-6 animate-fade-in">
                  <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
