# Heritage Bakes Singapore

Premium artisan bakery website specializing in authentic French croissants and handcrafted celebration cakes.

## 🎨 Design System

### Colors
- **Primary Brown**: `#2C1810` - Deep brown for main backgrounds, header/footer
- **Dark Brown**: `#1A0F0A` - Darker brown/charcoal for page background
- **Terracotta**: `#D4735E` - Accent color for hover states and decorative elements
- **Dark Terracotta**: `#C85A3E` - CTA buttons and highlights
- **Cream**: `#F5EBE0` - Light backgrounds and text on dark surfaces
- **Muted**: `#B8A398` - Secondary text and captions

### Typography
- **Headings**: Playfair Display (serif) - weights 600, 700
- **Body**: Inter (sans-serif) - weights 400, 500, 600

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the website.

### Build

```bash
npm run build
```

### Production

```bash
npm start
```

## 📁 Project Structure

```
├── app/
│   ├── globals.css          # Global styles and CSS variables
│   ├── layout.tsx           # Root layout with metadata
│   └── page.tsx             # Main landing page
├── components/
│   ├── ui/                  # shadcn/ui components
│   ├── Header.tsx           # Navigation header
│   ├── Hero.tsx             # Hero section
│   ├── About.tsx            # About section
│   ├── Menu.tsx             # Menu/products section
│   ├── Gallery.tsx          # Photo gallery
│   ├── Contact.tsx          # Contact form
│   └── Footer.tsx           # Footer
└── lib/
    ├── siteContent.ts       # All website content
    └── utils.ts             # Utility functions
```

## 🎯 Features

- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **Smooth Scrolling**: Anchor navigation to all sections
- **WhatsApp Integration**: Direct contact via WhatsApp
- **Image Optimization**: Next.js Image component for optimal performance
- **Type Safety**: Full TypeScript implementation
- **Accessible**: Semantic HTML and ARIA labels

## 📱 Sections

1. **Header**: Sticky navigation with logo, menu links, phone, and WhatsApp CTA
2. **Hero**: Full-screen immersive section with headline and primary CTAs
3. **About**: Two-column story and highlights of the bakery
4. **Menu**: Grid showcase of croissants and celebration cakes
5. **Gallery**: Photo grid of products and bakery atmosphere
6. **Contact**: Contact form with WhatsApp integration and business info
7. **Footer**: Contact details, business hours, and social links

## 🛠 Tech Stack

- **Framework**: Next.js 13.5
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui (Radix UI)
- **Icons**: Lucide React
- **Fonts**: Google Fonts (Playfair Display, Inter)

## 📝 Content Management

All website content is centralized in `lib/siteContent.ts`. Update this file to change:
- Business information
- Contact details
- Menu items
- Gallery images
- Copy and messaging

## 🎨 Customization

### Colors
Update the Heritage Bakes color palette in:
- `tailwind.config.ts` - Tailwind color classes
- `app/globals.css` - CSS variables

### Fonts
Fonts are loaded via Next.js font optimization in `app/layout.tsx`.

### Images
All images use Next.js Image component with Unsplash URLs. Replace with your own images in `lib/siteContent.ts`.

## 📦 Deployment

This project is optimized for deployment on Vercel:

```bash
vercel
```

Or use any platform that supports Next.js.

## 📄 License

© 2024 Heritage Bakes. All rights reserved.
