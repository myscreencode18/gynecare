# GyneCare – Full-Stack MERN Gynecologist Website

A production-ready web application for a gynecologist's digital presence built with the MERN stack + Tailwind CSS.

---

## 📁 Project Structure

```
gynecare/
├── backend/                    # Node.js + Express + MongoDB API
│   ├── src/
│   │   ├── controllers/        # Business logic
│   │   ├── models/             # Mongoose schemas
│   │   ├── routes/             # Express routers
│   │   ├── middleware/         # Auth middleware
│   │   └── server.js           # Entry point
│   ├── .env.example
│   └── package.json
│
└── frontend/                   # React 18 + Tailwind CSS
    ├── public/
    │   └── index.html
    ├── src/
    │   ├── components/
    │   │   ├── layout/         # Navbar, Footer, AdminLayout, ProtectedRoute
    │   │   └── ui/             # Reusable UI components
    │   ├── context/            # AuthContext
    │   ├── pages/
    │   │   ├── admin/          # Admin dashboard pages
    │   │   ├── HomePage.jsx
    │   │   ├── AboutPage.jsx
    │   │   ├── ServicesPage.jsx
    │   │   ├── ServiceDetailPage.jsx
    │   │   ├── AppointmentPage.jsx
    │   │   ├── BlogPage.jsx
    │   │   ├── BlogDetailPage.jsx
    │   │   └── ContactPage.jsx
    │   ├── utils/
    │   │   └── api.js          # Axios API calls
    │   ├── App.jsx
    │   └── index.js
    ├── tailwind.config.js
    └── package.json
```

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- MongoDB (local or Atlas)

### 1. Clone & Setup Backend

```bash
cd gynecare/backend
cp .env.example .env
# Edit .env with your MongoDB URI and secrets
npm install
npm run dev
```

The API will start at `http://localhost:5000`

### 2. Setup Frontend

```bash
cd gynecare/frontend
npm install
npm start
```

The app will open at `http://localhost:3000`

### 3. Seed Demo Data

Once the app is running:
1. Go to `http://localhost:3000/admin/login`
2. Click **"Seed Demo Data + Create Admin"**
3. Login with:
   - Email: `admin@gynecare.com`
   - Password: `Admin@123`

---

## 🌐 Features

### Patient-Facing Website
- **Homepage** – Hero section, services, doctor profile, testimonials, CTA
- **About Page** – Doctor credentials, timeline, certifications
- **Services Page** – All 8 gynecological services with detail pages
- **Appointment Booking** – 4-step booking flow with slot availability
- **Health Blog** – Articles with categories, filter, and full detail pages
- **Contact Page** – Contact form + WhatsApp/phone integration
- **Responsive Design** – Mobile-first, fully responsive

### Admin Dashboard
- **Dashboard** – Stats overview, recent appointments
- **Appointments** – View, filter by status/date, update status
- **Services** – CRUD: add, edit, toggle visibility
- **Blog Posts** – Create, edit, publish/draft toggle, delete
- **Testimonials** – Approve or delete patient reviews
- **JWT Authentication** – Protected admin routes

### Design
- **Typography** – Playfair Display + DM Sans + Cormorant Garamond
- **Color Palette** – Rose/blush gradients with cream backgrounds
- **Animations** – Framer Motion page transitions and scroll reveals
- **UI** – Cards, badges, modals, step indicators, toasts

---

## 🔧 Environment Variables

### Backend `.env`
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/gynecare
JWT_SECRET=your_super_secret_key
JWT_EXPIRE=30d
NODE_ENV=development
ADMIN_EMAIL=admin@gynecare.com
ADMIN_PASSWORD=Admin@123
CLIENT_URL=http://localhost:3000
```

### Frontend `.env` (optional)
```
REACT_APP_API_URL=http://localhost:5000/api
```

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /api/auth/login | Admin login |
| POST | /api/auth/seed-admin | Create admin user |
| GET | /api/appointments/slots?date=YYYY-MM-DD | Available time slots |
| POST | /api/appointments | Book appointment |
| GET | /api/appointments | All appointments (admin) |
| PUT | /api/appointments/:id/status | Update status (admin) |
| GET | /api/services | All active services |
| GET | /api/services/:slug | Single service |
| POST | /api/services/seed | Seed default services |
| GET | /api/blogs | Published blogs |
| GET | /api/blogs/:slug | Single blog |
| POST | /api/blogs/seed | Seed demo blogs |
| GET | /api/testimonials | Approved testimonials |
| POST | /api/testimonials | Submit review |
| POST | /api/testimonials/seed | Seed demo reviews |
| POST | /api/contact | Send contact message |

---

## 🛠 Tech Stack

**Backend:** Node.js · Express · MongoDB · Mongoose · JWT · bcryptjs · Helmet · Morgan  
**Frontend:** React 18 · React Router v6 · Tailwind CSS · Framer Motion · Axios · React Hot Toast · date-fns · Lucide React

---

## 📦 Production Deployment

### Backend (e.g., Railway / Render)
```bash
npm start
```

### Frontend (e.g., Vercel / Netlify)
```bash
npm run build
```
Set `REACT_APP_API_URL` to your deployed backend URL.

---

## 👩‍⚕️ Customization

To customize for a different doctor:
1. Update doctor name/details in `frontend/src/components/layout/Navbar.jsx`, `Footer.jsx`
2. Update `frontend/src/pages/AboutPage.jsx` with real credentials
3. Replace seeded content in `backend/src/controllers/` with real data
4. Update phone numbers and WhatsApp link throughout

---

*Built with ❤️ for women's healthcare*
