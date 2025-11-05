# Burial Savings Clone

A modern recreation of the Burial Savings website built with Next.js, TypeScript, and Tailwind CSS.

## Features

- **Responsive Design**: Mobile-first approach with clean, professional layout
- **Modern Tech Stack**: Next.js 15, TypeScript, Tailwind CSS
- **Burial Savings Inspired Design**: Recreated color palette, typography, and layout patterns
- **Performance Optimized**: Fast loading with optimized fonts and images
- **Accessibility**: Proper focus states and semantic HTML

## Design Elements Recreated

### Color Palette
- Primary Blue: `#0f2f42` (Dark blue for headers and primary elements)
- Secondary Blue: `#385566` (Medium blue for accents)
- Accent Blue: `#306268` (Teal accent color)
- Light Background: `#f0f8fb` (Light blue background)
- Text Colors: Various shades of gray for hierarchy

### Typography
- **Primary Font**: Inter (clean, modern sans-serif)
- **Secondary Font**: Raleway (elegant headings)
- **Font Weights**: 300, 400, 500, 600, 700, 800

### Layout Patterns
- Clean white backgrounds with subtle gradients
- Card-based feature sections
- Professional header with sticky navigation
- Centered content with proper spacing
- Responsive grid layouts

## Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd burial-savings-clone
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

## Deployment

### Deploy to Vercel

1. Install Vercel CLI:
```bash
npm install -g vercel
```

2. Login to Vercel:
```bash
vercel login
```

3. Deploy:
```bash
vercel --prod
```

### Alternative: Deploy via Vercel Dashboard

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically on every push

## Project Structure

```
src/
├── app/
│   ├── globals.css      # Global styles and Tailwind imports
│   ├── layout.tsx       # Root layout with metadata
│   └── page.tsx         # Main homepage component
├── components/          # Reusable components (future)
└── public/              # Static assets
```

## Key Components

- **Header**: Sticky navigation with logo and contact info
- **Hero Section**: Main value proposition with CTA
- **Features Grid**: Six key benefits with icons
- **About Section**: Two-column layout explaining burial insurance
- **Contact Form**: Lead generation form
- **Footer**: Links and contact information

## Customization

### Colors
Update the color palette in `tailwind.config.ts`:

```typescript
colors: {
  primary: {
    50: '#f0f8fb',
    // ... other shades
    900: '#0f2f42',
  }
}
```

### Fonts
Modify font imports in `src/app/layout.tsx`:

```typescript
const inter = Inter({ subsets: ['latin'] })
const raleway = Raleway({ subsets: ['latin'] })
```

## Performance

- **Lighthouse Score**: Optimized for 90+ scores
- **Core Web Vitals**: Fast LCP, FID, and CLS
- **SEO**: Proper meta tags and semantic HTML
- **Accessibility**: WCAG compliant

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is for demonstration purposes. The original Burial Savings website design is copyrighted by Burial Savings.

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## Contact

For questions about this clone, please open an issue on GitHub.
