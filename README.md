# AILAN - AI-Powered Landing Page Builder

This is a [Next.js](https://nextjs.org) project that integrates Google's Gemini AI to automatically generate landing page components including copywriting, images, and complete sections.

## Features

- **AI Copywriting**: Generate headlines, descriptions, and CTAs using Gemini API
- **AI Image Generation**: Create hero banners, icons, and illustrations
- **Component Generation**: Automatically build Hero, Features, Testimonials, Pricing, and CTA sections
- **Dynamic Content**: Components fetch and generate content on-demand

## API Routes

### Generate Content
```
POST /api/generate-content
```
Generates complete landing page copy for hero, features, testimonials, pricing, and CTA based on industry, business category, and target audience.

Request body example:
```json
{
  "industry": "Technology",
  "businessCategory": "SaaS Platform",
  "targetAudience": "Small Business Owners"
}
```

### Generate Images
```
POST /api/generate-images
```
Generates image URLs based on a list of prompts. Currently returns placeholders while enhancing prompts via Gemini.

Request body example:
```json
{
  "prompts": ["hero banner prompt", "feature icon prompt", "avatar prompt"]
}
```

## Getting Started

1. Set up your Google Gemini API key in `.env.local`:
```
GEMINI_API_KEY=your_api_key_here
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Components

The application includes the following AI-generated components:

- **Hero**: Main banner section with title, subtitle, description, and CTA
- **Features**: Feature showcase with titles and descriptions
- **Testimonials**: User testimonials with quotes and roles
- **Pricing**: Pricing tiers with features and costs
- **CTA**: Call-to-action section

Each component automatically generates content when no props are provided.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
