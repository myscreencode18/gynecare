import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, Phone, MessageCircle, Award, Users, Clock, Star, ArrowRight, CheckCircle, Baby, Activity, Heart, Shield } from 'lucide-react';
import { getServices, getTestimonials } from '../utils/api';
import { SectionHeader, LoadingSpinner } from '../components/ui/index.jsx';

const fadeUp = { hidden: { opacity: 0, y: 30 }, show: { opacity: 1, y: 0 } };
const container = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } };

const iconMap = { baby: Baby, activity: Activity, heart: Heart, shield: Shield, calendar: Calendar, users: Users, scan: Star, stethoscope: Star };

function ServiceCard({ service, index }) {
  const Icon = iconMap[service.icon] || Star;
  return (
    <motion.div variants={fadeUp}
      className="group card p-7 hover:-translate-y-1 cursor-pointer"
      whileHover={{ scale: 1.02 }}
    >
      <div className="w-12 h-12 bg-rose-50 group-hover:bg-rose-gradient rounded-2xl flex items-center justify-center mb-5 transition-all duration-300">
        <Icon size={22} className="text-rose-500 group-hover:text-white transition-colors duration-300" />
      </div>
      <h3 className="font-display text-lg font-semibold text-gray-800 mb-2">{service.title}</h3>
      <p className="text-sm text-gray-500 leading-relaxed mb-4">{service.shortDesc}</p>
      <Link to={`/services/${service.slug}`} className="text-rose-500 text-sm font-semibold flex items-center gap-1 hover:gap-2 transition-all">
        Learn more <ArrowRight size={14} />
      </Link>
    </motion.div>
  );
}

function TestimonialCard({ t }) {
  return (
    <motion.div variants={fadeUp} className="card p-7 flex flex-col gap-4">
      <div className="flex gap-1">
        {[...Array(t.rating)].map((_, i) => <Star key={i} size={14} className="text-amber-400 fill-amber-400" />)}
      </div>
      <p className="text-gray-600 text-sm leading-relaxed italic font-accent text-base">"{t.review}"</p>
      <div className="flex items-center gap-3 mt-auto">
        <div className="w-9 h-9 bg-rose-gradient rounded-full flex items-center justify-center text-white text-sm font-bold">
          {t.patientName[0]}
        </div>
        <div>
          <p className="font-semibold text-gray-800 text-sm">{t.patientName}</p>
          <p className="text-xs text-gray-400">{t.treatment}</p>
        </div>
      </div>
    </motion.div>
  );
}

export default function HomePage() {
  const [services, setServices] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getServices(), getTestimonials()])
      .then(([sRes, tRes]) => {
        setServices(sRes.data.services.slice(0, 6));
        setTestimonials(tRes.data.testimonials.slice(0, 3));
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="overflow-hidden">
      {/* ── HERO ── */}
      <section className="min-h-screen bg-hero-gradient pt-24 flex items-center relative overflow-hidden">
        <div className="absolute top-20 right-10 w-96 h-96 bg-rose-200/30 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-10 left-10 w-72 h-72 bg-blush-200/20 rounded-full blur-3xl animate-float" style={{ animationDelay: '3s' }} />
        <div className="absolute top-1/2 left-1/2 w-[600px] h-[600px] bg-rose-100/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            {/* Text */}
            <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7 }}>
              <div className="inline-flex items-center gap-2 bg-rose-50 border border-rose-100 rounded-full px-4 py-2 mb-6">
                <div className="w-2 h-2 bg-rose-500 rounded-full animate-pulse-soft" />
                <span className="text-rose-600 text-xs font-semibold tracking-wide uppercase">FOGSI Certified · 12+ Years Experience</span>
              </div>

              <h1 className="font-display text-5xl md:text-6xl lg:text-7xl font-semibold text-gray-900 leading-tight mb-6">
                Trusted Care for
                <span className="block gradient-text italic">Women's Health</span>
              </h1>

              <p className="text-gray-500 text-lg leading-relaxed mb-8 max-w-lg">
                Dr. Neha Sharma — Consultant Gynecologist & Obstetrician. Specializing in pregnancy care, PCOS treatment, and women's wellness with a compassionate, patient-first approach.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 mb-10">
                <Link to="/appointment" className="btn-primary">
                  <Calendar size={16} /> Book Appointment
                </Link>
                <a href="tel:+917612345678" className="btn-secondary">
                  <Phone size={16} /> Call Clinic
                </a>
                <a href="https://wa.me/917612345678" className="btn-outline" target="_blank" rel="noreferrer">
                  <MessageCircle size={16} /> WhatsApp
                </a>
              </div>

              <div className="flex gap-8">
                {[{ n: '5000+', l: 'Happy Patients' }, { n: '12+', l: 'Years Exp.' }, { n: '4.9★', l: 'Rating' }].map(({ n, l }) => (
                  <div key={l}>
                    <p className="font-display text-2xl font-bold text-gray-900">{n}</p>
                    <p className="text-xs text-gray-400 font-body">{l}</p>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Doctor Card */}
            <motion.div initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.2 }}
              className="flex justify-center lg:justify-end">
              <div className="relative">
                {/* Main card */}
                <div className="w-80 h-96 bg-rose-gradient rounded-3xl shadow-button relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-white/10 to-transparent" />
                  <div className="absolute bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-black/40 to-transparent">
                    <p className="font-display text-white text-xl font-semibold">Dr. Neha Sharma</p>
                    <p className="text-rose-200 text-sm">MBBS, MD (Obstetrics & Gynecology)</p>
                    <p className="text-rose-200 text-xs mt-1">Apollo Hospital, Bhopal</p>
                  </div>
                  <div className="w-full h-full flex items-center justify-center opacity-20">
                    <Heart size={140} className="text-white fill-white" />
                  </div>
                </div>

                {/* Floating badges */}
                <motion.div animate={{ y: [0, -8, 0] }} transition={{ duration: 3, repeat: Infinity }}
                  className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-card px-4 py-3">
                  <div className="flex items-center gap-2">
                    <Award size={16} className="text-amber-500" />
                    <span className="text-xs font-bold text-gray-700">FOGSI Member</span>
                  </div>
                </motion.div>

                <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 4, repeat: Infinity, delay: 1.5 }}
                  className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-card px-4 py-3">
                  <div className="flex items-center gap-2">
                    <Users size={16} className="text-rose-500" />
                    <span className="text-xs font-bold text-gray-700">5000+ Patients</span>
                  </div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── TRUST BAR ── */}
      <section className="py-6 bg-white border-y border-rose-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-8 md:gap-16">
            {[
              { icon: Award, text: 'Apollo Hospital Affiliate' },
              { icon: Shield, text: 'FOGSI Certified' },
              { icon: Users, text: '5000+ Patients Treated' },
              { icon: Clock, text: '12+ Years Experience' },
              { icon: Star, text: '4.9/5 Patient Rating' },
            ].map(({ icon: Icon, text }) => (
              <div key={text} className="flex items-center gap-2.5 text-sm text-gray-500 font-medium">
                <Icon size={16} className="text-rose-400" />
                {text}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section className="py-24 bg-warm-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader subtitle="What We Offer" title="Specialized Gynecological Services"
            description="Comprehensive women's healthcare from puberty to menopause, delivered with expertise and compassion." />

          {loading ? <LoadingSpinner text="Loading services..." /> : (
            <motion.div variants={container} initial="hidden" whileInView="show" viewport={{ once: true }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {services.map((s, i) => <ServiceCard key={s._id} service={s} index={i} />)}
            </motion.div>
          )}

          <div className="text-center mt-10">
            <Link to="/services" className="btn-secondary">View All Services <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>

      {/* ── WHY CHOOSE US ── */}
      <section className="py-24 bg-gray-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(244,63,110,0.15),transparent_60%)]" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <SectionHeader subtitle="Why Patients Trust Us" title="Patient-First Care Philosophy"
            description="Every consultation, every treatment, every follow-up — designed around your comfort and well-being."
            light />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { icon: Heart, title: 'Compassionate Care', desc: 'We listen first, treat second. Your emotional well-being is as important as your physical health.' },
              { icon: Award, title: 'Board Certified Expert', desc: 'MBBS, MD with 12+ years of specialized experience in obstetrics and gynecology.' },
              { icon: Clock, title: 'Prompt Appointments', desc: 'Flexible scheduling with minimal wait times. Your time is valuable to us.' },
              { icon: Shield, title: 'Private & Confidential', desc: 'All consultations and medical records are handled with strict confidentiality.' },
              { icon: Users, title: 'Holistic Approach', desc: 'Treatment plans tailored to your unique medical history, lifestyle, and goals.' },
              { icon: MessageCircle, title: 'WhatsApp Follow-up', desc: 'Quick access to advice between visits. We\'re always reachable for urgent queries.' },
            ].map(({ icon: Icon, title, desc }, i) => (
              <motion.div key={title} variants={fadeUp} initial="hidden" whileInView="show"
                viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                className="bg-gray-800/50 backdrop-blur-sm rounded-2xl p-6 border border-gray-700/50 hover:border-rose-500/30 transition-all duration-300 group">
                <div className="w-10 h-10 bg-rose-500/10 rounded-xl flex items-center justify-center mb-4 group-hover:bg-rose-500/20 transition-colors">
                  <Icon size={20} className="text-rose-400" />
                </div>
                <h3 className="font-display text-white font-semibold mb-2">{title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── DOCTOR PROFILE TEASER ── */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <div className="w-full h-80 bg-rose-gradient rounded-3xl relative overflow-hidden shadow-button">
                <div className="absolute inset-0 flex items-center justify-center opacity-10">
                  <Heart size={200} className="text-white fill-white" />
                </div>
                <div className="absolute inset-0 flex flex-col justify-end p-8">
                  <div className="bg-white/10 backdrop-blur-md rounded-2xl p-5 border border-white/20">
                    <p className="font-display text-white text-2xl font-semibold">Dr. Neha Sharma</p>
                    <p className="text-rose-100 mt-1">Consultant Gynecologist & Obstetrician</p>
                    <div className="flex gap-4 mt-3">
                      {['MBBS', 'MD (OBG)', 'FOGSI'].map(tag => (
                        <span key={tag} className="bg-white/20 text-white text-xs px-3 py-1 rounded-full">{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <p className="section-subtitle">Meet Your Doctor</p>
              <h2 className="section-title mb-5">12 Years of Dedicated Women's Healthcare</h2>
              <p className="text-gray-500 leading-relaxed mb-6">
                Dr. Neha Sharma is a highly experienced gynecologist and obstetrician based in Bhopal. Her passion for women's health began during her residency at AIIMS and has grown into a distinguished career helping thousands of patients navigate everything from routine wellness to complex pregnancies.
              </p>
              <ul className="space-y-3 mb-8">
                {[
                  'MBBS from AIIMS Delhi, MD from Maulana Azad Medical College',
                  'Affiliated with Apollo Hospitals, Bhopal',
                  'Member of FOGSI (Federation of Obstetric and Gynaecological Societies of India)',
                  'Specializes in high-risk pregnancy, PCOS, and infertility',
                  '5000+ successful deliveries and counting'
                ].map(item => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-gray-600">
                    <CheckCircle size={16} className="text-rose-500 mt-0.5 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
              <Link to="/about" className="btn-primary">Know More About Dr. Neha <ArrowRight size={16} /></Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-24 bg-hero-gradient">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader subtitle="Patient Stories" title="What Our Patients Say"
            description="Real experiences from real patients. Their trust inspires us every day." />

          {loading ? <LoadingSpinner /> : (
            <motion.div variants={container} initial="hidden" whileInView="show" viewport={{ once: true }}
              className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {testimonials.map(t => <TestimonialCard key={t._id} t={t} />)}
            </motion.div>
          )}
        </div>
      </section>

      {/* ── APPOINTMENT CTA ── */}
      <section className="py-24 bg-rose-gradient relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(255,255,255,0.1),transparent_50%)]" />
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <p className="font-accent text-rose-200 italic text-lg mb-3">Ready to take the first step?</p>
            <h2 className="font-display text-4xl md:text-5xl text-white font-semibold mb-6">
              Schedule Your Consultation Today
            </h2>
            <p className="text-rose-100 text-lg mb-10 max-w-2xl mx-auto">
              Your health deserves expert attention. Book an appointment with Dr. Neha Sharma and experience compassionate, world-class gynecological care.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/appointment" className="bg-white text-rose-600 font-semibold px-8 py-4 rounded-full hover:shadow-lg hover:scale-105 transition-all duration-300 flex items-center gap-2 justify-center">
                <Calendar size={18} /> Book Appointment
              </Link>
              <a href="https://wa.me/917612345678" target="_blank" rel="noreferrer"
                className="bg-white/10 backdrop-blur-sm text-white border border-white/30 font-semibold px-8 py-4 rounded-full hover:bg-white/20 transition-all duration-300 flex items-center gap-2 justify-center">
                <MessageCircle size={18} /> WhatsApp Consultation
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
