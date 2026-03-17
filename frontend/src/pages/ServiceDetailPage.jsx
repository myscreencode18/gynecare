import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle, AlertCircle, Calendar } from 'lucide-react';
import { getServiceBySlug } from '../utils/api';
import { PageHero, LoadingSpinner } from '../components/ui/index.jsx';

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const [service, setService] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    getServiceBySlug(slug)
      .then(r => setService(r.data.service))
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <div className="min-h-screen pt-24 flex items-center justify-center"><LoadingSpinner text="Loading service..." /></div>;
  if (error || !service) return (
    <div className="min-h-screen pt-24 flex flex-col items-center justify-center gap-4">
      <AlertCircle size={48} className="text-rose-300" />
      <h2 className="font-display text-2xl text-gray-700">Service not found</h2>
      <Link to="/services" className="btn-primary">Back to Services</Link>
    </div>
  );

  return (
    <>
      <PageHero tag="Our Services" title={service.title} subtitle={service.shortDesc} />

      <section className="py-20 bg-warm-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl shadow-soft p-8">
                <h2 className="font-display text-2xl font-semibold text-gray-900 mb-4">About This Service</h2>
                <p className="text-gray-600 leading-relaxed">{service.description}</p>
              </motion.div>

              {service.symptoms?.length > 0 && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-white rounded-2xl shadow-soft p-8">
                  <h2 className="font-display text-2xl font-semibold text-gray-900 mb-5">Common Symptoms</h2>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {service.symptoms.map(sym => (
                      <div key={sym} className="flex items-center gap-2.5 text-gray-600 text-sm">
                        <div className="w-2 h-2 bg-rose-400 rounded-full shrink-0" />
                        {sym}
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}

              {service.treatments?.length > 0 && (
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-white rounded-2xl shadow-soft p-8">
                  <h2 className="font-display text-2xl font-semibold text-gray-900 mb-5">Treatment Approaches</h2>
                  <div className="space-y-3">
                    {service.treatments.map(t => (
                      <div key={t} className="flex items-start gap-3">
                        <CheckCircle size={16} className="text-rose-500 mt-0.5 shrink-0" />
                        <span className="text-gray-600 text-sm">{t}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 }}
                className="bg-rose-gradient rounded-2xl p-7 text-white sticky top-24">
                <h3 className="font-display text-xl font-semibold mb-2">Book a Consultation</h3>
                <p className="text-rose-100 text-sm mb-6">Get expert advice from Dr. Neha Sharma for {service.title}.</p>
                <Link to={`/appointment?service=${encodeURIComponent(service.title)}`} className="w-full bg-white text-rose-600 font-semibold py-3 rounded-xl flex items-center justify-center gap-2 hover:shadow-lg hover:scale-105 transition-all text-sm">
                  <Calendar size={15} /> Book Appointment
                </Link>
                <div className="mt-5 pt-5 border-t border-rose-400/40 space-y-2 text-rose-100 text-sm">
                  <p>📞 +91 761-234-5678</p>
                  <p>⏰ Mon–Sat: 9AM–1PM, 4–7PM</p>
                  <p>💬 WhatsApp available</p>
                </div>
              </motion.div>

              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.25 }}
                className="bg-white rounded-2xl shadow-soft p-6">
                <h4 className="font-display font-semibold text-gray-800 mb-4">Other Services</h4>
                <div className="space-y-2">
                  {['Pregnancy Care', 'PCOS Treatment', 'Infertility', 'Family Planning'].map(s => (
                    <Link key={s} to="/services" className="flex items-center gap-2 text-sm text-gray-500 hover:text-rose-600 transition-colors py-1.5">
                      <ArrowRight size={13} className="text-rose-300" /> {s}
                    </Link>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
