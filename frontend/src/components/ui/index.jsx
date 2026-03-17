import React from 'react';
import { motion } from 'framer-motion';
import { Loader2 } from 'lucide-react';

export function SectionHeader({ subtitle, title, description, center = true, light = false }) {
  return (
    <div className={`max-w-2xl mb-14 ${center ? 'mx-auto text-center' : ''}`}>
      {subtitle && <p className="section-subtitle">{subtitle}</p>}
      <h2 className={`section-title mb-4 ${light ? 'text-white' : 'text-gray-900'}`}>{title}</h2>
      {description && <p className={`text-base leading-relaxed ${light ? 'text-rose-100' : 'text-gray-500'}`}>{description}</p>}
    </div>
  );
}

export function LoadingSpinner({ size = 'md', text }) {
  const sizes = { sm: 'w-5 h-5', md: 'w-8 h-8', lg: 'w-12 h-12' };
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-12">
      <Loader2 className={`${sizes[size]} text-rose-500 animate-spin`} />
      {text && <p className="text-sm text-gray-400 font-body">{text}</p>}
    </div>
  );
}

export function StatCard({ label, value, icon: Icon, color = 'rose', delay = 0 }) {
  const colors = {
    rose: 'bg-rose-50 text-rose-600',
    blue: 'bg-blue-50 text-blue-600',
    green: 'bg-green-50 text-green-600',
    amber: 'bg-amber-50 text-amber-600',
  };
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
      transition={{ delay }} className="bg-white rounded-2xl p-6 shadow-soft">
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm font-medium text-gray-500">{label}</p>
        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${colors[color]}`}>
          <Icon size={20} />
        </div>
      </div>
      <p className="text-3xl font-display font-semibold text-gray-900">{value}</p>
    </motion.div>
  );
}

export function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="text-center py-16">
      <div className="w-16 h-16 bg-rose-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
        <Icon size={28} className="text-rose-300" />
      </div>
      <h3 className="font-display text-xl font-semibold text-gray-700 mb-2">{title}</h3>
      <p className="text-gray-400 text-sm mb-6">{description}</p>
      {action}
    </div>
  );
}

export function Badge({ children, color = 'rose' }) {
  const colors = {
    rose: 'bg-rose-50 text-rose-600',
    green: 'bg-green-50 text-green-600',
    amber: 'bg-amber-50 text-amber-600',
    red: 'bg-red-50 text-red-600',
    gray: 'bg-gray-50 text-gray-600',
    blue: 'bg-blue-50 text-blue-600',
  };
  return <span className={`badge ${colors[color]}`}>{children}</span>;
}

export function PageHero({ tag, title, subtitle, children, image }) {
  return (
    <section className="pt-28 pb-16 bg-hero-gradient relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-rose-200/30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/3" />
      <div className="absolute bottom-0 left-0 w-56 h-56 bg-blush-200/20 rounded-full blur-2xl translate-y-1/3 -translate-x-1/4" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className={`flex ${image ? 'flex-col lg:flex-row items-center gap-12' : 'flex-col items-center text-center max-w-3xl mx-auto'}`}>
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
            className="flex-1">
            {tag && <p className="section-subtitle">{tag}</p>}
            <h1 className="section-title mb-5 text-balance">{title}</h1>
            {subtitle && <p className="text-gray-500 text-lg leading-relaxed mb-8">{subtitle}</p>}
            {children}
          </motion.div>
          {image && (
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.7, delay: 0.2 }} className="flex-1 flex justify-center">
              {image}
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
