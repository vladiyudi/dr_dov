# Dr. Dov Ber Dental Clinic Website

A modern, minimalist one-page dental website built with Next.js 15, featuring black/white/silver design with rainbow accent animations, video background, and tri-lingual support (Hebrew, English, Russian).

## 🚀 Features

- ✨ **One-Page Design** - Smooth scrolling sections with sticky navigation
- 🌍 **Tri-Lingual Support** - Hebrew (RTL), English, and Russian
- 🎨 **Award-Winning Design** - Black/white/silver with rainbow accent animations
- 🎥 **Video Background** - Dynamic hero section with looping background video
- 🌈 **Magic UI Components**:
  - Rainbow animated buttons
  - Ripple click effects
  - Animated number tickers
  - Shimmer text effects
  - Shine borders on cards
- 📱 **Fully Responsive** - Mobile-first design
- 🎭 **Beautiful Animations** - Particles, gradients, and smooth transitions
- 📝 **Blog System** - MDX-powered blog with separate post pages
- 📅 **Appointment Booking** - Form with validation (ready for backend integration)
- ♿ **Accessible** - WCAG compliant with keyboard navigation

## 🏗️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui + Magic UI
- **Animations**: Framer Motion
- **Internationalization**: next-intl
- **Forms**: React Hook Form + Zod
- **Blog**: MDX
- **Icons**: Lucide React

## 📁 Project Structure

```
dov_web_site/
├── app/
│   ├── [locale]/              # Internationalized routes
│   │   ├── layout.tsx         # Locale-specific layout
│   │   ├── page.tsx           # Main one-page site
│   │   └── blog/              # Blog pages
│   │       ├── page.tsx       # Blog listing
│   │       └── [slug]/        # Individual posts
│   ├── layout.tsx             # Root layout
│   └── globals.css            # Global styles
├── components/
│   ├── ui/                    # shadcn/ui + Magic UI components
│   ├── sections/              # Page sections
│   │   ├── hero-section.tsx
│   │   ├── about-section.tsx
│   │   ├── services-section.tsx
│   │   ├── credentials-section.tsx
│   │   ├── testimonials-section.tsx
│   │   ├── blog-preview-section.tsx
│   │   └── appointment-section.tsx
│   ├── layout/                # Header, Footer
│   └── features/              # Feature components
├── lib/
│   ├── constants/             # Site configuration
│   ├── types/                 # TypeScript types
│   └── utils.ts               # Utility functions
├── messages/                  # Translations
│   ├── en.json
│   ├── he.json
│   └── ru.json
└── i18n/                      # i18n configuration
```

## 🚦 Getting Started

### Prerequisites

- Node.js 18+
- npm or pnpm

### Installation

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build

# Start production server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

## 🌐 Internationalization

The site supports three languages with automatic routing:

- `/en` - English
- `/he` - Hebrew (RTL)
- `/ru` - Russian

### Adding Translations

1. Edit translation files in `messages/`:
   - `en.json` - English
   - `he.json` - Hebrew
   - `ru.json` - Russian

2. Use translations in components:

```tsx
import { useTranslations } from 'next-intl';

export default function MyComponent() {
  const t = useTranslations('namespace');
  return <h1>{t('key')}</h1>;
}
```

## 📝 Content Management

### Updating Site Information

Edit `lib/constants/site.ts`:

```typescript
export const SITE_CONFIG = {
  name: 'Dr. Dov Ber Dental Clinic',
  doctor: 'Dr. Dov Ber',
  location: {
    city: 'Ramat Gan',
    country: 'Israel',
    address: 'Your full address here',
  },
  contact: {
    phone: '+972-XX-XXX-XXXX',
    email: 'info@drdovber.com',
  },
  hours: {
    sunday: '9:00 - 18:00',
    // ... etc
  },
};
```

### Adding Blog Posts

Currently using mock data in `app/[locale]/blog/[slug]/page.tsx`. For production:

1. **Option A: Static MDX Files**
   - Create `.mdx` files in `content/blog/`
   - Use `next-mdx-remote` or similar
   - Generate static pages at build time

2. **Option B: Headless CMS**
   - Connect to Sanity, Contentful, or similar
   - Fetch posts at build time or runtime
   - Use ISR for automatic updates

### Customizing Sections

Each section is a standalone component in `components/sections/`. To modify:

1. Open the section file (e.g., `components/sections/about-section.tsx`)
2. Edit content, styling, or structure
3. Changes appear immediately in development

### Adding Images

1. Place images in `public/images/`
2. Use Next.js Image component:

```tsx
import Image from 'next/image';

<Image
  src="/images/doctor-photo.jpg"
  alt="Dr. Dov Ber"
  width={600}
  height={800}
/>
```

## 🎨 Design System

### Colors

Defined in `tailwind.config.ts` and `app/globals.css`:

- **Primary**: Black (#09090B) - High contrast, professional
- **Background**: White (#FFFFFF) - Clean, minimal
- **Muted**: Silver grays (#F5F5F5 - #D4D4D4) - Metallic accents
- **Rainbow Accents**: Violet → Purple → Pink → Red → Orange
  - Used in buttons, borders, and interactive elements
  - Symbolizes care, warmth, and happiness

### Typography

- **Font**: Space Grotesk (Google Fonts) - Modern geometric sans-serif
- **Weights**: 300, 400, 500, 600, 700
- **Headings**: Bold, large (4xl-8xl)
- **Body**: Regular, readable (base-lg)

### Animations

Magic UI animations used:
- **Video Background**: Looping hero video
- **Particles**: Silver particles overlay
- **Rainbow Buttons**: Animated gradient borders
- **Ripple Effects**: Click-triggered ripples
- **Number Tickers**: Animated counting (Framer Motion)
- **Shimmer Text**: Moving shine effect on headings
- **Shine Borders**: Animated rainbow card borders
- **Bento Grid**: Services showcase
- **Smooth Scroll**: Section navigation

## 📱 One-Page Architecture

The site uses a single-page design with smooth scrolling:

### Section IDs

- `#about` - About Dr. Dov Ber
- `#services` - Dental services
- `#credentials` - Diplomas & certifications
- `#testimonials` - Patient reviews
- `#blog` - Blog preview
- `#contact` - Appointment booking

### Navigation

The header navigation uses anchor links with smooth scroll:

```tsx
<a href="#about" onClick={scrollToSection}>About</a>
```

Sections have `scroll-mt-16` to account for sticky header.

## 📅 Appointment Booking

The booking form uses React Hook Form + Zod validation.

### Current Implementation

- Client-side validation
- Mock submission (console.log)
- Success/error states

### Backend Integration

To connect to a real backend:

1. **Edit** `components/features/appointment-form.tsx`
2. **Replace** the mock submission with an API call:

```typescript
const onSubmit = async (data: AppointmentFormData) => {
  setIsSubmitting(true);

  try {
    const response = await fetch('/api/appointments', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });

    if (!response.ok) throw new Error('Failed');

    setSubmitStatus('success');
    reset();
  } catch (error) {
    setSubmitStatus('error');
  } finally {
    setIsSubmitting(false');
  }
};
```

3. **Create** API route in `app/api/appointments/route.ts`

## 🔮 Future Enhancements

### MongoDB Integration

The architecture is prepared for MongoDB:

```typescript
// Example: Store appointment
interface Appointment {
  name: string;
  email: string;
  phone: string;
  date: string;
  time: string;
  reason: string;
  createdAt: Date;
}
```

### Additional Features

- [ ] Patient dashboard
- [ ] Online payments
- [ ] Email reminders
- [ ] Live chat
- [ ] Google Maps integration
- [ ] Real-time availability
- [ ] Patient reviews system

## 🎯 SEO & Performance

### Current Optimizations

- Server-side rendering (SSR)
- Static generation where possible
- Optimized images with Next.js Image
- Semantic HTML
- Meta tags and Open Graph

### TODO

- [ ] Add sitemap.xml
- [ ] Add robots.txt
- [ ] Add schema.org markup
- [ ] Implement ISR for blog
- [ ] Add analytics (Google Analytics)

## 📄 License

Private project for Dr. Dov Ber Dental Clinic

## 🤝 Support

For issues or questions:
- Email: info@drdovber.com
- Phone: +972-XX-XXX-XXXX

---

**Built with ❤️ using Next.js, Magic UI, and modern web technologies**
