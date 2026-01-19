'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Compass, Search, User, Sparkles } from 'lucide-react';

const navLinks = [
  { href: '/destinations', label: 'Destinations' },
  { href: '/guides', label: 'Guides' },
  { href: '/itineraries', label: 'Itineraries' },
  { href: '/experiences', label: 'Experiences' },
];

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-white/80 backdrop-blur-xl shadow-lg shadow-sand-200/20'
            : 'bg-transparent'
        }`}
      >
        <nav className="container-custom mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <motion.div
                whileHover={{ rotate: 360 }}
                transition={{ duration: 0.6 }}
                className="w-10 h-10 rounded-xl bg-gradient-to-br from-terracotta-500 to-terracotta-600 
                           flex items-center justify-center shadow-lg shadow-terracotta-500/30"
              >
                <Compass className="w-6 h-6 text-white" />
              </motion.div>
              <span className="font-display text-2xl font-bold text-sand-900 group-hover:text-terracotta-600 transition-colors">
                TravelMuse
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-1">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="relative px-4 py-2 text-sand-700 font-medium hover:text-terracotta-600 
                             transition-colors group"
                >
                  {link.label}
                  <span className="absolute bottom-0 left-4 right-4 h-0.5 bg-gradient-to-r from-terracotta-500 to-ocean-500 
                                   scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
                </Link>
              ))}
            </div>

            {/* Right Actions */}
            <div className="hidden md:flex items-center gap-3">
              <button
                className="p-2.5 rounded-xl text-sand-600 hover:text-terracotta-600 
                           hover:bg-sand-100 transition-all duration-200"
                aria-label="Search"
              >
                <Search className="w-5 h-5" />
              </button>
              
              <Link
                href="/personalize"
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl
                           bg-gradient-to-r from-terracotta-100 to-sand-100
                           text-terracotta-700 font-medium
                           hover:from-terracotta-200 hover:to-sand-200
                           transition-all duration-200"
              >
                <Sparkles className="w-4 h-4" />
                <span>Personalize</span>
              </Link>

              <Link
                href="/auth"
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl
                           bg-gradient-to-r from-terracotta-500 to-terracotta-600
                           text-white font-medium shadow-lg shadow-terracotta-500/25
                           hover:from-terracotta-600 hover:to-terracotta-700
                           hover:shadow-xl hover:shadow-terracotta-500/30
                           transform hover:scale-105 transition-all duration-200"
              >
                <User className="w-4 h-4" />
                <span>Sign In</span>
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2.5 rounded-xl text-sand-600 hover:text-terracotta-600 
                         hover:bg-sand-100 transition-all duration-200"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 md:hidden"
          >
            <div 
              className="absolute inset-0 bg-sand-900/20 backdrop-blur-sm"
              onClick={() => setIsMobileMenuOpen(false)}
            />
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              className="absolute top-0 right-0 bottom-0 w-80 bg-white shadow-2xl"
            >
              <div className="p-6 pt-24">
                <nav className="space-y-2">
                  {navLinks.map((link, index) => (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                    >
                      <Link
                        href={link.href}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className="block px-4 py-3 rounded-xl text-lg font-medium text-sand-700 
                                   hover:text-terracotta-600 hover:bg-sand-100 transition-all"
                      >
                        {link.label}
                      </Link>
                    </motion.div>
                  ))}
                </nav>

                <div className="mt-8 pt-8 border-t border-sand-200 space-y-3">
                  <Link
                    href="/personalize"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl
                               bg-gradient-to-r from-terracotta-100 to-sand-100
                               text-terracotta-700 font-medium transition-all"
                  >
                    <Sparkles className="w-5 h-5" />
                    <span>Personalize Your Journey</span>
                  </Link>

                  <Link
                    href="/auth"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="flex items-center justify-center gap-2 w-full px-4 py-3 rounded-xl
                               bg-gradient-to-r from-terracotta-500 to-terracotta-600
                               text-white font-medium shadow-lg shadow-terracotta-500/25 transition-all"
                  >
                    <User className="w-5 h-5" />
                    <span>Sign In</span>
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
