# OpenClaw Consultants Website

Professional website for OpenClaw Consultants - AI automation implementation specialists.

## Features

- Modern, responsive design with Tailwind CSS
- Service offerings with detailed features
- Transparent pricing plans
- Lead capture form for strategy calls
- Mobile-optimized navigation

## Tech Stack

- **Framework**: Next.js 14 with App Router
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Deployment**: Vercel (recommended)

## Getting Started

### Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the site.

### Production Build

```bash
npm run build
npm start
```

## Deployment

The site is optimized for Vercel deployment:

1. Push to GitHub
2. Import to Vercel
3. Set up custom domain (openclawconsultants.com)
4. Configure environment variables if needed

## Customization

### Colors
Update `tailwind.config.js` to match brand colors:
- Primary: `primary-500`, `primary-600`
- Secondary: `secondary-500`, `secondary-600`

### Content
- Update service descriptions in `components/Services.tsx`
- Modify pricing plans in `components/Pricing.tsx`
- Update contact form fields in `components/CTA.tsx`

### Integrations
- Add Calendly embed for booking
- Connect Stripe for payments
- Add email service for form submissions

## License

Proprietary - OpenClaw Consultants