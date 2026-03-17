import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Clock, User, Phone, Mail, CheckCircle, ArrowRight, ArrowLeft, AlertCircle } from 'lucide-react';
import { format, addDays, isToday, isBefore, startOfToday } from 'date-fns';
import toast from 'react-hot-toast';
import { getAvailableSlots, createAppointment, getServices } from '../utils/api';
import { PageHero, LoadingSpinner } from '../components/ui/index.jsx';

const STEPS = ['Service', 'Date & Time', 'Your Details', 'Confirm'];

export default function AppointmentPage() {
  const [step, setStep] = useState(0);
  const [services, setServices] = useState([]);
  const [slots, setSlots] = useState([]);
  const [loadingSlots, setLoadingSlots] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const [form, setForm] = useState({
    service: '', date: '', timeSlot: '',
    patientName: '', email: '', phone: '', age: '', message: '', isFirstVisit: true
  });

  const today = startOfToday();
  const dates = Array.from({ length: 14 }, (_, i) => addDays(today, i + 1))
    .filter(d => d.getDay() !== 0); // exclude Sundays

  useEffect(() => { getServices().then(r => setServices(r.data.services)).catch(() => {}); }, []);

  useEffect(() => {
    if (form.date) {
      setLoadingSlots(true);
      setForm(f => ({ ...f, timeSlot: '' }));
      getAvailableSlots(form.date)
        .then(r => setSlots(r.data.slots))
        .catch(() => setSlots([]))
        .finally(() => setLoadingSlots(false));
    }
  }, [form.date]);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const canNext = () => {
    if (step === 0) return !!form.service;
    if (step === 1) return !!form.date && !!form.timeSlot;
    if (step === 2) return form.patientName && form.email && form.phone;
    return true;
  };

  const handleSubmit = async () => {
    setSubmitting(true);
    try {
      await createAppointment(form);
      setSuccess(true);
      toast.success('Appointment booked successfully!');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Booking failed. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  if (success) {
    return (
      <div className="min-h-screen bg-hero-gradient pt-24 flex items-center justify-center px-4">
        <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
          className="bg-white rounded-3xl shadow-card p-12 text-center max-w-lg w-full">
          <div className="w-20 h-20 bg-rose-gradient rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle size={36} className="text-white" />
          </div>
          <h2 className="font-display text-3xl font-semibold text-gray-900 mb-3">Appointment Booked!</h2>
          <p className="text-gray-500 mb-2">Thank you, <strong>{form.patientName}</strong>!</p>
          <p className="text-gray-500 text-sm mb-6">
            Your appointment for <strong>{form.service}</strong> on <strong>{format(new Date(form.date), 'MMMM d, yyyy')}</strong> at <strong>{form.timeSlot}</strong> has been received.
          </p>
          <div className="bg-rose-50 rounded-2xl p-4 mb-8 text-sm text-rose-700">
            <p>📧 A confirmation will be sent to <strong>{form.email}</strong></p>
            <p className="mt-1">📞 We'll call you 2 hours before your appointment.</p>
          </div>
          <button onClick={() => { setSuccess(false); setStep(0); setForm({ service: '', date: '', timeSlot: '', patientName: '', email: '', phone: '', age: '', message: '', isFirstVisit: true }); }}
            className="btn-primary mx-auto">
            Book Another Appointment
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <>
      <PageHero tag="Online Booking" title="Book Your Appointment"
        subtitle="Schedule a consultation with Dr. Neha Sharma in just a few steps." />

      <section className="py-16 bg-warm-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          {/* Step indicator */}
          <div className="flex items-center justify-between mb-10">
            {STEPS.map((label, i) => (
              <React.Fragment key={label}>
                <div className="flex flex-col items-center gap-1.5">
                  <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 ${
                    i < step ? 'bg-rose-500 text-white' : i === step ? 'bg-rose-gradient text-white shadow-button' : 'bg-gray-100 text-gray-400'
                  }`}>
                    {i < step ? <CheckCircle size={16} /> : i + 1}
                  </div>
                  <span className={`text-xs font-medium hidden sm:block ${i === step ? 'text-rose-600' : 'text-gray-400'}`}>{label}</span>
                </div>
                {i < STEPS.length - 1 && (
                  <div className={`flex-1 h-0.5 mx-2 transition-colors duration-300 ${i < step ? 'bg-rose-400' : 'bg-gray-100'}`} />
                )}
              </React.Fragment>
            ))}
          </div>

          {/* Step content */}
          <div className="bg-white rounded-3xl shadow-soft p-8">
            <AnimatePresence mode="wait">
              <motion.div key={step} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.25 }}>

                {/* STEP 0 - Service */}
                {step === 0 && (
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-gray-900 mb-2">Select a Service</h3>
                    <p className="text-gray-400 text-sm mb-6">Choose the type of consultation or treatment you need.</p>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {services.map(s => (
                        <button key={s._id} onClick={() => set('service', s.title)}
                          className={`text-left p-4 rounded-xl border-2 transition-all duration-200 ${
                            form.service === s.title ? 'border-rose-400 bg-rose-50 shadow-soft' : 'border-gray-100 hover:border-rose-200 hover:bg-rose-50/50'
                          }`}>
                          <p className="font-semibold text-gray-800 text-sm">{s.title}</p>
                          <p className="text-xs text-gray-400 mt-1">{s.shortDesc}</p>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* STEP 1 - Date & Time */}
                {step === 1 && (
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-gray-900 mb-2">Choose Date & Time</h3>
                    <p className="text-gray-400 text-sm mb-6">Clinic hours: Mon–Sat, 9 AM–1 PM & 4 PM–7 PM. Sundays closed.</p>

                    <p className="label">Select Date</p>
                    <div className="flex gap-2 overflow-x-auto pb-3 mb-6 scrollbar-hide">
                      {dates.map(d => {
                        const val = format(d, 'yyyy-MM-dd');
                        return (
                          <button key={val} onClick={() => set('date', val)}
                            className={`flex flex-col items-center px-4 py-3 rounded-xl border-2 min-w-[68px] transition-all ${
                              form.date === val ? 'border-rose-400 bg-rose-50 shadow-soft' : 'border-gray-100 hover:border-rose-200'
                            }`}>
                            <span className="text-xs text-gray-400">{format(d, 'EEE')}</span>
                            <span className="font-bold text-gray-800">{format(d, 'd')}</span>
                            <span className="text-xs text-gray-400">{format(d, 'MMM')}</span>
                          </button>
                        );
                      })}
                    </div>

                    {form.date && (
                      <>
                        <p className="label">Available Slots</p>
                        {loadingSlots ? <LoadingSpinner size="sm" /> : (
                          slots.length === 0 ? (
                            <div className="flex items-center gap-2 text-amber-600 bg-amber-50 rounded-xl p-4 text-sm">
                              <AlertCircle size={16} /> No slots available on this date. Please choose another.
                            </div>
                          ) : (
                            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                              {slots.map(slot => (
                                <button key={slot} onClick={() => set('timeSlot', slot)}
                                  className={`py-2.5 rounded-xl text-sm font-medium border-2 transition-all ${
                                    form.timeSlot === slot ? 'border-rose-400 bg-rose-50 text-rose-700 shadow-soft' : 'border-gray-100 text-gray-600 hover:border-rose-200'
                                  }`}>
                                  <Clock size={12} className="inline mr-1" />{slot}
                                </button>
                              ))}
                            </div>
                          )
                        )}
                      </>
                    )}
                  </div>
                )}

                {/* STEP 2 - Details */}
                {step === 2 && (
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-gray-900 mb-6">Your Details</h3>
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="label">Full Name *</label>
                          <input className="input-field" placeholder="Priya Sharma" value={form.patientName} onChange={e => set('patientName', e.target.value)} />
                        </div>
                        <div>
                          <label className="label">Age</label>
                          <input className="input-field" type="number" placeholder="28" value={form.age} onChange={e => set('age', e.target.value)} />
                        </div>
                      </div>
                      <div>
                        <label className="label">Email Address *</label>
                        <input className="input-field" type="email" placeholder="priya@email.com" value={form.email} onChange={e => set('email', e.target.value)} />
                      </div>
                      <div>
                        <label className="label">Phone Number *</label>
                        <input className="input-field" type="tel" placeholder="+91 98765 43210" value={form.phone} onChange={e => set('phone', e.target.value)} />
                      </div>
                      <div>
                        <label className="label">Message / Symptoms (Optional)</label>
                        <textarea className="input-field resize-none" rows={3} placeholder="Briefly describe your concerns..." value={form.message} onChange={e => set('message', e.target.value)} />
                      </div>
                      <div className="flex items-center gap-3 bg-rose-50 rounded-xl p-4">
                        <input type="checkbox" id="firstVisit" checked={form.isFirstVisit} onChange={e => set('isFirstVisit', e.target.checked)} className="accent-rose-500 w-4 h-4" />
                        <label htmlFor="firstVisit" className="text-sm text-gray-700 font-medium cursor-pointer">This is my first visit to the clinic</label>
                      </div>
                    </div>
                  </div>
                )}

                {/* STEP 3 - Confirm */}
                {step === 3 && (
                  <div>
                    <h3 className="font-display text-2xl font-semibold text-gray-900 mb-6">Confirm Appointment</h3>
                    <div className="bg-rose-50 rounded-2xl p-6 mb-6 space-y-3">
                      {[
                        { icon: User, label: 'Patient', val: `${form.patientName} ${form.age ? `(${form.age} yrs)` : ''}` },
                        { icon: Calendar, label: 'Service', val: form.service },
                        { icon: Calendar, label: 'Date', val: format(new Date(form.date), 'EEEE, MMMM d, yyyy') },
                        { icon: Clock, label: 'Time', val: form.timeSlot },
                        { icon: Mail, label: 'Email', val: form.email },
                        { icon: Phone, label: 'Phone', val: form.phone },
                      ].map(({ icon: Icon, label, val }) => (
                        <div key={label} className="flex items-center gap-3">
                          <Icon size={15} className="text-rose-400 shrink-0" />
                          <span className="text-xs text-gray-400 w-16">{label}</span>
                          <span className="text-sm font-semibold text-gray-800">{val}</span>
                        </div>
                      ))}
                    </div>
                    <div className="flex items-start gap-2 text-xs text-gray-400 bg-gray-50 rounded-xl p-4">
                      <AlertCircle size={14} className="shrink-0 mt-0.5" />
                      Please arrive 10 minutes before your scheduled appointment. Bring any previous medical reports if available.
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>

            {/* Navigation */}
            <div className="flex justify-between mt-8 pt-6 border-t border-gray-50">
              <button onClick={() => setStep(s => s - 1)} disabled={step === 0}
                className={`flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  step === 0 ? 'invisible' : 'text-gray-600 hover:bg-gray-50'
                }`}>
                <ArrowLeft size={16} /> Back
              </button>

              {step < 3 ? (
                <button onClick={() => setStep(s => s + 1)} disabled={!canNext()}
                  className={`btn-primary ${!canNext() ? 'opacity-50 cursor-not-allowed' : ''}`}>
                  Continue <ArrowRight size={16} />
                </button>
              ) : (
                <button onClick={handleSubmit} disabled={submitting} className="btn-primary">
                  {submitting ? 'Booking...' : 'Confirm Booking'} <CheckCircle size={16} />
                </button>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
