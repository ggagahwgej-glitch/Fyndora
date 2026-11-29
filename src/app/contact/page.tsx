'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Mail, Phone, MapPin, Clock, Send, Check, MessageSquare } from 'lucide-react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { siteConfig } from '@/config/siteConfig';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'Product Suggestion',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      setSubmitted(true);
      setFormData({
        name: '',
        email: '',
        subject: 'Product Suggestion',
        message: '',
      });
      setTimeout(() => setSubmitted(false), 6000);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-brand-bg">
      <Header />

      <main className="flex-1 py-10 sm:py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <nav className="flex items-center gap-2 text-xs text-brand-subtext mb-6">
            <Link href="/" className="hover:text-brand-dark">
              Home
            </Link>
            <span>/</span>
            <span className="text-brand-dark font-semibold">Contact &amp; Partnerships</span>
          </nav>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Left Col: Contact Info */}
            <div className="p-6 sm:p-8 rounded-4xl bg-brand-dark text-white flex flex-col justify-between shadow-soft-sm">
              <div>
                <span className="text-xs font-bold text-lavender-400 uppercase tracking-wider block mb-2">
                  Get in Touch
                </span>
                <h1 className="text-2xl font-extrabold text-white tracking-tight">
                  Contact Fyndora
                </h1>
                <p className="mt-2 text-xs sm:text-sm text-gray-400 leading-relaxed">
                  Have a product recommendation, affiliate partnership inquiry, or feedback? We&apos;d love
                  to hear from you.
                </p>

                <div className="mt-8 space-y-4 text-xs text-gray-300">
                  <div className="flex items-start gap-3">
                    <Mail className="w-4 h-4 text-lavender-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold block text-white">General Inquiries</span>
                      <a href={`mailto:${siteConfig.contact.email}`} className="hover:underline">
                        {siteConfig.contact.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MessageSquare className="w-4 h-4 text-mint-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold block text-white">Curator Suggestions</span>
                      <a href={`mailto:${siteConfig.contact.supportEmail}`} className="hover:underline">
                        {siteConfig.contact.supportEmail}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-coral-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold block text-white">Location</span>
                      <p>{siteConfig.contact.address}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-skyAccent-400 flex-shrink-0 mt-0.5" />
                    <div>
                      <span className="font-semibold block text-white">Working Hours</span>
                      <p>{siteConfig.contact.workingHours}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 pt-4 border-t border-gray-800 text-[11px] text-gray-400">
                Note: For orders, tracking, and returns, please contact the retailer (Amazon,
                Flipkart, Myntra, etc.) directly.
              </div>
            </div>

            {/* Right Col: Inquiry Form */}
            <div className="md:col-span-2 p-6 sm:p-8 rounded-4xl bg-white border border-brand-border/80 shadow-soft-sm">
              <h2 className="text-xl font-bold text-brand-dark mb-1">Send a Message</h2>
              <p className="text-xs text-brand-subtext mb-6">
                Fill in the details below and our editorial team will get back to you within 24 hours.
              </p>

              {submitted ? (
                <div className="p-6 rounded-3xl bg-mint-50 border border-mint-200 text-center animate-fade-in">
                  <div className="w-12 h-12 rounded-full bg-mint-100 text-mint-600 flex items-center justify-center mx-auto mb-3">
                    <Check className="w-6 h-6 stroke-[2.5]" />
                  </div>
                  <h3 className="font-bold text-mint-900 text-base">Message Sent Successfully!</h3>
                  <p className="mt-1 text-xs text-mint-700">
                    Thank you for reaching out. We have received your inquiry and will respond shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-brand-dark mb-1">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        required
                        placeholder="e.g. Rahul Sharma"
                        className="w-full px-4 py-2.5 rounded-2xl bg-brand-bg border border-brand-border text-xs sm:text-sm text-brand-dark focus:bg-white focus:border-lavender-500"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-brand-dark mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        required
                        placeholder="e.g. rahul@example.com"
                        className="w-full px-4 py-2.5 rounded-2xl bg-brand-bg border border-brand-border text-xs sm:text-sm text-brand-dark focus:bg-white focus:border-lavender-500"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-brand-dark mb-1">Subject</label>
                    <select
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-2xl bg-brand-bg border border-brand-border text-xs sm:text-sm text-brand-dark focus:bg-white focus:border-lavender-500"
                    >
                      <option value="Product Suggestion">Suggest a Curated Product</option>
                      <option value="Brand Partnership">Brand / Merchant Partnership</option>
                      <option value="Broken Link Report">Report an Inaccurate Link or Price</option>
                      <option value="General Feedback">General Feedback</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-brand-dark mb-1">
                      Your Message *
                    </label>
                    <textarea
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      required
                      rows={5}
                      placeholder="Share your thoughts, suggestions, or product link..."
                      className="w-full px-4 py-2.5 rounded-2xl bg-brand-bg border border-brand-border text-xs sm:text-sm text-brand-dark focus:bg-white focus:border-lavender-500"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 px-6 rounded-2xl bg-brand-dark hover:bg-lavender-600 active:scale-95 text-white font-bold text-xs sm:text-sm transition-all shadow-soft-sm flex items-center justify-center gap-2"
                  >
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
