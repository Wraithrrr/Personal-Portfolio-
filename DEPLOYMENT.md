# Deployment Instructions

## Quick Deploy to Vercel

1. **Push to GitHub**:
   ```bash
   git add .
   git commit -m "Initial portfolio setup"
   git push origin main
   ```

2. **Deploy to Vercel**:
   - Visit [vercel.com](https://vercel.com)
   - Connect your GitHub account
   - Import your repository
   - Deploy with zero configuration

## Manual Deployment

### Prerequisites
- Node.js 18.17 or later
- npm or yarn package manager

### Build and Deploy

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Build the project**:
   ```bash
   npm run build
   ```

3. **Start production server**:
   ```bash
   npm start
   ```

## Environment Setup

1. **Copy environment file**:
   ```bash
   cp .env.example .env.local
   ```

2. **Configure email service** (optional):
   - Sign up for [Resend](https://resend.com)
   - Add your API key to `.env.local`
   - Update contact email address

## Domain Configuration

### Custom Domain on Vercel
1. Go to your project dashboard
2. Navigate to Settings → Domains
3. Add your custom domain
4. Configure DNS records as instructed

### SEO Configuration
- Update `src/app/layout.tsx` with your actual domain
- Modify OpenGraph and Twitter meta tags
- Update canonical URLs

## Performance Optimization

- **Images**: Add your actual images to `/public` folder
- **Fonts**: Fonts are already optimized with Next.js
- **Analytics**: Add Google Analytics or Vercel Analytics
- **SEO**: Update sitemap.xml and robots.txt

## Post-Deployment Checklist

- [ ] Test all sections and animations
- [ ] Verify contact form functionality
- [ ] Check mobile responsiveness
- [ ] Validate SEO meta tags
- [ ] Test loading performance
- [ ] Verify social media links
- [ ] Update portfolio content with real projects

## Troubleshooting

### Common Issues

1. **Build Failures**:
   - Check Node.js version (18.17+)
   - Clear .next folder and rebuild
   - Verify all dependencies are installed

2. **Contact Form Not Working**:
   - Check API route in `/api/contact`
   - Verify environment variables
   - Configure email service properly

3. **Styling Issues**:
   - Ensure Tailwind CSS is properly configured
   - Check for conflicting CSS classes
   - Verify custom CSS in globals.css

## Support

For issues or questions:
- Check the [Next.js documentation](https://nextjs.org/docs)
- Review [Vercel deployment guides](https://vercel.com/docs)
- Contact: farouk.mahmoud@example.com