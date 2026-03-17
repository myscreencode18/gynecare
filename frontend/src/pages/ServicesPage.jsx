import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Calendar, Baby, Activity, Heart, Shield, Users, Star } from 'lucide-react';
import { getServices } from '../utils/api';
import { PageHero, LoadingSpinner, SectionHeader } from '../components/ui/index.jsx';

const iconMap = { baby: Baby, activity: Activity, heart: Heart, shield: Shield, calendar: Calendar, users: Users, scan: Star, stethoscope: Star };

export default function ServicesPage() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getServices().then(r => setServices(r.data.services)).catch(() => {}).finally(() => setLoading(false));
  }, []);

  return (
    <>
      <PageHero tag="Our Specializations" title="Comprehensive Women's Healthcare"
        subtitle="From puberty to menopause and everything in between — expert care for every stage of a woman's life." />

      <section className="py-20 bg-warm-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {loading ? <LoadingSpinner text="Loading services..." /> : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
              {services.map((s, i) => {
                const Icon = iconMap[s.icon] || Star;
                return (
                  <motion.div key={s._id} initial={{ opacity: 0, y: 25 }} whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }} transition={{ delay: i * 0.07 }}
                    className="bg-white rounded-2xl shadow-soft hover:shadow-card transition-all duration-300 p-7 group">
                    <div className="flex items-start gap-5">
                      <div className="w-14 h-14 bg-rose-50 group-hover:bg-rose-gradient rounded-2xl flex items-center justify-center shrink-0 transition-all duration-300">
                        <Icon size={24} className="text-rose-500 group-hover:text-white transition-colors" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-display text-xl font-semibold text-gray-900 mb-2">{s.title}</h3>
                        <p className="text-gray-500 text-sm leading-relaxed mb-4">{s.description}</p>

                        {s.symptoms?.length > 0 && (
                          <div className="mb-4">
                            <p className="text-xs font-semibold text-gray-400 uppercase mb-2">Common Symptoms</p>
                            <div className="flex flex-wrap gap-1.5">
                              {s.symptoms.map(sym => (
                                <span key={sym} className="bg-rose-50 text-rose-600 text-xs px-2.5 py-1 rounded-full">{sym}</span>
                              ))}
                            </div>
                          </div>
                        )}

                        <div className="flex items-center gap-3 flex-wrap">
                          <Link to={`/services/${s.slug}`} className="text-rose-500 text-sm font-semibold flex items-center gap-1 hover:gap-2 transition-all">
                            View Details <ArrowRight size={14} />
                          </Link>
                          <Link to="/appointment" className="btn-primary text-xs px-4 py-2">
                            Book Consultation
                          </Link>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}

          {/* CTA */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            className="mt-16 bg-rose-gradient rounded-3xl p-10 text-center text-white">
            <h3 className="font-display text-3xl font-semibold mb-3">Not sure which service you need?</h3>
            <p className="text-rose-100 mb-7 max-w-xl mx-auto">Book a general consultation and Dr. Neha will guide you to the right treatment.</p>
            <Link to="/appointment" className="bg-white text-rose-600 font-semibold px-8 py-3.5 rounded-full hover:scale-105 transition-all shadow-lg inline-flex items-center gap-2">
              <Calendar size={16} /> Book General Consultation
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  );
}
