# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

- **Development server**: `yarn dev` or `npm run dev` - Starts Next.js development server on localhost:3000
- **Build**: `yarn build` or `npm run build` - Creates production build
- **Production server**: `yarn start` or `npm start` - Starts production server
- **Linting**: `yarn lint` or `npm run lint` - Runs ESLint for code quality checks

## Architecture Overview

This is a **Next.js 14** application using the **Pages Router** architecture for the CSO Platform website, supporting malaria-free communities.

### Tech Stack
- **Framework**: Next.js 14 with TypeScript
- **Styling**: Tailwind CSS with custom Poppins font
- **UI Components**: Headless UI for interactive elements
- **Content Management**: Fetches data from external API at `api.cso-platform.org`
- **PDF Handling**: React PDF Viewer for document display
- **Image Optimization**: Next.js Image component with remote patterns

### Key Architecture Patterns

1. **Layout System**: All pages use `MainLayout` component which includes Header/Footer
2. **Data Fetching**: Uses `useEffect` with fetch API calls to external CMS
3. **Dynamic Routing**: Uses Next.js file-based routing with dynamic segments `[slug].tsx`
4. **Component Types**: Differentiated card components based on content type (news, reports, tools)

### Directory Structure
```
src/
├── components/          # Reusable UI components
│   ├── news/           # News-specific components (cards, category filtering)
│   ├── works/          # Work-related components
│   └── aboutus/        # About Us tab components
├── layouts/            # Layout components (Header, Footer, MainLayout)
├── pages/              # Next.js pages (file-based routing)
│   ├── about-us/       # About Us section pages
│   ├── resources/      # Resources section (tools, reports, stories)
│   ├── works/          # Dynamic work detail pages
│   └── api/            # API routes
└── utils/              # Utility functions (API helpers, date formatting)
```

### Content Management Integration

The site integrates with a headless CMS via REST API:
- **Base URL**: `process.env.NEXT_PUBLIC_API_URL` (points to api.cso-platform.org)
- **Content Types**: Articles categorized by type (news-and-update, new-tools-and-resources, new-report)
- **Media Handling**: Images served from CMS with URL structure in `data.attributes.url`
- **Filtering**: Uses query parameters for category-based content filtering

### Component Patterns

1. **News Components**: `NewsByCategory` fetches and renders different card types based on props
2. **Dynamic Content**: Pages like `[slug].tsx` use router.query to fetch specific content
3. **Loading States**: Uses custom `Spinner` component for loading states
4. **Responsive Design**: Grid layouts with Tailwind responsive classes

### Environment Variables
- `NEXT_PUBLIC_API_URL`: Base URL for CMS API calls

### Styling Conventions
- Uses Tailwind CSS with custom color palette
- Brand colors defined inline with style props
- Poppins font loaded via Next.js font optimization
- Background images referenced from `/public` directory

### Development Notes
- Uses yarn as package manager (see `packageManager` field in package.json)
- ESLint configured with Next.js recommended rules
- TypeScript strict mode enabled
- Image optimization configured for external domains (api.cso-platform.org, placehold.co)