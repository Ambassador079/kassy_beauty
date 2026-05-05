# Kassy Beauty Place — Landing Page

A modern, high-end, animated landing page for **Kassy Beauty Place** built with React, Tailwind CSS, and Framer Motion.

---

## 🚀 Getting Started

### Prerequisites
- Node.js 16+ installed
- npm or yarn

### Installation

```bash
# 1. Navigate into the project
cd kassy-beauty

# 2. Install dependencies
npm install

# 3. Start the development server
npm start
```

The site will open at `http://localhost:3000`

### Build for Production

```bash
npm run build
```

This creates an optimized `build/` folder ready to deploy.

---

## ✏️ How to Edit Content

All content is stored in **`src/data/`** — no need to touch component files.

### 📋 Business Info → `src/data/siteConfig.js`
- Brand name, tagline, phone number
- WhatsApp number and auto-message
- Address, social media links
- Hero images, about images, stats

### 💅 Services → `src/data/servicesData.js`
Add/remove/edit services — each object has:
```js
{
  id: 1,
  title: "Nail Artistry",
  description: "...",
  image: "https://...",
  tag: "Most Loved",
}
```

### 🖼 Gallery → `src/data/galleryData.js`
Edit gallery images. The `span` property controls the grid size:
- `"col-span-1 row-span-1"` — small tile
- `"col-span-1 row-span-2"` — tall tile
- `"col-span-2 row-span-1"` — wide tile

### 💬 Testimonials → `src/data/testimonialsData.js`
Edit client reviews. Each has: name, role, review, rating, avatar, service.

---

## 🎨 Design System

| Element | Value |
|---|---|
| Primary Font | Cormorant Garamond (display) |
| Body Font | Jost |
| Accent Color | Gold `#C9A84C` |
| Brown Dark | `#3A2716` |
| Background | Cream `#FDFAF6` |
| Nude | `#F5EDE3` |

---

## 📱 Sections

1. **Navbar** — Sticky, transparent→solid on scroll, mobile hamburger
2. **Hero** — Full screen, sliding images, animated headline, CTA buttons
3. **Ticker** — Animated marquee
4. **Services** — 4 cards with hover effects
5. **Gallery** — Masonry grid with modal lightbox
6. **About** — Split layout with stats card
7. **Testimonials** — Auto-sliding carousel
8. **CTA** — Conversion-focused with background image
9. **Contact** — Info + WhatsApp form
10. **Footer** — Links, social icons, quick nav
11. **Floating WhatsApp** — Always-visible chat button

---

## 🌐 Deployment

Deploy easily to:
- **Vercel**: `vercel deploy`
- **Netlify**: Drag & drop the `build/` folder
- **cPanel/Hosting**: Upload `build/` contents to `public_html`

---

## 📞 WhatsApp Integration

All booking buttons link directly to WhatsApp with a pre-filled message. Update the number in `siteConfig.js`:
```js
whatsapp: "2349024851391",  // No + sign, no spaces
whatsappMessage: "Hi Kassy! I'd love to book an appointment 💅",
```

---

*Built with ❤️ for Kassy Beauty Place*
