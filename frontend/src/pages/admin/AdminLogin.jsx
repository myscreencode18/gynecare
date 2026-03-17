import React, { useState } from 'react';
import { useNavigate, Navigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, Lock, Mail, Eye, EyeOff } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAuth } from '../../context/AuthContext';
import { seedAll } from '../../utils/api';

export default function AdminLogin() {
  const { login, user, isAdmin } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [seeding, setSeeding] = useState(false);

  if (user && isAdmin) return <Navigate to="/admin" replace />;

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await login(form.email, form.password);
      toast.success('Welcome back, Admin!');
      navigate('/admin');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Invalid credentials');
    } finally { setLoading(false); }
  };

  const handleSeed = async () => {
    setSeeding(true);
    try {
      await seedAll();
      toast.success('Demo data seeded! Login with admin@gynecare.com / Admin@123');
    } catch { toast.error('Seeding failed'); }
    finally { setSeeding(false); }
  };

  return (
    <div className="min-h-screen bg-hero-gradient flex items-center justify-center px-4">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(244,63,110,0.1),transparent_60%)]" />

      <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md relative z-10">
        <div className="text-center mb-8">
          <div className="w-14 h-14 bg-rose-gradient rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-button">
            <Heart className="text-white fill-white" size={24} />
          </div>
          <h1 className="font-display text-3xl font-semibold text-gray-900">GyneCare Admin</h1>
          <p className="text-gray-400 text-sm mt-1">Sign in to manage your practice</p>
        </div>

        <div className="bg-white rounded-3xl shadow-card p-8">
          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="label">Email Address</label>
              <div className="relative">
                <Mail size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" />
                <input className="input-field pl-10" type="email" placeholder="admin@gynecare.com"
                  value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
              </div>
            </div>
            <div>
              <label className="label">Password</label>
              <div className="relative">
                <Lock size={16} className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-300" />
                <input className={`input-field pl-10 pr-10`} type={showPass ? 'text' : 'password'} placeholder="••••••••"
                  value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))} />
                <button type="button" onClick={() => setShowPass(v => !v)} className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-300 hover:text-gray-500">
                  {showPass ? <EyeOff size={15} /> : <Eye size={15} />}
                </button>
              </div>
            </div>
            <button type="submit" disabled={loading} className="btn-primary w-full justify-center py-3.5">
              {loading ? 'Signing in...' : 'Sign In'}
            </button>
          </form>

          <div className="mt-6 pt-5 border-t border-gray-50 text-center">
            <p className="text-xs text-gray-400 mb-3">First time? Seed demo data to get started</p>
            <button onClick={handleSeed} disabled={seeding}
              className="text-xs text-rose-500 hover:text-rose-700 font-semibold underline underline-offset-2">
              {seeding ? 'Seeding data...' : 'Seed Demo Data + Create Admin'}
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
