import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, Users, Clock, CheckCircle, ArrowRight, TrendingUp } from 'lucide-react';
import { format } from 'date-fns';
import { getDashboardStats, getAllAppointments } from '../../utils/api';
import { StatCard, LoadingSpinner, Badge } from '../../components/ui/index.jsx';

const statusColor = { pending: 'amber', confirmed: 'green', cancelled: 'red', completed: 'blue' };

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [recent, setRecent] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([getDashboardStats(), getAllAppointments({ limit: 5, page: 1 })])
      .then(([sRes, aRes]) => {
        setStats(sRes.data.stats);
        setRecent(aRes.data.appointments);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <LoadingSpinner text="Loading dashboard..." />;

  return (
    <div>
      <div className="mb-8">
        <h1 className="font-display text-3xl font-semibold text-gray-900">Dashboard</h1>
        <p className="text-gray-400 text-sm mt-1">Welcome back, Dr. Neha. Here's your practice overview.</p>
      </div>

      {/* Stats Grid */}
      {stats && (
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
          <StatCard label="Total Appointments" value={stats.total} icon={Calendar} color="rose" delay={0} />
          <StatCard label="Today's Appointments" value={stats.today} icon={Clock} color="blue" delay={0.1} />
          <StatCard label="Pending Confirmation" value={stats.pending} icon={Users} color="amber" delay={0.2} />
          <StatCard label="Confirmed" value={stats.confirmed} icon={CheckCircle} color="green" delay={0.3} />
        </div>
      )}

      {/* Quick Actions */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
        {[
          { to: '/admin/appointments', label: 'View All Appointments', icon: Calendar, color: 'bg-rose-50 text-rose-600 border-rose-100' },
          { to: '/admin/blogs', label: 'Manage Blog Posts', icon: TrendingUp, color: 'bg-blue-50 text-blue-600 border-blue-100' },
          { to: '/admin/testimonials', label: 'Approve Reviews', icon: CheckCircle, color: 'bg-green-50 text-green-600 border-green-100' },
        ].map(({ to, label, icon: Icon, color }) => (
          <Link key={to} to={to} className={`flex items-center gap-3 p-4 rounded-xl border bg-white hover:shadow-soft transition-all text-sm font-semibold ${color}`}>
            <Icon size={18} /> {label} <ArrowRight size={14} className="ml-auto" />
          </Link>
        ))}
      </div>

      {/* Recent Appointments */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
        <div className="bg-white rounded-2xl shadow-soft overflow-hidden">
          <div className="flex items-center justify-between p-6 border-b border-gray-50">
            <h2 className="font-display text-lg font-semibold text-gray-800">Recent Appointments</h2>
            <Link to="/admin/appointments" className="text-rose-500 text-sm font-semibold hover:text-rose-700 flex items-center gap-1">
              View All <ArrowRight size={14} />
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  {['Patient', 'Service', 'Date & Time', 'Status'].map(h => (
                    <th key={h} className="px-6 py-3 text-left text-xs font-semibold text-gray-400 uppercase tracking-wide">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {recent.length === 0 ? (
                  <tr><td colSpan={4} className="px-6 py-12 text-center text-gray-400 text-sm">No appointments yet.</td></tr>
                ) : recent.map(a => (
                  <tr key={a._id} className="hover:bg-rose-50/30 transition-colors">
                    <td className="px-6 py-4">
                      <p className="font-semibold text-gray-800 text-sm">{a.patientName}</p>
                      <p className="text-xs text-gray-400">{a.phone}</p>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">{a.service}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      <p>{format(new Date(a.date), 'MMM d, yyyy')}</p>
                      <p className="text-xs text-gray-400">{a.timeSlot}</p>
                    </td>
                    <td className="px-6 py-4">
                      <Badge color={statusColor[a.status] || 'gray'} className="capitalize">{a.status}</Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
