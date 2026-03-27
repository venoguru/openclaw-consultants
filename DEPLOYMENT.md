# Deployment Guide

## What We've Built

A modern, conversion-optimized website for OpenClaw Consultants with three business verticals:

1. **OpenClaw Consulting/Agency** - Strategic implementation and ongoing management
2. **Automation-as-a-Service** - Managed automation subscriptions
3. **Training & Tutorials** - Comprehensive training programs

### Site Structure
- Homepage with three-vertical navigation
- Dedicated pages for each service vertical
- Pricing tables tailored to each vertical
- Contact forms with service selection
- Mobile-responsive design
- Built with Next.js 14, Tailwind CSS, TypeScript

## Deployment Options

### Option 1: Deploy to Vercel (Recommended)

**Benefits:** Fastest deployment, automatic SSL, CDN, better performance, easier updates.

**Steps:**

1. **Push to GitHub**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/yourusername/openclaw-consultants.git
   git push -u origin main
   ```

2. **Import to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Sign up/login with GitHub
   - Click "Add New Project"
   - Import the GitHub repository
   - Vercel auto-detects Next.js settings
   - Click "Deploy"

3. **Configure Custom Domain**
   - In Vercel project dashboard, go to "Domains"
   - Add `openclawsconsultants.com`
   - Vercel will show DNS records to add

4. **Update DNS at GoDaddy**
   - Log into GoDaddy Domain Control Panel
   - Update A records to point to Vercel's IP addresses
   - Or update nameservers to Vercel's (recommended)
   - Wait for propagation (up to 48 hours, usually <1 hour)

5. **Enable SSL**
   - Vercel automatically provisions SSL certificates via Let's Encrypt

### Option 2: Deploy to GoDaddy Hosting

**Note:** GoDaddy's website builder may not support custom Next.js apps. Recommended alternatives:

#### A. GoDaddy cPanel (if available)
1. Build static export:
   ```bash
   npm run build
   npm run export
   ```
2. Upload `out/` folder contents via FTP to `public_html/`
3. Configure `.htaccess` for Next.js routing (see `next.config.js` for static export)

#### B. GoDaddy WordPress (not recommended)
Consider migrating to a dedicated hosting provider for better performance.

## DNS Configuration

### If keeping GoDaddy DNS:
- Update A records:
  - `@` → 76.76.21.21 (Vercel primary)
  - `@` → 76.223.92.41 (Vercel secondary)
- Or update nameservers to:
  - `ns1.vercel-dns.com`
  - `ns2.vercel-dns.com`

### If transferring DNS to Cloudflare (recommended for speed/security):
- Follow Cloudflare's onboarding guide

## Post-Deployment Checklist

- [ ] Test all pages on desktop and mobile
- [ ] Test contact forms (integrate with your email service)
- [ ] Set up analytics (Google Analytics, Plausible)
- [ ] Configure email forwarding (e.g., `consulting@openclawsconsultants.com`)
- [ ] Set up monitoring (Uptime Robot)
- [ ] Submit sitemap to Google Search Console

## Contact Form Integration

The contact form currently simulates submission. To make it functional:

1. **Option A: Formspree** (free tier)
   - Sign up at [formspree.io](https://formspree.io)
   - Replace form action in `ContactForm.tsx`

2. **Option B: Vercel Serverless Function**
   - Create `app/api/contact/route.ts`
   - Integrate with email service (SendGrid, Resend)

3. **Option C: Calendly integration**
   - Replace booking buttons with Calendly embeds

## Maintenance

- **Updates:** Push changes to GitHub, Vercel auto-deploys
- **Backups:** GitHub repository serves as backup
- **Monitoring:** Vercel provides basic monitoring

## Support

For technical support, contact your development team or consult the Next.js documentation.