# Digital Marketing Web App

A modern, responsive digital marketing website built with Next.js, React, and Tailwind CSS. This application showcases digital marketing services with a professional design and smooth user experience.

## Features

- **Modern Design**: Built with Tailwind CSS and Radix UI components for a professional look
- **Responsive Layout**: Fully responsive design that works on desktop, tablet, and mobile devices
- **Dark Mode Support**: Theme switching capability using next-themes
- **Component-Rich**: Extensive UI component library including modals, forms, charts, and more
- **Form Validation**: Contact form with validation using react-hook-form and Zod
- **Smooth Animations**: CSS animations for enhanced user experience
- **Analytics**: Vercel Analytics integration for tracking
- **TypeScript**: Full TypeScript support for type safety

## Tech Stack

- **Framework**: [Next.js 16.0.3](https://nextjs.org/) with Turbopack
- **React**: 19.2.0
- **Styling**: [Tailwind CSS 4.1.9](https://tailwindcss.com/)
- **UI Components**: [Radix UI](https://www.radix-ui.com/)
- **Form Handling**: [react-hook-form](https://react-hook-form.com/) with [Zod](https://zod.dev/)
- **Charts**: [Recharts](https://recharts.org/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Toast Notifications**: [Sonner](https://sonner.emilkowal.ski/)
- **Type Safety**: [TypeScript 5.9.3](https://www.typescriptlang.org/)

## Project Structure

```
.
├── app/                          # Next.js app directory
│   ├── layout.tsx               # Root layout
│   ├── page.tsx                 # Home page
│   └── globals.css              # Global styles
├── components/                   # React components
│   ├── ui/                      # Reusable UI components
│   ├── contact-form.tsx         # Contact form component
│   ├── footer.tsx               # Footer component
│   ├── hero.tsx                 # Hero section
│   ├── navigation.tsx           # Navigation component
│   ├── services.tsx             # Services section
│   ├── testimonials.tsx         # Testimonials section
│   └── theme-provider.tsx       # Theme provider
├── hooks/                        # Custom React hooks
│   ├── use-mobile.ts            # Mobile detection hook
│   └── use-toast.ts             # Toast notification hook
├── lib/                          # Utility functions
│   └── utils.ts                 # Helper utilities
├── public/                       # Static assets
├── styles/                       # Global CSS
├── package.json                 # Project dependencies
├── tsconfig.json                # TypeScript configuration
├── tailwind.config.ts           # Tailwind CSS configuration
├── postcss.config.mjs           # PostCSS configuration
└── next.config.mjs              # Next.js configuration
```

## Getting Started

### Prerequisites

- Node.js 18+ 
- pnpm (recommended) or npm/yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd digital-marketing-web-app
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

### Development

Start the development server:

```bash
pnpm dev
```

The application will be available at [http://localhost:3000](http://localhost:3000)

### Building for Production

Build the project:

```bash
pnpm build
```

Start the production server:

```bash
pnpm start
```

### Linting

Run ESLint to check code quality:

```bash
pnpm lint
```

## Available Scripts

| Script | Description |
|--------|-------------|
| `pnpm dev` | Start development server |
| `pnpm build` | Build for production |
| `pnpm start` | Start production server |
| `pnpm lint` | Run ESLint |

## UI Components

The project includes a comprehensive set of UI components:

- Accordion
- Alert
- Alert Dialog
- Avatar
- Badge
- Breadcrumb
- Button & Button Group
- Calendar
- Card
- Carousel
- Checkbox
- Collapsible
- Command
- Context Menu
- Dialog
- Drawer
- Dropdown Menu
- Form
- Hover Card
- Input & Input Group
- Label
- Menubar
- Navigation Menu
- Pagination
- Popover
- Progress
- Radio Group
- Resizable Panels
- Scroll Area
- Select
- Separator
- Sheet
- Sidebar
- Skeleton
- Slider
- Switch
- Table
- Tabs
- Textarea
- Toast/Toaster
- Toggle & Toggle Group
- Tooltip

## Key Pages & Sections

- **Home Page**: Main landing page with hero section
- **Services**: Showcase of digital marketing services
- **Testimonials**: Client testimonials and reviews
- **Contact Form**: Get in touch section with form validation
- **Footer**: Navigation and company information

## Configuration Files

### Tailwind CSS
Configure your design tokens in `tailwind.config.ts`

### TypeScript
TypeScript settings are in `tsconfig.json` with strict type checking enabled

### PostCSS
PostCSS configuration for Tailwind CSS in `postcss.config.mjs`

### Next.js
Next.js configuration in `next.config.mjs`

## Dependencies Updates

Some dependencies have newer versions available. To update:

```bash
pnpm update
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Performance

- Optimized with Next.js Turbopack for fast builds
- Tailwind CSS for minimal CSS output
- Image optimization with Next.js Image component
- Analytics tracking with Vercel Analytics

## Deployment

This project is optimized for deployment on [Vercel](https://vercel.com/):

1. Push your repository to GitHub
2. Connect your GitHub repository to Vercel
3. Vercel will automatically build and deploy your application

### Environment Variables

Create a `.env.local` file for local development:

```
# Add your environment variables here
```

## Contributing

Feel free to submit pull requests or open issues for bugs and feature requests.

## License

This project is open source and available under the MIT License.

## Support

For issues and questions, please create an issue in the repository.

---

**Built with ❤️ using Next.js and React**
