import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, ArrowLeft, Calendar, Tag } from 'lucide-react';
import { format } from 'date-fns';
import { getBlogBySlug } from '../utils/api';
import { LoadingSpinner } from '../components/ui/index.jsx';

export default function BlogDetailPage() {
  const { slug } = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    getBlogBySlug(slug).then(r => setBlog(r.data.blog)).catch(() => {}).finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <div className="min-h-screen pt-24 flex items-center justify-center"><LoadingSpinner /></div>;
  if (!blog) return <div className="min-h-screen pt-24 flex items-center justify-center text-gray-500">Article not found.</div>;

  return (
    <div className="min-h-screen bg-warm-white">
      {/* Hero */}
      <div className="bg-hero-gradient pt-28 pb-12">
        <div className="max-w-3xl mx-auto px-4 sm:px-6">
          <Link to="/blog" className="inline-flex items-center gap-1.5 text-sm text-rose-500 font-semibold mb-6 hover:gap-2.5 transition-all">
            <ArrowLeft size={15} /> Back to Blog
          </Link>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <span className="badge bg-rose-100 text-rose-600 mb-4 capitalize">{blog.category}</span>
            <h1 className="font-display text-3xl md:text-4xl font-semibold text-gray-900 leading-tight mb-5">{blog.title}</h1>
            <div className="flex flex-wrap items-center gap-4 text-sm text-gray-400">
              <span className="flex items-center gap-1.5"><Calendar size={14} />
                {blog.publishedAt ? format(new Date(blog.publishedAt), 'MMMM d, yyyy') : 'Recent'}
              </span>
              <span className="flex items-center gap-1.5"><Clock size={14} />{blog.readTime} min read</span>
              {blog.tags?.length > 0 && (
                <span className="flex items-center gap-1.5 flex-wrap">
                  <Tag size={14} />
                  {blog.tags.map(t => <span key={t} className="bg-white border border-rose-100 text-xs text-rose-500 px-2 py-0.5 rounded-full">{t}</span>)}
                </span>
              )}
            </div>
          </motion.div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}
            className="lg:col-span-2 bg-white rounded-2xl shadow-soft p-8">
            <p className="text-gray-500 text-lg italic font-accent mb-6 border-l-4 border-rose-200 pl-4">{blog.excerpt}</p>
            <div
              className="prose prose-sm max-w-none prose-headings:font-display prose-headings:text-gray-900 prose-p:text-gray-600 prose-p:leading-relaxed prose-a:text-rose-500"
              dangerouslySetInnerHTML={{ __html: blog.content }}
            />
          </motion.div>

          {/* Sidebar */}
          <div className="space-y-6">
            <div className="bg-rose-gradient rounded-2xl p-6 text-white sticky top-24">
              <h4 className="font-display text-lg font-semibold mb-2">Have Questions?</h4>
              <p className="text-rose-100 text-sm mb-5">Book a personal consultation with Dr. Neha Sharma.</p>
              <Link to="/appointment" className="w-full bg-white text-rose-600 font-semibold py-3 rounded-xl flex items-center justify-center gap-2 text-sm hover:scale-105 transition-all">
                <Calendar size={14} /> Book Appointment
              </Link>
            </div>

            <div className="bg-white rounded-2xl shadow-soft p-5">
              <h4 className="font-display font-semibold text-gray-800 mb-3 text-sm">About the Author</h4>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-rose-gradient rounded-full flex items-center justify-center text-white font-bold text-sm">NS</div>
                <div>
                  <p className="font-semibold text-gray-800 text-sm">Dr. Neha Sharma</p>
                  <p className="text-xs text-gray-400">MBBS, MD (OBG) · 12+ Yrs Exp.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
