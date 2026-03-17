import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, Calendar, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const navLinks = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About' },
  { path: '/services', label: 'Services' },
  { path: '/blog', label: 'Health Blog' },
  { path: '/contact', label: 'Contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [pathname]);

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-400 ${
        scrolled ? 'bg-white/95 backdrop-blur-md shadow-soft py-3' : 'bg-transparent py-5'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2.5 group">
              <div className="w-9 h-9 bg-rose-gradient rounded-xl flex items-center justify-center shadow-button group-hover:scale-105 transition-transform duration-300">
                <Heart className="w-4.5 h-4.5 text-white fill-white" size={18} />
              </div>
              <div>
                <span className="font-display text-xl font-semibold text-gray-900">Gyne<span className="text-rose-500">Care</span></span>
                <p className="text-xs text-gray-400 font-body leading-none -mt-0.5">Dr. Neha Sharma</p>
              </div>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-8">
              {navLinks.map(({ path, label }) => (
                <Link key={path} to={path} className={`nav-link relative ${
                  pathname === path ? 'text-rose-600' : ''
                }`}>
                  {label}
                  {pathname === path && (
                    <motion.div layoutId="underline"
                      className="absolute -bottom-1 left-0 right-0 h-0.5 bg-rose-400 rounded-full"
                    />
                  )}
                </Link>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="hidden lg:flex items-center gap-3">
              <a href="tel:+917612345678" className="flex items-center gap-1.5 text-sm text-rose-600 hover:text-rose-700 font-semibold transition-colors">
                <Phone size={15} />
                +91 761-234-5678
              </a>
              <Link to="/appointment" className="btn-primary text-xs px-5 py-2.5">
                <Calendar size={14} /> Book Appointment
              </Link>
            </div>

            {/* Mobile Menu Toggle */}
            <button onClick={() => setMobileOpen(v => !v)} className="lg:hidden p-2 text-gray-600 hover:text-rose-500 transition-colors">
              {mobileOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed top-0 left-0 right-0 bottom-0 z-40 bg-white/98 backdrop-blur-md pt-24 px-6"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map(({ path, label }, i) => (
                <motion.div key={path}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                >
                  <Link to={path} className={`block py-3.5 text-lg font-semibold border-b border-rose-50 ${
                    pathname === path ? 'text-rose-600' : 'text-gray-700'
                  }`}>
                    {label}
                  </Link>
                </motion.div>
              ))}
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.35 }}
                className="pt-6 flex flex-col gap-3">
                <a href="tel:+917612345678" className="btn-secondary justify-center">
                  <Phone size={16} /> Call Clinic
                </a>
                <Link to="/appointment" className="btn-primary justify-center">
                  <Calendar size={16} /> Book Appointment
                </Link>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
