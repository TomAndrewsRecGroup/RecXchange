"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { Cookie } from 'lucide-react';
import { LegalCard, LegalLabel } from '@/components/legal/LegalUi';

export default function CookiePolicyPage() {
  return (
    <div className="rx2 min-h-screen">
      <div className="relative z-10 pt-16 sm:pt-20 md:pt-28 pb-12 sm:pb-16 md:pb-20 px-4 sm:px-6">
        <div className="max-w-[900px] mx-auto">

          {/* Header */}
          <motion.header initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-8 sm:mb-12 md:mb-16 mt-6">
            <LegalLabel>TRANSPARENT TRACKING</LegalLabel>
            <h1 className="text-[32px] sm:text-4xl md:text-5xl lg:text-6xl font-extrabold text-rx-ink mb-3 sm:mb-4 md:mb-6 tracking-tight leading-[1.1] pb-2 px-2 mt-6">
              Cookie Policy
            </h1>
            <p className="text-rx-soft text-base md:text-lg max-w-3xl mx-auto leading-relaxed px-2 mt-6">
              We use cookies to improve your experience. Here's exactly what we track and why.
            </p>
          </motion.header>

          {/* Content */}
          <LegalCard>
            <div>
              <section className="mb-8">
                <p className="text-rx-soft text-base leading-relaxed">
                  This Cookie Policy explains how RecXchange uses cookies and similar tracking technologies when you visit our website or use our platform.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-xl sm:text-2xl font-bold text-rx-ink mb-4 flex items-center gap-3">
                  <Cookie className="text-rx-petrol" size={24} />
                  What Are Cookies?
                </h2>
                <p className="text-rx-soft text-base leading-relaxed">
                  Cookies are small text files stored on your device when you visit websites. They help us recognize your device, remember your preferences, and improve your experience.
                </p>
              </section>

              <section className="mb-8">
                <h2 className="text-xl sm:text-2xl font-bold text-rx-ink mb-4">Types of Cookies We Use</h2>
                <div className="space-y-4">
                  {[
                    { title: 'Essential Cookies', desc: 'Required for the platform to function. These cookies are necessary for authentication, security, and core features. You cannot opt out of these.' },
                    { title: 'Performance Cookies', desc: 'Help us understand how visitors use our site through analytics (e.g., Google Analytics). Data is anonymized and aggregated.' },
                    { title: 'Functionality Cookies', desc: 'Remember your preferences and settings to provide a personalized experience.' },
                    { title: 'Marketing Cookies', desc: 'Track engagement with marketing content. Only used with your explicit consent.' }
                  ].map((type, i) => (
                    <LegalCard key={i} compact>
                      <h3 className="text-rx-ink font-bold mb-2">{type.title}</h3>
                      <p className="text-rx-soft text-sm">{type.desc}</p>
                    </LegalCard>
                  ))}
                </div>
              </section>

              <section className="mb-8">
                <h2 className="text-xl sm:text-2xl font-bold text-rx-ink mb-4">Managing Cookies</h2>
                <p className="text-rx-soft text-base leading-relaxed mb-4">
                  You have full control over cookies. When you first visit our site, you'll see a cookie banner allowing you to accept or customize your preferences.
                </p>
                <p className="text-rx-soft text-base leading-relaxed">
                  You can also manage cookies through your browser settings. Note that blocking essential cookies may impact platform functionality.
                </p>
              </section>

              <section>
                <h2 className="text-xl sm:text-2xl font-bold text-rx-ink mb-4">Questions?</h2>
                <p className="text-rx-soft text-base leading-relaxed">
                  For questions about our cookie usage, contact us at{' '}
                  <a href="mailto:privacy@recxchange.io" className="text-rx-petrol underline underline-offset-2 hover:text-rx-ink transition-colors">
                    privacy@recxchange.io
                  </a>
                </p>
              </section>

              <div className="mt-8 pt-6 border-t border-rx-hairline text-center">
                <p className="text-rx-soft text-sm">Last updated: February 27, 2026</p>
              </div>
            </div>
          </LegalCard>
        </div>
      </div>
    </div>
  );
}
