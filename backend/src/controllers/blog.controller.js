const Blog = require('../models/Blog.model');

exports.getBlogs = async (req, res) => {
  try {
    const { category, page = 1, limit = 9 } = req.query;
    const query = { isPublished: true };
    if (category && category !== 'all') query.category = category;

    const total = await Blog.countDocuments(query);
    const blogs = await Blog.find(query)
      .sort({ publishedAt: -1 })
      .skip((page - 1) * limit)
      .limit(Number(limit))
      .select('-content');

    res.json({ success: true, total, page: Number(page), blogs });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getBlogBySlug = async (req, res) => {
  try {
    const blog = await Blog.findOneAndUpdate(
      { slug: req.params.slug, isPublished: true },
      { $inc: { views: 1 } },
      { new: true }
    );
    if (!blog) return res.status(404).json({ success: false, message: 'Blog not found' });
    res.json({ success: true, blog });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getAllBlogsAdmin = async (req, res) => {
  try {
    const blogs = await Blog.find().sort({ createdAt: -1 }).select('-content');
    res.json({ success: true, blogs });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.createBlog = async (req, res) => {
  try {
    const blog = await Blog.create(req.body);
    res.status(201).json({ success: true, blog });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.updateBlog = async (req, res) => {
  try {
    const blog = await Blog.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!blog) return res.status(404).json({ success: false, message: 'Blog not found' });
    res.json({ success: true, blog });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.deleteBlog = async (req, res) => {
  try {
    await Blog.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Blog deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.seedBlogs = async (req, res) => {
  try {
    const count = await Blog.countDocuments();
    if (count > 0) return res.json({ success: true, message: 'Blogs already seeded' });

    const blogs = [
      {
        title: 'Early Pregnancy Symptoms: What to Expect in the First Trimester',
        slug: 'early-pregnancy-symptoms-first-trimester',
        excerpt: 'Learn about the common signs of early pregnancy and what they mean for you and your baby.',
        content: '<h2>Early Signs of Pregnancy</h2><p>The first trimester brings many changes to your body. Understanding these changes can help ease anxiety and ensure you get the right care at the right time.</p><h3>Common Symptoms</h3><p>Most women experience missed periods as the first sign. This is followed by nausea (morning sickness), breast tenderness, fatigue, and frequent urination.</p><h3>When to See a Doctor</h3><p>Schedule your first prenatal appointment as soon as you confirm pregnancy. Early care is crucial for a healthy outcome.</p>',
        category: 'pregnancy',
        tags: ['pregnancy', 'first trimester', 'symptoms'],
        readTime: 5,
        isPublished: true,
        publishedAt: new Date()
      },
      {
        title: 'Understanding PCOS: Causes, Symptoms & Treatment Options',
        slug: 'understanding-pcos-causes-symptoms-treatment',
        excerpt: 'A comprehensive guide to Polycystic Ovary Syndrome and how modern medicine can help you manage it effectively.',
        content: '<h2>What is PCOS?</h2><p>Polycystic Ovary Syndrome (PCOS) is one of the most common hormonal disorders affecting women of reproductive age, impacting 1 in 10 women worldwide.</p><h3>Symptoms</h3><p>PCOS manifests differently in each woman but commonly includes irregular or absent periods, excess androgen levels causing acne and unwanted hair growth, and polycystic ovaries visible on ultrasound.</p><h3>Treatment Approaches</h3><p>Treatment is personalized based on your symptoms and goals. Lifestyle modifications including diet and exercise form the cornerstone of management.</p>',
        category: 'pcos',
        tags: ['pcos', 'hormones', 'treatment'],
        readTime: 7,
        isPublished: true,
        publishedAt: new Date()
      },
      {
        title: 'Pregnancy Diet Guide: Nutrition for a Healthy Baby',
        slug: 'pregnancy-diet-guide-nutrition',
        excerpt: 'Essential nutrition advice for expectant mothers to support optimal fetal development and maternal health.',
        content: '<h2>Eating Right During Pregnancy</h2><p>Nutrition during pregnancy directly impacts your baby\'s development and your own health. A well-balanced diet provides the building blocks for your baby\'s growth.</p><h3>Key Nutrients</h3><p>Folic acid prevents neural tube defects, iron supports blood production, calcium builds strong bones, and DHA supports brain development.</p>',
        category: 'pregnancy',
        tags: ['pregnancy', 'nutrition', 'diet', 'baby health'],
        readTime: 6,
        isPublished: true,
        publishedAt: new Date()
      },
      {
        title: 'When Is Period Pain Serious? Signs You Should Not Ignore',
        slug: 'when-is-period-pain-serious',
        excerpt: 'Distinguishing between normal menstrual cramps and symptoms that warrant medical attention.',
        content: '<h2>Normal vs. Concerning Period Pain</h2><p>While some discomfort during menstruation is normal, severe pain that disrupts your daily life is not something you should simply endure.</p><h3>Warning Signs</h3><p>Seek medical attention if pain is severe and not relieved by OTC medications, accompanied by heavy bleeding, or associated with fever or unusual discharge.</p>',
        category: 'wellness',
        tags: ['menstruation', 'pain', 'endometriosis', 'womens health'],
        readTime: 4,
        isPublished: true,
        publishedAt: new Date()
      },
      {
        title: 'Normal Delivery vs C-Section: Making an Informed Choice',
        slug: 'normal-delivery-vs-c-section',
        excerpt: 'Understanding the differences, benefits, and considerations for vaginal birth versus cesarean delivery.',
        content: '<h2>Choosing Your Birth Plan</h2><p>The decision between normal delivery and cesarean section depends on multiple medical factors. This decision should always be made in consultation with your obstetrician.</p><h3>Vaginal Delivery</h3><p>Normal vaginal delivery is recommended when there are no medical contraindications. Benefits include faster recovery, lower infection risk, and positive effects on the newborn\'s immune system.</p>',
        category: 'pregnancy',
        tags: ['delivery', 'c-section', 'normal delivery', 'birth'],
        readTime: 8,
        isPublished: true,
        publishedAt: new Date()
      },
      {
        title: 'Fertility 101: Understanding Your Ovulation Cycle',
        slug: 'fertility-101-understanding-ovulation',
        excerpt: 'A beginner\'s guide to tracking ovulation and understanding your fertile window for conception.',
        content: '<h2>Your Menstrual Cycle and Fertility</h2><p>Understanding your cycle is the first step to optimizing fertility. The average cycle is 28 days, but anything from 21 to 35 days is considered normal.</p><h3>Identifying Your Fertile Window</h3><p>Ovulation typically occurs 14 days before your next period. The fertile window spans 5 days before ovulation through the day of ovulation itself.</p>',
        category: 'fertility',
        tags: ['fertility', 'ovulation', 'conception', 'cycle tracking'],
        readTime: 6,
        isPublished: true,
        publishedAt: new Date()
      }
    ];

    await Blog.insertMany(blogs);
    res.json({ success: true, message: `${blogs.length} blogs seeded` });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
