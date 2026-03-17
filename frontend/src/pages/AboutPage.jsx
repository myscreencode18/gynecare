import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Award, GraduationCap, Heart, Users, CheckCircle, Star, Calendar, ArrowRight } from 'lucide-react';
import { PageHero, SectionHeader } from '../components/ui/index.jsx';

const credentials = [
  { icon: GraduationCap, title: 'Education', items: ['MBBS – AIIMS Delhi (2005–2011)', 'MD Obstetrics & Gynecology – MAMC Delhi (2011–2014)', 'Fellowship in Fetal Medicine – 2015'] },
  { icon: Award, title: 'Certifications & Memberships', items: ['FOGSI (Federation of OBG Societies of India)', 'IMS (Indian Menopause Society)', 'ISUOG Member', 'National Neonatology Forum'] },
  { icon: Users, title: 'Hospital Affiliations', items: ['Apollo Hospitals, Bhopal (Senior Consultant)', 'Bansal Hospital, Bhopal (Visiting)', 'Hamidia Hospital (Honorary)'] },
];

const timeline = [
  { year: '2011', event: 'Completed MBBS from AIIMS Delhi with distinction' },
  { year: '2014', event: 'Completed MD in OBG from Maulana Azad Medical College' },
  { year: '2015', event: 'Fellowship in Fetal Medicine, completed advanced ultrasound training' },
  { year: '2016', event: 'Joined Apollo Hospitals, Bhopal as Senior Consultant Gynecologist' },
  { year: '2019', event: 'Awarded "Best Women\'s Health Specialist" at Madhya Pradesh Medical Excellence Awards' },
  { year: '2022', event: 'Crossed milestone of 4000+ successful deliveries and counting' },
  { year: '2024', event: 'Launched GyneCare digital platform for easier patient access' },
];

const stats = [
  { icon: Users, value: '5000+', label: 'Patients Treated' },
  { icon: Heart, value: '4200+', label: 'Successful Deliveries' },
  { icon: Star, value: '4.9/5', label: 'Patient Rating' },
  { icon: Award, value: '12+', label: 'Years Experience' },
];

export default function AboutPage() {
  return (
    <>
      <PageHero tag="About Dr. Neha Sharma" title="Compassionate Expert in Women's Health"
        subtitle="A distinguished gynecologist and obstetrician, dedicated to transforming women's healthcare in Bhopal and beyond." />

      {/* Stats */}
      <section className="py-12 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {stats.map(({ icon: Icon, value, label }, i) => (
              <motion.div key={label} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }} transition={{ delay: i * 0.1 }}
                className="text-center bg-rose-50 rounded-2xl p-6">
                <div className="w-10 h-10 bg-rose-gradient rounded-xl flex items-center justify-center mx-auto mb-3">
                  <Icon size={18} className="text-white" />
                </div>
                <p className="font-display text-3xl font-bold text-gray-900">{value}</p>
                <p className="text-sm text-gray-500 mt-1">{label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Doctor Story */}
      <section className="py-20 bg-warm-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            {/* Profile Card */}
            <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <div className="bg-rose-gradient rounded-3xl p-1 shadow-button">
                <div className="bg-white rounded-[22px] p-8">
                  <div className="w-28 h-28 bg-rose-gradient rounded-full flex items-center justify-center mx-auto mb-5 shadow-button">
                    <span className="font-display text-4xl text-white font-bold">NS</span>
                  </div>
                  <div className="text-center mb-6">
                    <h2 className="font-display text-2xl font-semibold text-gray-900">Dr. Neha Sharma</h2>
                    <p className="text-rose-500 text-sm font-medium mt-1">MBBS, MD (Obstetrics & Gynecology)</p>
                    <p className="text-gray-400 text-sm">Consultant Gynecologist & Obstetrician</p>
                  </div>
                  <div className="space-y-3">
                    {credentials.map(({ icon: Icon, title, items }) => (
                      <div key={title} className="bg-rose-50/60 rounded-xl p-4">
                        <div className="flex items-center gap-2 mb-2">
                          <Icon size={15} className="text-rose-500" />
                          <p className="font-semibold text-gray-800 text-sm">{title}</p>
                        </div>
                        {items.map(item => (
                          <p key={item} className="text-xs text-gray-500 pl-5 py-0.5">{item}</p>
                        ))}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Story */}
            <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <p className="section-subtitle">Her Story</p>
              <h2 className="section-title mb-6">Driven by a Passion for Women's Wellbeing</h2>
              <div className="space-y-4 text-gray-600 text-sm leading-relaxed mb-8">
                <p>Growing up in a family of teachers, Dr. Neha Sharma developed a deep sense of empathy early in life. When she witnessed her neighbor struggle through a complicated pregnancy without proper care, she knew her calling — to be the compassionate expert that every woman deserves.</p>
                <p>After graduating with distinction from AIIMS Delhi and completing her specialization in Obstetrics & Gynecology, Dr. Sharma returned to her roots in Madhya Pradesh, determined to bring world-class women's healthcare to Bhopal.</p>
                <p>Today, after 12 years of practice and over 5000 patients, her philosophy remains unchanged: <em className="text-rose-500">"Listen first. Treat with evidence. Heal with compassion."</em></p>
              </div>

              <h3 className="font-display text-xl font-semibold text-gray-900 mb-4">Care Philosophy</h3>
              <ul className="space-y-3 mb-8">
                {[
                  'Every patient deserves personalized, not generic, care',
                  'Informed patients make better health decisions',
                  'Prevention is as important as treatment',
                  'Emotional support is part of the healing process',
                  'Continuous learning ensures the best outcomes',
                ].map(p => (
                  <li key={p} className="flex items-start gap-2.5 text-sm text-gray-600">
                    <CheckCircle size={15} className="text-rose-500 mt-0.5 shrink-0" />{p}
                  </li>
                ))}
              </ul>

              <Link to="/appointment" className="btn-primary">
                <Calendar size={16} /> Book a Consultation <ArrowRight size={15} />
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeader subtitle="Journey" title="Career Milestones" />
          <div className="relative">
            <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-rose-100" />
            <div className="space-y-6">
              {timeline.map(({ year, event }, i) => (
                <motion.div key={year} initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }} transition={{ delay: i * 0.08 }}
                  className="flex gap-6 pl-14 relative">
                  <div className="absolute left-0 w-12 h-12 bg-rose-gradient rounded-full flex items-center justify-center shadow-soft shrink-0">
                    <span className="text-white text-xs font-bold">{year.slice(2)}</span>
                  </div>
                  <div className="bg-rose-50 rounded-xl p-4 flex-1">
                    <p className="text-rose-600 text-xs font-bold mb-1">{year}</p>
                    <p className="text-gray-700 text-sm">{event}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
