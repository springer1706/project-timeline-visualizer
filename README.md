# Project Timeline Visualizer

A powerful Next.js 14 application for visualizing and managing project timelines with interactive charts and comprehensive tracking capabilities.

## Features

- 🚀 **Next.js 14** with App Router and TypeScript
- 🎨 **Tailwind CSS** for responsive, modern UI design
- 📱 **Mobile-first responsive design** with dark mode support
- 🔍 **SEO optimized** with comprehensive meta tags and Open Graph support
- 🛠️ **ESLint & Prettier** for code quality and formatting
- ⚡ **Turbopack** for fast development builds
- 🚀 **Vercel-ready** deployment configuration

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Linting**: ESLint + Prettier
- **Deployment**: Vercel

## Getting Started

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. Clone the repository:

```bash
git clone <repository-url>
cd project-timeline-visualizer
```

2. Install dependencies:

```bash
npm install
```

3. Start the development server:

```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Available Scripts

- `npm run dev` - Start development server with Turbopack
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint issues automatically
- `npm run format` - Format code with Prettier
- `npm run format:check` - Check code formatting

## Project Structure

```
project-timeline-visualizer/
├── src/
│   └── app/
│       ├── layout.tsx          # Root layout with SEO meta tags
│       ├── page.tsx            # Home page
│       ├── globals.css         # Global styles
│       └── favicon.ico         # Favicon
├── public/
│   ├── icon.svg               # App icon
│   ├── manifest.json          # Web app manifest
│   └── og-image.svg          # Open Graph image
├── .prettierrc               # Prettier configuration
├── .prettierignore           # Prettier ignore rules
├── eslint.config.mjs         # ESLint configuration
├── vercel.json              # Vercel deployment config
└── package.json             # Dependencies and scripts
```

## SEO Features

- Comprehensive meta tags for search engines
- Open Graph tags for social media sharing
- Twitter Card support
- Structured data markup
- Mobile-optimized viewport settings
- Web app manifest for PWA capabilities

## Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy automatically with the included `vercel.json` configuration

### Manual Deployment

```bash
npm run build
npm run start
```

## Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Make your changes and commit: `git commit -m 'Add feature'`
4. Push to the branch: `git push origin feature-name`
5. Submit a pull request

## License

This project is licensed under the MIT License.

## Support

For support, please open an issue in the GitHub repository.
