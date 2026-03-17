import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Stethoscope, Plus, Trash2, Edit3, ToggleLeft, ToggleRight } from 'lucide-react';
import toast from 'react-hot-toast';
import { getServices, createService, updateService, deleteService } from '../../utils/api';
import { LoadingSpinner, Badge, EmptyState } from '../../components/ui/index.jsx';

const EMPTY = { title: '', shortDesc: '', description: '', icon: 'stethoscope', symptoms: '', treatments: '', order: 0, isActive: true };
const ICONS = ['stethoscope', 'heart', 'baby', 'activity', 'shield', 'calendar', 'users', 'scan'];

export default function AdminServices() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);

  const load = () => {
    setLoading(true);
    getServices().then(r => setServices(r.data.services)).catch(() => {}).finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const openCreate = () => { setForm(EMPTY); setEditing(null); setShowForm(true); };
  const openEdit = (s) => {
    setForm({ ...s, symptoms: s.symptoms?.join(', ') || '', treatments: s.treatments?.join(', ') || '' });
    setEditing(s._id); setShowForm(true);
  };

  const handleSave = async (e) => {
    e.preventDefault(); setSaving(true);
    try {
      const payload = {
        ...form,
        symptoms: form.symptoms.split(',').map(t => t.trim()).filter(Boolean),
        treatments: form.treatments.split(',').map(t => t.trim()).filter(Boolean),
      };
      if (editing) await updateService(editing, payload); else await createService(payload);
      toast.success(editing ? 'Service updated!' : 'Service created!');
      setShowForm(false); load();
    } catch (err) { toast.error(err.response?.data?.message || 'Save failed'); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this service?')) return;
    try { await deleteService(id); toast.success('Deleted'); load(); } catch { toast.error('Failed'); }
  };

  const toggleActive = async (s) => {
    try { await updateService(s._id, { isActive: !s.isActive }); load(); } catch { toast.error('Failed'); }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display text-3xl font-semibold text-gray-900">Services</h1>
          <p className="text-gray-400 text-sm mt-1">{services.length} services configured</p>
        </div>
        <button onClick={openCreate} className="btn-primary text-sm"><Plus size={15} /> Add Service</button>
      </div>

      {showForm && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="bg-white rounded-2xl shadow-soft p-7 mb-6">
          <h3 className="font-display text-xl font-semibold text-gray-800 mb-5">{editing ? 'Edit Service' : 'New Service'}</h3>
          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="label">Title *</label>
                <input className="input-field" placeholder="Service name" value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} required />
              </div>
              <div>
                <label className="label">Icon</label>
                <select className="input-field" value={form.icon} onChange={e => setForm(f => ({ ...f, icon: e.target.value }))}>
                  {ICONS.map(i => <option key={i} value={i}>{i}</option>)}
                </select>
              </div>
              <div>
                <label className="label">Display Order</label>
                <input className="input-field" type="number" value={form.order} onChange={e => setForm(f => ({ ...f, order: +e.target.value }))} />
              </div>
              <div className="sm:col-span-2">
                <label className="label">Short Description</label>
                <input className="input-field" placeholder="Brief tagline..." value={form.shortDesc} onChange={e => setForm(f => ({ ...f, shortDesc: e.target.value }))} />
              </div>
              <div className="sm:col-span-2">
                <label className="label">Full Description *</label>
                <textarea className="input-field resize-none" rows={3} value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} required />
              </div>
              <div>
                <label className="label">Symptoms (comma separated)</label>
                <input className="input-field" placeholder="Pain, Irregular periods, ..." value={form.symptoms} onChange={e => setForm(f => ({ ...f, symptoms: e.target.value }))} />
              </div>
              <div>
                <label className="label">Treatments (comma separated)</label>
                <input className="input-field" placeholder="Hormonal therapy, Surgery, ..." value={form.treatments} onChange={e => setForm(f => ({ ...f, treatments: e.target.value }))} />
              </div>
              <div className="flex items-center gap-3 mt-2">
                <input type="checkbox" id="active" checked={form.isActive} onChange={e => setForm(f => ({ ...f, isActive: e.target.checked }))} className="accent-rose-500 w-4 h-4" />
                <label htmlFor="active" className="text-sm font-medium text-gray-700">Active (visible on website)</label>
              </div>
            </div>
            <div className="flex gap-3 pt-2">
              <button type="submit" disabled={saving} className="btn-primary">{saving ? 'Saving...' : editing ? 'Update' : 'Create'}</button>
              <button type="button" onClick={() => setShowForm(false)} className="btn-secondary">Cancel</button>
            </div>
          </form>
        </motion.div>
      )}

      {loading ? <LoadingSpinner /> : services.length === 0 ? (
        <EmptyState icon={Stethoscope} title="No services yet" description="Add your first service." action={<button onClick={openCreate} className="btn-primary mx-auto"><Plus size={15} />Add Service</button>} />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {services.map((s, i) => (
            <motion.div key={s._id} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
              className="bg-white rounded-2xl shadow-soft p-6">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="font-display font-semibold text-gray-800">{s.title}</h3>
                  <p className="text-xs text-gray-400 mt-0.5">Order: {s.order} · Icon: {s.icon}</p>
                </div>
                <Badge color={s.isActive ? 'green' : 'gray'}>{s.isActive ? 'Active' : 'Hidden'}</Badge>
              </div>
              <p className="text-sm text-gray-500 mb-4 line-clamp-2">{s.shortDesc}</p>
              <div className="flex items-center gap-2">
                <button onClick={() => toggleActive(s)} title="Toggle visibility"
                  className="p-1.5 rounded-lg hover:bg-rose-50 text-gray-400 hover:text-rose-500 transition-colors">
                  {s.isActive ? <ToggleRight size={16} /> : <ToggleLeft size={16} />}
                </button>
                <button onClick={() => openEdit(s)} className="p-1.5 rounded-lg hover:bg-blue-50 text-gray-400 hover:text-blue-500 transition-colors">
                  <Edit3 size={15} />
                </button>
                <button onClick={() => handleDelete(s._id)} className="p-1.5 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-500 transition-colors">
                  <Trash2 size={15} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
