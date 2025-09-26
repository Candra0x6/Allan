// Form data types for the AI Landing Page Builder

export interface LandingPageFormData {
  industry: string;
  businessCategory: string;
  targetAudience: string;
  stylePreference: StylePreference;
}

export type StylePreference = 'minimalist' | 'bold' | 'modern' | 'playful' | 'elegant';

export interface IndustryOption {
  value: string;
  label: string;
}

export interface BusinessCategoryOption {
  value: string;
  label: string;
}

// Predefined options for form dropdowns
export const INDUSTRIES: IndustryOption[] = [
  { value: 'fashion', label: 'Fashion' },
  { value: 'tech', label: 'Technology' },
  { value: 'healthcare', label: 'Healthcare' },
  { value: 'education', label: 'Education' },
  { value: 'real-estate', label: 'Real Estate' },
  { value: 'finance', label: 'Finance' },
  { value: 'food', label: 'Food & Beverage' },
  { value: 'travel', label: 'Travel & Tourism' },
  { value: 'fitness', label: 'Fitness & Wellness' },
  { value: 'consulting', label: 'Consulting' },
];

export const BUSINESS_CATEGORIES: BusinessCategoryOption[] = [
  { value: 'ecommerce', label: 'E-commerce' },
  { value: 'saas', label: 'SaaS' },
  { value: 'portfolio', label: 'Portfolio' },
  { value: 'local-service', label: 'Local Service' },
  { value: 'agency', label: 'Agency' },
  { value: 'blog', label: 'Blog/Content' },
  { value: 'nonprofit', label: 'Non-profit' },
  { value: 'marketplace', label: 'Marketplace' },
];

export const STYLE_PREFERENCES: { value: StylePreference; label: string }[] = [
  { value: 'minimalist', label: 'Minimalist' },
  { value: 'bold', label: 'Bold' },
  { value: 'modern', label: 'Modern' },
  { value: 'playful', label: 'Playful' },
  { value: 'elegant', label: 'Elegant' },
];

// AI Response Types
export interface AIGeneratedContent {
  copywriting: CopywritingContent;
  layout: LayoutStructure;
  styling: StylingRules;
  images: ImagePrompts;
}

export interface HTMLGenerationResult {
  html: string;
  css: string;
  previewUrl?: string;
  metadata: {
    generatedAt: string;
    formData: LandingPageFormData;
    sections: string[];
  };
}

export interface CopywritingContent {
  headline: string;
  subheadline: string;
  heroDescription: string;
  features: FeatureContent[];
  testimonials: TestimonialContent[];
  ctaText: string;
  footerText: string;
}

export interface FeatureContent {
  title: string;
  description: string;
  icon: string; // Icon name or description
}

export interface TestimonialContent {
  name: string;
  role: string;
  company: string;
  content: string;
  rating: number;
}

export interface LayoutStructure {
  sections: LayoutSection[];
  hierarchy: string[];
}

export interface LayoutSection {
  type: 'header' | 'hero' | 'features' | 'testimonials' | 'pricing' | 'cta' | 'footer';
  order: number;
  variant: string;
  props: Record<string, any>;
}

export interface StylingRules {
  colorPalette: ColorPalette;
  typography: TypographyRules;
  spacing: SpacingRules;
  borderRadius: string;
  shadows: string[];
}

export interface ColorPalette {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  surface: string;
  text: {
    primary: string;
    secondary: string;
    muted: string;
  };
}

export interface TypographyRules {
  fontFamily: {
    heading: string;
    body: string;
  };
  fontSizes: {
    xs: string;
    sm: string;
    base: string;
    lg: string;
    xl: string;
    '2xl': string;
    '3xl': string;
    '4xl': string;
  };
  fontWeights: {
    normal: string;
    medium: string;
    semibold: string;
    bold: string;
  };
}

export interface SpacingRules {
  sections: string;
  components: string;
  elements: string;
}

export interface ImagePrompts {
  hero: string;
  features: string[];
  testimonials: string[];
  background: string;
}

// API Error Types
export interface APIError {
  message: string;
  code: string;
  details?: any;
}
