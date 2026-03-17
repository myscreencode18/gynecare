import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Star, CheckCircle, Trash2, MessageSquare } from 'lucide-react';
import { format } from 'date-fns';
import toast from 'react-hot-toast';
import { getAllTestimonialsAdmin, approveTestimonial, deleteTestimonial } from '../../utils/api';
import { LoadingSpinner, Badge, EmptyState } from '../../components/ui/index.jsx';

export default function AdminTestimonials() {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  const load = () => {
    setLoading(true);
    getAllTestimonialsAdmin().then(r => setTestimonials(r.data.testimonials)).catch(() => {}).finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const handleApprove = async (id) => {
    try { await approveTestimonial(id); toast.success('Approved!'); load(); } catch { toast.error('Failed'); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this review?')) return;
    try { await deleteTestimonial(id); toast.success('Deleted'); load(); } catch { toast.error('Failed'); }
  };

  const filtered = filter === 'all' ? testimonials : testimonials.filter(t => filter === 'approved' ? t.isApproved : !t.isApproved);
  const pendingCount = testimonials.filter(t => !t.isApproved).length;

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display text-3xl font-semibold text-gray-900">Testimonials</h1>
          <p className="text-gray-400 text-sm mt-1">{pendingCount} pending approval</p>
        </div>
      </div>

      <div className="flex gap-2 mb-6">
        {[['all', 'All'], ['pending', 'Pending'], ['approved', 'Approved']].map(([val, label]) => (
          <button key={val} onClick={() => setFilter(val)}
            className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all border ${
              filter === val ? 'bg-rose-500 text-white border-rose-500' : 'bg-white text-gray-600 border-gray-100 hover:border-rose-200'
            }`}>
            {label}
          </button>
        ))}
      </div>

      {loading ? <LoadingSpinner /> : filtered.length === 0 ? (
        <EmptyState icon={MessageSquare} title="No reviews found" description="Patient reviews will appear here." />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {filtered.map((t, i) => (
            <motion.div key={t._id} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
              className={`bg-white rounded-2xl shadow-soft p-6 border-l-4 ${t.isApproved ? 'border-green-300' : 'border-amber-300'}`}>
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 bg-rose-gradient rounded-full flex items-center justify-center text-white text-sm font-bold">
                    {t.patientName[0]}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-800 text-sm">{t.patientName}</p>
                    <p className="text-xs text-gray-400">{t.treatment}{t.age ? ` · ${t.age} yrs` : ''}</p>
                  </div>
                </div>
                <Badge color={t.isApproved ? 'green' : 'amber'}>{t.isApproved ? 'Approved' : 'Pending'}</Badge>
              </div>

              <div className="flex gap-0.5 mb-3">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={13} className={i < t.rating ? 'text-amber-400 fill-amber-400' : 'text-gray-200'} />
                ))}
              </div>

              <p className="text-sm text-gray-600 italic leading-relaxed mb-4">"{t.review}"</p>
              <p className="text-xs text-gray-400 mb-4">{format(new Date(t.createdAt), 'MMM d, yyyy')}</p>

              <div className="flex gap-2">
                {!t.isApproved && (
                  <button onClick={() => handleApprove(t._id)}
                    className="flex items-center gap-1.5 text-xs font-semibold text-green-600 bg-green-50 hover:bg-green-100 px-3 py-2 rounded-lg transition-colors">
                    <CheckCircle size={13} /> Approve
                  </button>
                )}
                <button onClick={() => handleDelete(t._id)}
                  className="flex items-center gap-1.5 text-xs font-semibold text-red-400 bg-red-50 hover:bg-red-100 px-3 py-2 rounded-lg transition-colors">
                  <Trash2 size={13} /> Delete
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
