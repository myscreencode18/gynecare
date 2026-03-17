import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { BookOpen, Plus, Trash2, Edit3, Eye, EyeOff } from 'lucide-react';
import { format } from 'date-fns';
import toast from 'react-hot-toast';
import { getAllBlogsAdmin, createBlog, updateBlog, deleteBlog } from '../../utils/api';
import { LoadingSpinner, Badge, EmptyState } from '../../components/ui/index.jsx';

const EMPTY = { title: '', excerpt: '', content: '', category: 'general', tags: '', readTime: 5, isPublished: false };
const CATEGORIES = ['general', 'pregnancy', 'pcos', 'fertility', 'wellness'];

export default function AdminBlogs() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(EMPTY);
  const [saving, setSaving] = useState(false);

  const load = () => {
    setLoading(true);
    getAllBlogsAdmin().then(r => setBlogs(r.data.blogs)).catch(() => {}).finally(() => setLoading(false));
  };

  useEffect(() => { load(); }, []);

  const openCreate = () => { setForm(EMPTY); setEditing(null); setShowForm(true); };
  const openEdit = (b) => { setForm({ ...b, tags: b.tags?.join(', ') || '' }); setEditing(b._id); setShowForm(true); };

  const handleSave = async (e) => {
    e.preventDefault();
    setSaving(true);
    try {
      const payload = { ...form, tags: form.tags.split(',').map(t => t.trim()).filter(Boolean) };
      if (editing) await updateBlog(editing, payload); else await createBlog(payload);
      toast.success(editing ? 'Blog updated!' : 'Blog created!');
      setShowForm(false); load();
    } catch (err) { toast.error(err.response?.data?.message || 'Save failed'); }
    finally { setSaving(false); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this blog post?')) return;
    try { await deleteBlog(id); toast.success('Deleted'); load(); } catch { toast.error('Delete failed'); }
  };

  const togglePublish = async (b) => {
    try { await updateBlog(b._id, { isPublished: !b.isPublished }); toast.success(b.isPublished ? 'Unpublished' : 'Published'); load(); }
    catch { toast.error('Failed'); }
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-display text-3xl font-semibold text-gray-900">Blog Posts</h1>
          <p className="text-gray-400 text-sm mt-1">{blogs.length} total posts</p>
        </div>
        <button onClick={openCreate} className="btn-primary text-sm">
          <Plus size={15} /> New Post
        </button>
      </div>

      {showForm && (
        <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
          className="bg-white rounded-2xl shadow-soft p-7 mb-6">
          <h3 className="font-display text-xl font-semibold text-gray-800 mb-5">{editing ? 'Edit Post' : 'New Blog Post'}</h3>
          <form onSubmit={handleSave} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2">
                <label className="label">Title *</label>
                <input className="input-field" placeholder="Post title..." value={form.title} onChange={e => setForm(f => ({ ...f, title: e.target.value }))} required />
              </div>
              <div>
                <label className="label">Category</label>
                <select className="input-field capitalize" value={form.category} onChange={e => setForm(f => ({ ...f, category: e.target.value }))}>
                  {CATEGORIES.map(c => <option key={c} value={c} className="capitalize">{c}</option>)}
                </select>
              </div>
              <div>
                <label className="label">Read Time (minutes)</label>
                <input className="input-field" type="number" min="1" value={form.readTime} onChange={e => setForm(f => ({ ...f, readTime: +e.target.value }))} />
              </div>
              <div className="sm:col-span-2">
                <label className="label">Excerpt *</label>
                <textarea className="input-field resize-none" rows={2} placeholder="Short summary..." value={form.excerpt} onChange={e => setForm(f => ({ ...f, excerpt: e.target.value }))} required />
              </div>
              <div className="sm:col-span-2">
                <label className="label">Content (HTML allowed)</label>
                <textarea className="input-field resize-none font-mono text-xs" rows={8} placeholder="<h2>Heading</h2><p>Content...</p>" value={form.content} onChange={e => setForm(f => ({ ...f, content: e.target.value }))} />
              </div>
              <div>
                <label className="label">Tags (comma separated)</label>
                <input className="input-field" placeholder="pregnancy, health, tips" value={form.tags} onChange={e => setForm(f => ({ ...f, tags: e.target.value }))} />
              </div>
              <div className="flex items-center gap-3 mt-6">
                <input type="checkbox" id="pub" checked={form.isPublished} onChange={e => setForm(f => ({ ...f, isPublished: e.target.checked }))} className="accent-rose-500 w-4 h-4" />
                <label htmlFor="pub" className="text-sm font-medium text-gray-700">Publish immediately</label>
              </div>
            </div>
            <div className="flex gap-3 pt-2">
              <button type="submit" disabled={saving} className="btn-primary">{saving ? 'Saving...' : editing ? 'Update Post' : 'Create Post'}</button>
              <button type="button" onClick={() => setShowForm(false)} className="btn-secondary">Cancel</button>
            </div>
          </form>
        </motion.div>
      )}

      {loading ? <LoadingSpinner /> : blogs.length === 0 ? (
        <EmptyState icon={BookOpen} title="No blog posts yet" description="Create your first health article." action={<button onClick={openCreate} className="btn-primary mx-auto"><Plus size={15} /> Create Post</button>} />
      ) : (
        <div className="bg-white rounded-2xl shadow-soft overflow-hidden">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>{['Title', 'Category', 'Date', 'Status', 'Actions'].map(h => (
                <th key={h} className="px-6 py-3 text-left text-xs font-semibold text-gray-400 uppercase">{h}</th>
              ))}</tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {blogs.map(b => (
                <tr key={b._id} className="hover:bg-rose-50/20 transition-colors">
                  <td className="px-6 py-4">
                    <p className="font-semibold text-gray-800 text-sm max-w-xs truncate">{b.title}</p>
                    <p className="text-xs text-gray-400 mt-0.5">{b.readTime} min read · {b.views || 0} views</p>
                  </td>
                  <td className="px-6 py-4"><Badge color="rose" className="capitalize">{b.category}</Badge></td>
                  <td className="px-6 py-4 text-xs text-gray-500">{format(new Date(b.createdAt), 'MMM d, yyyy')}</td>
                  <td className="px-6 py-4"><Badge color={b.isPublished ? 'green' : 'gray'}>{b.isPublished ? 'Published' : 'Draft'}</Badge></td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <button onClick={() => togglePublish(b)} title={b.isPublished ? 'Unpublish' : 'Publish'}
                        className="p-1.5 rounded-lg hover:bg-rose-50 text-gray-400 hover:text-rose-500 transition-colors">
                        {b.isPublished ? <EyeOff size={15} /> : <Eye size={15} />}
                      </button>
                      <button onClick={() => openEdit(b)} className="p-1.5 rounded-lg hover:bg-blue-50 text-gray-400 hover:text-blue-500 transition-colors">
                        <Edit3 size={15} />
                      </button>
                      <button onClick={() => handleDelete(b._id)} className="p-1.5 rounded-lg hover:bg-red-50 text-gray-400 hover:text-red-500 transition-colors">
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
