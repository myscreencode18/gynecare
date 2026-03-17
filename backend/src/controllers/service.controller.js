const Service = require('../models/Service.model');
const slugify = require('slugify');

exports.getServices = async (req, res) => {
  try {
    const services = await Service.find({ isActive: true }).sort({ order: 1 });
    res.json({ success: true, services });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getServiceBySlug = async (req, res) => {
  try {
    const service = await Service.findOne({ slug: req.params.slug, isActive: true });
    if (!service) return res.status(404).json({ success: false, message: 'Service not found' });
    res.json({ success: true, service });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.createService = async (req, res) => {
  try {
    const { title } = req.body;
    req.body.slug = slugify(title, { lower: true, strict: true });
    const service = await Service.create(req.body);
    res.status(201).json({ success: true, service });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.updateService = async (req, res) => {
  try {
    if (req.body.title) req.body.slug = slugify(req.body.title, { lower: true, strict: true });
    const service = await Service.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!service) return res.status(404).json({ success: false, message: 'Service not found' });
    res.json({ success: true, service });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.deleteService = async (req, res) => {
  try {
    await Service.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: 'Service deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.seedServices = async (req, res) => {
  try {
    const count = await Service.countDocuments();
    if (count > 0) return res.json({ success: true, message: 'Services already seeded' });

    const services = [
      {
        title: 'Pregnancy Care',
        slug: 'pregnancy-care',
        shortDesc: 'Complete prenatal and postnatal care for mother and baby.',
        description: 'Comprehensive pregnancy care from conception to delivery. Includes regular check-ups, ultrasounds, nutritional guidance, and birth planning for a healthy pregnancy journey.',
        icon: 'baby',
        symptoms: ['Morning sickness', 'Back pain', 'Swelling', 'Fatigue'],
        treatments: ['Prenatal vitamins', 'Regular monitoring', 'Ultrasound scans', 'Birth planning'],
        order: 1
      },
      {
        title: 'PCOS / PCOD Treatment',
        slug: 'pcos-pcod-treatment',
        shortDesc: 'Expert diagnosis and personalized treatment for hormonal balance.',
        description: 'Polycystic Ovary Syndrome (PCOS) affects millions of women. Our specialized treatment combines lifestyle modification, medication, and hormonal therapy for lasting results.',
        icon: 'activity',
        symptoms: ['Irregular periods', 'Weight gain', 'Acne', 'Hair loss', 'Mood changes'],
        treatments: ['Hormonal therapy', 'Lifestyle counseling', 'Medication management', 'Dietary guidance'],
        order: 2
      },
      {
        title: 'Infertility Consultation',
        slug: 'infertility-consultation',
        shortDesc: 'Advanced fertility evaluation and treatment options.',
        description: 'Compassionate fertility care with advanced diagnostic testing. We evaluate both partners and provide evidence-based treatments including IUI recommendations and IVF referrals.',
        icon: 'heart',
        symptoms: ['Unable to conceive', 'Recurrent miscarriage', 'Irregular ovulation'],
        treatments: ['Fertility testing', 'Ovulation induction', 'IUI', 'IVF referral'],
        order: 3
      },
      {
        title: 'Menstrual Disorder Treatment',
        slug: 'menstrual-disorder-treatment',
        shortDesc: 'Relief from painful, irregular, or heavy periods.',
        description: 'Comprehensive evaluation and treatment of all menstrual disorders including dysmenorrhea, menorrhagia, amenorrhea, and premenstrual syndrome (PMS).',
        icon: 'calendar',
        symptoms: ['Painful periods', 'Heavy bleeding', 'Irregular cycles', 'PMS symptoms'],
        treatments: ['Hormonal regulation', 'Pain management', 'Surgical options', 'Lifestyle changes'],
        order: 4
      },
      {
        title: 'High-Risk Pregnancy Care',
        slug: 'high-risk-pregnancy-care',
        shortDesc: 'Specialized monitoring for complex pregnancies.',
        description: 'Advanced monitoring and care for pregnancies complicated by diabetes, hypertension, multiple gestations, or previous pregnancy complications.',
        icon: 'shield',
        symptoms: ['Diabetes in pregnancy', 'Hypertension', 'Multiple pregnancy', 'Previous complications'],
        treatments: ['Intensive monitoring', 'Specialist collaboration', 'Fetal surveillance', 'Early intervention'],
        order: 5
      },
      {
        title: 'Ultrasound & Diagnostics',
        slug: 'ultrasound-diagnostics',
        shortDesc: 'Advanced imaging for accurate diagnosis.',
        description: 'State-of-the-art ultrasound services including obstetric scans, pelvic ultrasound, follicular monitoring, and anomaly scans for precise diagnosis.',
        icon: 'scan',
        symptoms: ['Pelvic pain', 'Pregnancy monitoring', 'Cyst evaluation', 'Fertility tracking'],
        treatments: ['Obstetric ultrasound', 'TVS', 'Anomaly scan', 'Follicular monitoring'],
        order: 6
      },
      {
        title: 'Family Planning',
        slug: 'family-planning',
        shortDesc: 'Personalized contraception and family planning guidance.',
        description: 'Comprehensive family planning services including contraception counseling, emergency contraception, and preconception care for planned pregnancies.',
        icon: 'users',
        symptoms: ['Contraception needs', 'Spacing pregnancies', 'Preconception planning'],
        treatments: ['Oral contraceptives', 'IUD insertion', 'Hormonal implants', 'Preconception care'],
        order: 7
      },
      {
        title: 'General Gynecology',
        slug: 'general-gynecology',
        shortDesc: 'Routine check-ups and preventive women\'s health care.',
        description: 'Annual well-woman exams, Pap smears, breast examinations, STI screening, and management of common gynecological conditions.',
        icon: 'stethoscope',
        symptoms: ['Routine check-up', 'Vaginal discharge', 'Pelvic pain', 'Breast concerns'],
        treatments: ['Pap smear', 'Breast exam', 'STI screening', 'Preventive care'],
        order: 8
      }
    ];

    await Service.insertMany(services);
    res.json({ success: true, message: `${services.length} services seeded` });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};
