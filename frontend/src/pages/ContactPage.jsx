import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock, MessageCircle, Send, CheckCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import { sendContact } from '../utils/api';
import { PageHero } from '../components/ui/index.jsx';

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.message) return toast.error('Please fill required fields');
    setSubmitting(true);
    try {
      await sendContact(form);
      setSent(true);
      toast.success('Message sent! We\'ll reply within 24 hours.');
    } catch {
      toast.error('Failed to send message. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      <PageHero tag="Get in Touch" title="Contact Us" subtitle="We're here to help. Reach out for appointments, queries, or any concerns about your health." />

      <section className="py-20 bg-warm-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">
            {/* Info */}
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="lg:col-span-2 space-y-5">
              {[
                { icon: MapPin, title: 'Clinic Address', lines: ['123 Health Avenue, Arera Colony', 'Bhopal, Madhya Pradesh 462016'] },
                { icon: Phone, title: 'Phone', lines: ['+91 761-234-5678', '+91 761-876-5432'] },
                { icon: Mail, title: 'Email', lines: ['dr.neha@gynecare.com', 'appointments@gynecare.com'] },
                { icon: Clock, title: 'Clinic Hours', lines: ['Mon–Sat: 9 AM – 1 PM', 'Mon–Sat: 4 PM – 7 PM', 'Sunday: Closed'] },
              ].map(({ icon: Icon, title, lines }) => (
                <div key={title} className="bg-white rounded-2xl shadow-soft p-5 flex gap-4">
                  <div className="w-10 h-10 bg-rose-50 rounded-xl flex items-center justify-center shrink-0">
                    <Icon size={18} className="text-rose-500" />
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800 text-sm mb-1">{title}</p>
                    {lines.map(l => <p key={l} className="text-gray-500 text-sm">{l}</p>)}
                  </div>
                </div>
              ))}

              <a href="https://wa.me/917612345678" target="_blank" rel="noreferrer"
                className="flex items-center gap-3 bg-green-500 text-white rounded-2xl p-5 hover:bg-green-600 transition-colors">
                <MessageCircle size={20} />
                <div>
                  <p className="font-semibold text-sm">WhatsApp Consultation</p>
                  <p className="text-green-100 text-xs">Quick replies for urgent queries</p>
                </div>
              </a>
            </motion.div>

            {/* Form */}
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} className="lg:col-span-3">
              <div className="bg-white rounded-3xl shadow-soft p-8">
                {sent ? (
                  <div className="text-center py-10">
                    <div className="w-16 h-16 bg-rose-gradient rounded-full flex items-center justify-center mx-auto mb-4">
                      <CheckCircle size={28} className="text-white" />
                    </div>
                    <h3 className="font-display text-2xl font-semibold text-gray-900 mb-2">Message Sent!</h3>
                    <p className="text-gray-500 text-sm">We'll get back to you within 24 hours.</p>
                    <button onClick={() => { setSent(false); setForm({ name: '', email: '', phone: '', subject: '', message: '' }); }}
                      className="btn-primary mt-6 mx-auto">Send Another Message</button>
                  </div>
                ) : (
                  <>
                    <h3 className="font-display text-2xl font-semibold text-gray-900 mb-6">Send a Message</h3>
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="label">Name *</label>
                          <input className="input-field" placeholder="Your full name" value={form.name} onChange={e => set('name', e.target.value)} />
                        </div>
                        <div>
                          <label className="label">Phone</label>
                          <input className="input-field" placeholder="+91 98765 43210" value={form.phone} onChange={e => set('phone', e.target.value)} />
                        </div>
                      </div>
                      <div>
                        <label className="label">Email *</label>
                        <input className="input-field" type="email" placeholder="you@email.com" value={form.email} onChange={e => set('email', e.target.value)} />
                      </div>
                      <div>
                        <label className="label">Subject</label>
                        <input className="input-field" placeholder="How can we help?" value={form.subject} onChange={e => set('subject', e.target.value)} />
                      </div>
                      <div>
                        <label className="label">Message *</label>
                        <textarea className="input-field resize-none" rows={5} placeholder="Describe your concern or question..." value={form.message} onChange={e => set('message', e.target.value)} />
                      </div>
                      <button type="submit" disabled={submitting} className="btn-primary w-full justify-center">
                        <Send size={15} /> {submitting ? 'Sending...' : 'Send Message'}
                      </button>
                    </form>
                  </>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
