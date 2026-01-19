'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Compass, Instagram, Twitter, Facebook, Youtube, Mail, MapPin, Phone } from 'lucide-react';

const footerLinks = {
  destinations: [
    { label: 'Europe', href: '/destinations?region=europe' },
    { label: 'Asia', href: '/destinations?region=asia' },
    { label: 'Americas', href: '/destinations?region=americas' },
    { label: 'Africa', href: '/destinations?region=africa' },
    { label: 'Oceania', href: '/destinations?region=oceania' },
  ],
  company: [
    { label: 'About Us', href: '/about' },
    { label: 'Careers', href: '/careers' },
    { label: 'Press', href: '/press' },
    { label: 'Partners', href: '/partners' },
    { label: 'Contact', href: '/contact' },
  ],
  support: [
    { label: 'Help Center', href: '/help' },
    { label: 'Safety', href: '/safety' },
    { label: 'Cancellation', href: '/cancellation' },
    { label: 'COVID-19', href: '/covid' },
    { label: 'FAQs', href: '/faqs' },
  ],
  legal: [
    { label: 'Privacy Policy', href: '/privacy' },
    { label: 'Terms of Service', href: '/terms' },
    { label: 'Cookie Policy', href: '/cookies' },
    { label: 'Accessibility', href: '/accessibility' },
  ],
};

const socialLinks = [
  { icon: Instagram, href: 'https://instagram.com', label: 'Instagram' },
  { icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
  { icon: Facebook, href: 'https://facebook.com', label: 'Facebook' },
  { icon: Youtube, href: 'https://youtube.com', label: 'YouTube' },
];

export function Footer() {
  return (
    <footer className="relative bg-sand-900 text-sand-100 overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-terracotta-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-ocean-500/10 rounded-full blur-3xl" />
      </div>

      <div className="relative container-custom mx-auto px-4 sm:px-6 lg:px-8">
        {/* Newsletter Section */}
        <div className="py-16 border-b border-sand-800">
          <div className="max-w-2xl mx-auto text-center">
            <motion.h3
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-2xl sm:text-3xl font-display font-bold mb-4"
            >
              Get Travel Inspiration
            </motion.h3>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-sand-400 mb-6"
            >
              Subscribe to receive personalized travel tips, exclusive deals, and destination highlights.
            </motion.p>
            <motion.form
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
            >
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-xl bg-sand-800 border border-sand-700 
                           text-sand-100 placeholder:text-sand-500
                           focus:outline-none focus:border-terracotta-500 focus:ring-2 focus:ring-terracotta-500/20
                           transition-all"
              />
              <button
                type="submit"
                className="px-6 py-3 rounded-xl bg-gradient-to-r from-terracotta-500 to-terracotta-600
                           text-white font-medium hover:from-terracotta-600 hover:to-terracotta-700
                           transform hover:scale-105 transition-all duration-200
                           shadow-lg shadow-terracotta-500/25"
              >
                Subscribe
              </button>
            </motion.form>
          </div>
        </div>

        {/* Main Footer Content */}
        <div className="py-16 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
          {/* Brand Column */}
          <div className="col-span-2 md:col-span-3 lg:col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-terracotta-500 to-terracotta-600 
                             flex items-center justify-center">
                <Compass className="w-6 h-6 text-white" />
              </div>
              <span className="font-display text-2xl font-bold text-white">TravelMuse</span>
            </Link>
            <p className="text-sand-400 mb-6 max-w-sm">
              AI-powered personalized travel discovery. Explore the world with recommendations 
              tailored to your unique travel style.
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-sand-400">
                <Mail className="w-5 h-5 text-terracotta-500" />
                <span>hello@travelmuse.com</span>
              </div>
              <div className="flex items-center gap-3 text-sand-400">
                <Phone className="w-5 h-5 text-terracotta-500" />
                <span>+1 (555) 123-4567</span>
              </div>
              <div className="flex items-center gap-3 text-sand-400">
                <MapPin className="w-5 h-5 text-terracotta-500" />
                <span>San Francisco, CA</span>
              </div>
            </div>
          </div>

          {/* Destinations */}
          <div>
            <h4 className="font-semibold text-white mb-4">Destinations</h4>
            <ul className="space-y-3">
              {footerLinks.destinations.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sand-400 hover:text-terracotta-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="font-semibold text-white mb-4">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sand-400 hover:text-terracotta-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 className="font-semibold text-white mb-4">Support</h4>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sand-400 hover:text-terracotta-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h4 className="font-semibold text-white mb-4">Legal</h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sand-400 hover:text-terracotta-400 transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-sand-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sand-500 text-sm">
            © {new Date().getFullYear()} TravelMuse. All rights reserved.
          </p>
          <p className="text-sand-500 text-sm">
            Powered by{' '}
            <a 
              href="https://www.contentstack.com" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-terracotta-400 hover:text-terracotta-300 transition-colors"
            >
              Contentstack
            </a>
          </p>
          <div className="flex items-center gap-4">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-sand-800 flex items-center justify-center
                           text-sand-400 hover:text-white hover:bg-terracotta-500
                           transition-all duration-200"
                aria-label={social.label}
              >
                <social.icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
