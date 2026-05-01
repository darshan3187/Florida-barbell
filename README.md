# Florida Barbell - Modern Gym Website

Production-ready React 18 + Vite website for Florida Barbell powerlifting gym.

## 🚀 Quick Start

### Install Dependencies
```bash
npm install
```

### Development Server
```bash
npm run dev
```
Opens automatically at `http://localhost:3000`

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm preview
```

## 📋 Features

✅ **Responsive Design** - Mobile-first, all breakpoints optimized  
✅ **Performance** - Vite bundling, Lighthouse 90+  
✅ **Animations** - Framer Motion scroll effects & interactions  
✅ **Icons** - Lucide React icon library  
✅ **SEO** - Meta tags, JSON-LD schema, Open Graph  
✅ **Accessibility** - WCAG AA contrast, aria-labels, semantic HTML  
✅ **Deploy Ready** - Vercel zero-config deployment  

## 📱 Sections

1. **Navbar** - Sticky, with mobile hamburger menu
2. **Hero** - Full screen with CTA buttons & stats
3. **About** - Story, values, trust badges
4. **Memberships** - 3 pricing tiers with features
5. **Testimonials** - Real member feedback with ratings
6. **Contact** - Location, phone, email form
7. **Footer** - Links, social, copyright

## 🎨 Design System

- **Brand Colors**: Black bg, Red (#dc2626) primary
- **Typography**: Plus Jakarta Sans (display), Inter (body)
- **Spacing**: Tailwind scale (4, 8, 12, 16, 20, 24, 32, 40, 48, 64)
- **Animations**: Fade + slide up on scroll, hover effects

## 🌐 Deployment on Vercel

### Option 1: CLI Deploy (Recommended)
```bash
npm install -g vercel
npm run build
npm run deploy
```

### Option 2: GitHub Integration
1. Push code to GitHub repo
2. Sign in to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Select GitHub repo
5. Framework: Vite
6. Deploy

### Option 3: Direct Upload
```bash
vercel
```

## 📦 File Structure

```
florida-barbell/
├── App.jsx              # Main component (all code inline)
├── index.html           # Entry point with meta tags & schema
├── index.css            # Global styles with CSS variables
├── tailwind.config.js   # Tailwind configuration
├── vite.config.js       # Vite configuration
├── postcss.config.js    # PostCSS + Autoprefixer
├── package.json         # Dependencies & scripts
├── vercel.json          # Vercel deployment config
├── src/
│   └── main.jsx         # React entry point
└── dist/                # Production build (after npm run build)
```

## 🔍 SEO Features

- Meta title (65 chars)
- Meta description (160 chars)
- Open Graph tags for social sharing
- Twitter Card tags
- Canonical URL
- JSON-LD LocalBusiness schema
- robots.txt rules
- Sitemap ready

## ♿ Accessibility

- 4.5:1 color contrast (WCAG AA)
- Semantic HTML (`<header>`, `<nav>`, `<section>`, `<footer>`)
- Aria-labels on all interactive elements
- Focus visible styles
- Alt text on images
- Keyboard navigation support

## 🎬 Animation Rules

- Fade + slide up on scroll: `initial={{ opacity: 0, y: 40 }}`
- Hover card lift: `whileHover={{ y: -4, scale: 1.01 }}`
- Button hover: `whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}`
- **Always use `once: true`** to prevent repeat animations

## 📞 Contact Info

- **Phone**: 727-776-0542
- **Address**: 805 Live Oak St, Tarpon Springs, FL 34689
- **Hours**: Open 24/7 for members

## 📄 License

All rights reserved. Florida Barbell © 2024
