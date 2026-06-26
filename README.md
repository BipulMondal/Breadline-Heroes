# Village Food Support Foundation - Website

A modern, professional charity website built with Next.js 15, TypeScript, Tailwind CSS, and Framer Motion for distributing essential ration items to needy village families.

## 🌟 Features

- **Modern NGO Design**: Clean, professional, and trustworthy design with green and orange accent colors
- **Fully Responsive**: Mobile-first approach optimized for all devices
- **Dark Mode Support**: Seamless dark/light mode switching
- **Smooth Animations**: Powered by Framer Motion for engaging interactions
- **SEO Optimized**: Production-ready with proper metadata and structure
- **Accessibility Focused**: WCAG compliant with semantic HTML

## 📋 Sections

1. **Header** - Sticky navigation with mobile menu
2. **Hero Section** - Emotional banner with impact statistics
3. **Impact Statistics** - Animated counters showing program metrics
4. **Ration Items** - Grid of essential supplies provided
5. **Current Campaigns** - Active fundraising campaigns with progress tracking
6. **How It Works** - Timeline showing the donation process
7. **Success Stories** - Carousel of beneficiary testimonials
8. **Gallery** - Masonry layout with lightbox
9. **Transparency Dashboard** - Financial reporting and fund allocation
10. **Volunteer Section** - Information and CTA for volunteering
11. **Donation Form** - Modern donation form with multiple payment methods
12. **Testimonials** - Carousel of donor/volunteer/beneficiary reviews
13. **FAQ** - Accordion with common questions
14. **Footer** - Comprehensive footer with links and social media

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📦 Build for Production

```bash
npm run build
npm run start
```

## 🛠️ Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Images**: Next.js Image component

## 📁 Project Structure

```
d:/charity/
├── app/
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout
│   └── page.tsx             # Home page
├── components/
│   ├── Header.tsx
│   ├── Hero.tsx
│   ├── Stats.tsx
│   ├── RationItems.tsx
│   ├── Campaigns.tsx
│   ├── HowItWorks.tsx
│   ├── SuccessStories.tsx
│   ├── Gallery.tsx
│   ├── Transparency.tsx
│   ├── Volunteer.tsx
│   ├── Donation.tsx
│   ├── Testimonials.tsx
│   ├── FAQ.tsx
│   └── Footer.tsx
├── package.json
├── tailwind.config.js
├── next.config.js
├── postcss.config.js
└── tsconfig.json
```

## 🎨 Customization

### Colors
Edit `tailwind.config.js` to customize the color scheme:
- Primary Green: `primary-600` (#22c55e)
- Accent Orange: `accent-orange` (#f97316)

### Content
Update component props and data arrays to customize:
- Campaign information
- Impact statistics
- Testimonials
- FAQ items
- Social media links

### Images
All images are sourced from Unsplash. Replace URLs in components with your own:
```typescript
image: 'https://your-image-url'
```

## 📱 Responsive Breakpoints

- Mobile: < 640px
- Tablet: 640px - 1024px
- Desktop: > 1024px

## 🌙 Dark Mode

Dark mode is built-in using Tailwind's `dark:` prefix. Toggle with:
```typescript
document.documentElement.classList.toggle('dark')
```

## 🔒 Security

- Input validation on donation form
- Secure payment method selection
- HTTPS ready
- No sensitive data stored client-side

## 📊 Analytics Ready

The website is structured for easy integration with:
- Google Analytics
- Hotjar
- Other tracking services

## 🤝 Contributing

This is an NGO website template. Feel free to customize it for your organization.

## 📄 License

This template is provided as-is for charity organizations.

## 📞 Support

For customization or technical support, contact the development team.

---

Made with ❤️ for rural communities in need.
