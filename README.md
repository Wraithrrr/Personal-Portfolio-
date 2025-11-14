# Farouk Mahmoud - Portfolio Website

A modern, responsive portfolio website built with Next.js, showcasing professional projects and skills in full-stack development and AI engineering.

## 🚀 Features

- **Modern Design**: Futuristic tech aesthetic with navy and orange color scheme
- **Responsive**: Optimized for all devices and screen sizes
- **Interactive Animations**: Smooth animations powered by Framer Motion
- **Contact Form**: Working contact form with API route
- **SEO Optimized**: Complete meta tags and structured data
- **Performance**: Optimized images, fonts, and loading

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Fonts**: Inter & JetBrains Mono
- **Deployment**: Vercel

## 📦 Installation

1. Clone the repository:
```bash
git clone https://github.com/faroukmahmoud/portfolio-website.git
cd portfolio-website
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🏗️ Project Structure

```
src/
├── app/
│   ├── api/contact/          # Contact form API route
│   ├── globals.css           # Global styles
│   ├── layout.tsx            # Root layout
│   └── page.tsx              # Home page
├── components/
│   ├── About.tsx             # About section
│   ├── Contact.tsx           # Contact form
│   ├── Footer.tsx            # Footer component
│   ├── Hero.tsx              # Hero section
│   ├── Navbar.tsx            # Navigation
│   ├── Projects.tsx          # Projects showcase
│   └── Skills.tsx            # Skills section
```

## 🎨 Design Features

- **Color Scheme**: Navy blue and orange gradient palette
- **Typography**: Inter for body text, JetBrains Mono for code
- **Animations**: Floating particles, hover effects, scroll animations
- **Components**: Reusable, accessible components with TypeScript

## 📱 Sections

1. **Hero**: Introduction with animated elements
2. **About**: Professional biography and highlights
3. **Skills**: Organized skill categories with progress indicators
4. **Projects**: Featured projects with detailed descriptions
5. **Contact**: Working contact form with validation

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically with zero configuration

### Manual Deployment

```bash
npm run build
npm start
```

## 🔧 Configuration

### Environment Variables

Create a `.env.local` file for email service configuration:

```env
# Optional: For email service integration
RESEND_API_KEY=your_resend_api_key
CONTACT_EMAIL=your_email@example.com
```

### Customization

- **Colors**: Update `tailwind.config.ts` for color scheme changes
- **Content**: Modify component files for text and project information
- **Styling**: Edit `globals.css` for global style adjustments

## 📊 Performance

- **Lighthouse Score**: 90+ on all metrics
- **Core Web Vitals**: Optimized for speed and user experience
- **SEO**: Complete meta tags and structured data
- **Accessibility**: WCAG compliant components

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 📧 Contact

- **Email**: farouk.mahmoud@example.com
- **LinkedIn**: [linkedin.com/in/faroukmahmoud](https://linkedin.com/in/faroukmahmoud)
- **GitHub**: [github.com/faroukmahmoud](https://github.com/faroukmahmoud)

---

Built with ❤️ by [Farouk Mahmoud](https://faroukmahmoud.dev)
