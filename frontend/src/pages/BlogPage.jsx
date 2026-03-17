import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Clock, ArrowRight, BookOpen } from 'lucide-react';
import { format } from 'date-fns';
import { getBlogs } from '../utils/api';
import { PageHero, LoadingSpinner, EmptyState } from '../components/ui/index.jsx';

const CATEGORIES = [
  { value: 'all', label: 'All Posts' },
  { value: 'pregnancy', label: 'Pregnancy' },
  { value: 'pcos', label: 'PCOS/Hormones' },
  { value: 'fertility', label: 'Fertility' },
  { value: 'wellness', label: 'Wellness' },
  { value: 'general', label: 'General Health' },
];

const catColors = {
  pregnancy: 'bg-pink-50 text-pink-600',
  pcos: 'bg-purple-50 text-purple-600',
  fertility: 'bg-rose-50 text-rose-600',
  wellness: 'bg-green-50 text-green-600',
  general: 'bg-blue-50 text-blue-600',
};

function BlogCard({ blog, featured = false }) {
  return (
    <motion.article initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
      className={`card group overflow-hidden ${featured ? 'md:col-span-2' : ''}`}>
      <div className={`bg-rose-gradient relative overflow-hidden ${featured ? 'h-56' : 'h-40'}`}>
        <div className="absolute inset-0 flex items-center justify-center opacity-10">
          <BookOpen size={80} className="text-white" />
        </div>
        <div className="absolute top-4 left-4">
          <span className={`badge text-xs font-semibold capitalize ${catColors[blog.category] || 'bg-gray-50 text-gray-600'}`}>
            {blog.category}
          </span>
        </div>
      </div>
      <div className="p-6">
        <div className="flex items-center gap-3 text-xs text-gray-400 mb-3">
          <Clock size={12} />
          <span>{blog.readTime} min read</span>
          {blog.publishedAt && <span>· {format(new Date(blog.publishedAt), 'MMM d, yyyy')}</span>}
        </div>
        <h3 className={`font-display font-semibold text-gray-900 mb-2 group-hover:text-rose-600 transition-colors ${featured ? 'text-xl' : 'text-lg'}`}>
          {blog.title}
        </h3>
        <p className="text-gray-500 text-sm leading-relaxed mb-4 line-clamp-2">{blog.excerpt}</p>
        <Link to={`/blog/${blog.slug}`} className="text-rose-500 text-sm font-semibold flex items-center gap-1 hover:gap-2 transition-all">
          Read Article <ArrowRight size={14} />
        </Link>
      </div>
    </motion.article>
  );
}

export default function BlogPage() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [category, setCategory] = useState('all');
  const [total, setTotal] = useState(0);

  useEffect(() => {
    setLoading(true);
    const params = { page: 1, limit: 12 };
    if (category !== 'all') params.category = category;
    getBlogs(params)
      .then(r => { setBlogs(r.data.blogs); setTotal(r.data.total); })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [category]);

  return (
    <>
      <PageHero tag="Health Education" title="Women's Health Blog"
        subtitle="Evidence-based articles written to help you understand your body, make informed decisions, and live your healthiest life." />

      <section className="py-20 bg-warm-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 mb-12 justify-center">
            {CATEGORIES.map(c => (
              <button key={c.value} onClick={() => setCategory(c.value)}
                className={`px-5 py-2 rounded-full text-sm font-semibold transition-all duration-200 ${
                  category === c.value ? 'bg-rose-gradient text-white shadow-button' : 'bg-white text-gray-600 border border-gray-100 hover:border-rose-200 hover:text-rose-600'
                }`}>
                {c.label}
              </button>
            ))}
          </div>

          {loading ? <LoadingSpinner text="Loading articles..." /> : blogs.length === 0 ? (
            <EmptyState icon={BookOpen} title="No articles found" description="No articles in this category yet." />
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
              {blogs.map((blog, i) => <BlogCard key={blog._id} blog={blog} featured={i === 0 && category === 'all'} />)}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
