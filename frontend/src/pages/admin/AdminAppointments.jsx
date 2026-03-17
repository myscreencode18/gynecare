import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, Search, Filter, CheckCircle, X, Clock } from 'lucide-react';
import { format } from 'date-fns';
import toast from 'react-hot-toast';
import { getAllAppointments, updateAppointmentStatus } from '../../utils/api';
import { LoadingSpinner, Badge, EmptyState } from '../../components/ui/index.jsx';

const statusColor = { pending: 'amber', confirmed: 'green', cancelled: 'red', completed: 'blue' };
const statusOptions = ['pending', 'confirmed', 'completed', 'cancelled'];

export default function AdminAppointments() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('');
  const [dateFilter, setDateFilter] = useState('');
  const [total, setTotal] = useState(0);

  const load = () => {
    setLoading(true);
    const params = { page: 1, limit: 50 };
    if (filter) params.status = filter;
    if (dateFilter) params.date = dateFilter;
    getAllAppointments(params)
      .then(r => { setAppointments(r.data.appointments); setTotal(r.data.total); })
      .catch(() => toast.error('Failed to load appointments'))
      .finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, [filter, dateFilter]);

  const changeStatus = async (id, status) => {
    try {
      await updateAppointmentStatus(id, status);
      toast.success(`Status updated to ${status}`);
      load();
    } catch { toast.error('Update failed'); }
  };

  return (
    <div>
      <div className="mb-6">
        <h1 className="font-display text-3xl font-semibold text-gray-900">Appointments</h1>
        <p className="text-gray-400 text-sm mt-1">{total} total appointments</p>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap gap-3 mb-6">
        <div className="flex gap-2">
          {['', ...statusOptions].map(s => (
            <button key={s} onClick={() => setFilter(s)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all border capitalize ${
                filter === s ? 'bg-rose-500 text-white border-rose-500' : 'bg-white text-gray-600 border-gray-100 hover:border-rose-200'
              }`}>
              {s || 'All'}
            </button>
          ))}
        </div>
        <div className="flex items-center gap-2 bg-white border border-gray-100 rounded-xl px-3">
          <Calendar size={14} className="text-gray-300" />
          <input type="date" className="text-xs text-gray-600 outline-none py-2 bg-transparent"
            value={dateFilter} onChange={e => setDateFilter(e.target.value)} />
          {dateFilter && <button onClick={() => setDateFilter('')} className="text-gray-300 hover:text-rose-400"><X size={13} /></button>}
        </div>
      </div>

      {loading ? <LoadingSpinner text="Loading appointments..." /> : appointments.length === 0 ? (
        <EmptyState icon={Calendar} title="No appointments found" description="Try changing the filters or date." />
      ) : (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-white rounded-2xl shadow-soft overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  {['Patient', 'Service', 'Date & Time', 'Contact', 'Status', 'Actions'].map(h => (
                    <th key={h} className="px-5 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {appointments.map(a => (
                  <tr key={a._id} className="hover:bg-rose-50/20 transition-colors">
                    <td className="px-5 py-4">
                      <p className="font-semibold text-gray-800 text-sm">{a.patientName}</p>
                      {a.age && <p className="text-xs text-gray-400">{a.age} yrs · {a.isFirstVisit ? 'First Visit' : 'Returning'}</p>}
                    </td>
                    <td className="px-5 py-4 text-sm text-gray-600 max-w-[160px] truncate">{a.service}</td>
                    <td className="px-5 py-4">
                      <p className="text-sm text-gray-800 font-medium">{format(new Date(a.date), 'MMM d, yyyy')}</p>
                      <p className="text-xs text-gray-400 flex items-center gap-1"><Clock size={10} />{a.timeSlot}</p>
                    </td>
                    <td className="px-5 py-4">
                      <p className="text-xs text-gray-600">{a.email}</p>
                      <p className="text-xs text-gray-400">{a.phone}</p>
                    </td>
                    <td className="px-5 py-4">
                      <Badge color={statusColor[a.status] || 'gray'}>
                        <span className="capitalize">{a.status}</span>
                      </Badge>
                    </td>
                    <td className="px-5 py-4">
                      <select value={a.status} onChange={e => changeStatus(a._id, e.target.value)}
                        className="text-xs border border-gray-100 rounded-lg px-2 py-1.5 text-gray-600 outline-none focus:border-rose-300 bg-white cursor-pointer">
                        {statusOptions.map(s => <option key={s} value={s} className="capitalize">{s}</option>)}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      )}
    </div>
  );
}
