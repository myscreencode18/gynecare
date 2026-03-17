import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Phone, Mail, MapPin, Clock, Instagram, Facebook, Youtube } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 bg-rose-gradient rounded-xl flex items-center justify-center">
                <Heart className="text-white fill-white" size={16} />
              </div>
              <div>
                <span className="font-display text-xl font-semibold text-white">Gyne<span className="text-rose-400">Care</span></span>
                <p className="text-xs text-gray-400 leading-none -mt-0.5">Dr. Neha Sharma</p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-gray-400 mb-5">
              Compassionate gynecological care with 12+ years of expertise. Your health and comfort are our highest priority.
            </p>
            <div className="flex gap-3">
              {[Instagram, Facebook, Youtube].map((Icon, i) => (
                <a key={i} href="#" className="w-9 h-9 bg-gray-800 hover:bg-rose-500 rounded-lg flex items-center justify-center transition-colors duration-300">
                  <Icon size={15} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-display text-white font-semibold mb-5 text-lg">Quick Links</h4>
            <ul className="space-y-2.5">
              {[
                { to: '/', label: 'Home' },
                { to: '/about', label: 'About Doctor' },
                { to: '/services', label: 'Services' },
                { to: '/appointment', label: 'Book Appointment' },
                { to: '/blog', label: 'Health Blog' },
                { to: '/contact', label: 'Contact Us' },
              ].map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} className="text-sm text-gray-400 hover:text-rose-400 transition-colors flex items-center gap-1.5">
                    <span className="w-1 h-1 bg-rose-500 rounded-full"></span> {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-display text-white font-semibold mb-5 text-lg">Our Services</h4>
            <ul className="space-y-2.5">
              {[
                'Pregnancy Care', 'PCOS/PCOD Treatment', 'Infertility Consultation',
                'High-Risk Pregnancy', 'Menstrual Disorders', 'Family Planning',
                'Ultrasound & Scans', 'General Gynecology'
              ].map(s => (
                <li key={s}>
                  <Link to="/services" className="text-sm text-gray-400 hover:text-rose-400 transition-colors flex items-center gap-1.5">
                    <span className="w-1 h-1 bg-rose-500 rounded-full"></span> {s}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-white font-semibold mb-5 text-lg">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <MapPin size={16} className="text-rose-400 mt-0.5 shrink-0" />
                <span className="text-sm text-gray-400">123 Health Avenue, Arera Colony, Bhopal, MP 462016</span>
              </li>
              <li className="flex gap-3">
                <Phone size={16} className="text-rose-400 shrink-0" />
                <a href="tel:+917612345678" className="text-sm text-gray-400 hover:text-rose-400 transition-colors">+91 761-234-5678</a>
              </li>
              <li className="flex gap-3">
                <Mail size={16} className="text-rose-400 shrink-0" />
                <a href="mailto:dr.neha@gynecare.com" className="text-sm text-gray-400 hover:text-rose-400 transition-colors">dr.neha@gynecare.com</a>
              </li>
              <li className="flex gap-3">
                <Clock size={16} className="text-rose-400 shrink-0 mt-0.5" />
                <div className="text-sm text-gray-400">
                  <p>Mon–Sat: 9 AM – 1 PM</p>
                  <p>Mon–Sat: 4 PM – 7 PM</p>
                  <p className="text-rose-400">Sunday: Closed</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">© 2024 GyneCare – Dr. Neha Sharma. All rights reserved.</p>
          <p className="text-sm text-gray-500">FOGSI Member · Apollo Hospital Affiliate · MBBS, MD (OBG)</p>
        </div>
      </div>
    </footer>
  );
}
