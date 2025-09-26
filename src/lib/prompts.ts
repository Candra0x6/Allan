import { LandingPageFormData } from './types';

/**
 * Industry-specific prompt engineering templates
 * Provides tailored prompts for different industries and business categories
 */

// Industry-specific terminology and focus areas
export const INDUSTRY_CONTEXTS = {
  fashion: {
    keywords: ['style', 'trendy', 'elegant', 'fashion-forward', 'designer', 'boutique', 'collection'],
    focusAreas: ['visual appeal', 'brand identity', 'seasonal trends', 'customer lifestyle'],
    tone: 'aspirational and stylish',
    targetEmotions: ['desire', 'confidence', 'exclusivity']
  },
  tech: {
    keywords: ['innovative', 'cutting-edge', 'scalable', 'efficient', 'digital transformation', 'automation'],
    focusAreas: ['technical benefits', 'ROI', 'integration', 'security', 'performance'],
    tone: 'professional and forward-thinking',
    targetEmotions: ['trust', 'excitement', 'confidence']
  },
  healthcare: {
    keywords: ['trusted', 'reliable', 'professional', 'certified', 'patient-focused', 'wellness'],
    focusAreas: ['safety', 'expertise', 'patient outcomes', 'compliance'],
    tone: 'trustworthy and caring',
    targetEmotions: ['trust', 'reassurance', 'hope']
  },
  education: {
    keywords: ['learning', 'growth', 'knowledge', 'certified', 'expert instructors', 'skill development'],
    focusAreas: ['learning outcomes', 'career advancement', 'practical skills', 'accessibility'],
    tone: 'encouraging and authoritative',
    targetEmotions: ['motivation', 'confidence', 'achievement']
  },
  'real-estate': {
    keywords: ['investment', 'location', 'value', 'dream home', 'property', 'neighborhood'],
    focusAreas: ['location benefits', 'investment potential', 'lifestyle', 'market expertise'],
    tone: 'trustworthy and aspirational',
    targetEmotions: ['security', 'excitement', 'trust']
  },
  finance: {
    keywords: ['secure', 'growth', 'investment', 'financial freedom', 'expert advice', 'returns'],
    focusAreas: ['security', 'growth potential', 'expertise', 'regulatory compliance'],
    tone: 'professional and reassuring',
    targetEmotions: ['trust', 'security', 'confidence']
  },
  food: {
    keywords: ['fresh', 'delicious', 'quality ingredients', 'authentic', 'artisanal', 'local'],
    focusAreas: ['quality', 'taste', 'experience', 'authenticity'],
    tone: 'warm and inviting',
    targetEmotions: ['appetite', 'comfort', 'satisfaction']
  },
  travel: {
    keywords: ['adventure', 'unforgettable', 'explore', 'luxury', 'authentic experiences', 'memories'],
    focusAreas: ['experiences', 'destinations', 'value', 'convenience'],
    tone: 'exciting and inspiring',
    targetEmotions: ['wanderlust', 'excitement', 'relaxation']
  },
  fitness: {
    keywords: ['transformation', 'strength', 'healthy lifestyle', 'results', 'motivation', 'wellness'],
    focusAreas: ['results', 'health benefits', 'community', 'expert guidance'],
    tone: 'motivational and energetic',
    targetEmotions: ['motivation', 'confidence', 'determination']
  },
  consulting: {
    keywords: ['expertise', 'strategic', 'results-driven', 'proven methodology', 'transformation', 'growth'],
    focusAreas: ['expertise', 'proven results', 'ROI', 'strategic value'],
    tone: 'authoritative and results-focused',
    targetEmotions: ['confidence', 'trust', 'ambition']
  }
} as const;

// Business category specific approaches
export const BUSINESS_CATEGORY_CONTEXTS = {
  ecommerce: {
    ctaFocus: 'Shop Now',
    conversionElements: ['product showcase', 'customer reviews', 'secure checkout', 'shipping info'],
    layoutPriority: ['hero', 'products', 'testimonials', 'features', 'cta']
  },
  saas: {
    ctaFocus: 'Start Free Trial',
    conversionElements: ['feature benefits', 'pricing tiers', 'integration capabilities', 'security'],
    layoutPriority: ['hero', 'features', 'pricing', 'testimonials', 'cta']
  },
  portfolio: {
    ctaFocus: 'View Work',
    conversionElements: ['work showcase', 'client testimonials', 'process explanation', 'contact'],
    layoutPriority: ['hero', 'portfolio', 'testimonials', 'about', 'cta']
  },
  'local-service': {
    ctaFocus: 'Book Service',
    conversionElements: ['service areas', 'local testimonials', 'contact info', 'availability'],
    layoutPriority: ['hero', 'services', 'testimonials', 'contact', 'cta']
  },
  agency: {
    ctaFocus: 'Get Consultation',
    conversionElements: ['case studies', 'team expertise', 'service process', 'results'],
    layoutPriority: ['hero', 'services', 'case-studies', 'team', 'cta']
  },
  blog: {
    ctaFocus: 'Subscribe',
    conversionElements: ['recent posts', 'author bio', 'newsletter signup', 'social proof'],
    layoutPriority: ['hero', 'featured-posts', 'about', 'newsletter', 'cta']
  },
  nonprofit: {
    ctaFocus: 'Donate Now',
    conversionElements: ['mission impact', 'success stories', 'transparency', 'volunteer opportunities'],
    layoutPriority: ['hero', 'mission', 'impact', 'testimonials', 'cta']
  },
  marketplace: {
    ctaFocus: 'Join Marketplace',
    conversionElements: ['seller benefits', 'buyer advantages', 'success stories', 'platform features'],
    layoutPriority: ['hero', 'benefits', 'features', 'testimonials', 'cta']
  }
} as const;

/**
 * Generate industry-specific copywriting prompt
 */
export function generateCopywritingPrompt(formData: LandingPageFormData): string {
  const industryContext = INDUSTRY_CONTEXTS[formData.industry as keyof typeof INDUSTRY_CONTEXTS];
  const businessContext = BUSINESS_CATEGORY_CONTEXTS[formData.businessCategory as keyof typeof BUSINESS_CATEGORY_CONTEXTS];
  
  if (!industryContext || !businessContext) {
    throw new Error(`Unsupported industry (${formData.industry}) or business category (${formData.businessCategory})`);
  }

  return `
Generate compelling copywriting content for a ${formData.industry} ${formData.businessCategory} landing page.

INDUSTRY CONTEXT:
- Industry: ${formData.industry}
- Key terminology: ${industryContext.keywords.join(', ')}
- Focus areas: ${industryContext.focusAreas.join(', ')}
- Tone: ${industryContext.tone}
- Target emotions: ${industryContext.targetEmotions.join(', ')}

BUSINESS CONTEXT:
- Business Category: ${formData.businessCategory}
- Primary CTA focus: ${businessContext.ctaFocus}
- Conversion elements: ${businessContext.conversionElements.join(', ')}

TARGET AUDIENCE: ${formData.targetAudience}
STYLE PREFERENCE: ${formData.stylePreference}

REQUIREMENTS:
- Use ${industryContext.tone} tone throughout
- Incorporate industry-specific keywords naturally
- Focus on ${industryContext.focusAreas.join(' and ')}
- Appeal to target emotions: ${industryContext.targetEmotions.join(', ')}
- Optimize for ${formData.businessCategory} conversion patterns

Generate content in this EXACT JSON format:
{
  "headline": "Compelling headline using industry keywords (max 60 characters)",
  "subheadline": "Supporting subheadline that reinforces value proposition (max 120 characters)",
  "heroDescription": "Hero section description focusing on key benefits (max 200 characters)",
  "features": [
    {
      "title": "Feature title using industry terminology",
      "description": "Benefit-focused description (max 150 characters)",
      "icon": "Relevant icon name or description"
    }
  ],
  "testimonials": [
    {
      "name": "Realistic customer name",
      "role": "Industry-appropriate job title",
      "company": "Believable company name for ${formData.industry}",
      "content": "Testimonial highlighting specific benefits (max 200 characters)",
      "rating": 5
    }
  ],
  "ctaText": "${businessContext.ctaFocus} or similar industry-appropriate CTA (max 30 characters)",
  "footerText": "Trust-building footer message (max 100 characters)"
}

VALIDATION REQUIREMENTS:
- All text must be grammatically correct
- Headlines must be attention-grabbing and benefit-focused
- Features must address real pain points for ${formData.targetAudience}
- Testimonials must feel authentic and specific
- CTA must create urgency or value proposition
- Content must match ${formData.stylePreference} aesthetic
`;
}

/**
 * Generate industry-specific layout prompt
 */
export function generateLayoutPrompt(formData: LandingPageFormData): string {
  const businessContext = BUSINESS_CATEGORY_CONTEXTS[formData.businessCategory as keyof typeof BUSINESS_CATEGORY_CONTEXTS];
  
  if (!businessContext) {
    throw new Error(`Unsupported business category: ${formData.businessCategory}`);
  }

  return `
Generate an optimized layout structure for a ${formData.industry} ${formData.businessCategory} landing page.

BUSINESS REQUIREMENTS:
- Business Category: ${formData.businessCategory}
- Recommended section priority: ${businessContext.layoutPriority.join(' → ')}
- Key conversion elements: ${businessContext.conversionElements.join(', ')}
- Primary CTA: ${businessContext.ctaFocus}

TARGET AUDIENCE: ${formData.targetAudience}
STYLE PREFERENCE: ${formData.stylePreference}

Generate layout in this EXACT JSON format:
{
  "sections": [
    {
      "type": "header|hero|features|testimonials|pricing|cta|footer|portfolio|services|about|contact",
      "order": 1,
      "variant": "variant name appropriate for ${formData.stylePreference} style",
      "props": {
        "emphasis": "high|medium|low",
        "layout": "centered|split|grid|carousel",
        "backgroundType": "solid|gradient|image|pattern"
      }
    }
  ],
  "hierarchy": ["ordered", "list", "of", "section", "types"]
}

LAYOUT REQUIREMENTS:
- Include 5-8 sections optimized for ${formData.businessCategory} conversion
- Follow recommended priority: ${businessContext.layoutPriority.join(' → ')}
- Ensure logical flow for ${formData.targetAudience}
- Match ${formData.stylePreference} aesthetic preferences
- Include appropriate conversion elements: ${businessContext.conversionElements.join(', ')}
`;
}

/**
 * Generate industry-specific styling prompt
 */
export function generateStylingPrompt(formData: LandingPageFormData): string {
  const industryContext = INDUSTRY_CONTEXTS[formData.industry as keyof typeof INDUSTRY_CONTEXTS];
  
  if (!industryContext) {
    throw new Error(`Unsupported industry: ${formData.industry}`);
  }

  return `
Generate styling rules for a ${formData.stylePreference} ${formData.industry} landing page.

INDUSTRY CONTEXT:
- Industry: ${formData.industry}
- Target emotions: ${industryContext.targetEmotions.join(', ')}
- Brand tone: ${industryContext.tone}

TARGET AUDIENCE: ${formData.targetAudience}
BUSINESS CATEGORY: ${formData.businessCategory}
STYLE PREFERENCE: ${formData.stylePreference}

Generate styling in this EXACT JSON format:
{
  "colorPalette": {
    "primary": "#RRGGBB",
    "secondary": "#RRGGBB",
    "accent": "#RRGGBB",
    "background": "#RRGGBB",
    "surface": "#RRGGBB",
    "text": {
      "primary": "#RRGGBB",
      "secondary": "#RRGGBB",
      "muted": "#RRGGBB"
    }
  },
  "typography": {
    "fontFamily": {
      "heading": "Font appropriate for ${formData.stylePreference} and ${formData.industry}",
      "body": "Readable font complementing heading"
    },
    "fontSizes": {
      "xs": "0.75rem",
      "sm": "0.875rem", 
      "base": "1rem",
      "lg": "1.125rem",
      "xl": "1.25rem",
      "2xl": "1.5rem",
      "3xl": "1.875rem",
      "4xl": "2.25rem"
    },
    "fontWeights": {
      "normal": "400",
      "medium": "500", 
      "semibold": "600",
      "bold": "700"
    }
  },
  "spacing": {
    "sections": "spacing between major sections",
    "components": "spacing between components", 
    "elements": "spacing between small elements"
  },
  "borderRadius": "border radius matching ${formData.stylePreference} style",
  "shadows": ["shadow values appropriate for ${formData.stylePreference}"]
}

COLOR REQUIREMENTS:
- ALL colors MUST be valid 6-digit hex codes in format #RRGGBB (e.g., #3B82F6, #FFFFFF, #000000)
- NO comments, descriptions, or additional text after hex codes
- Colors must evoke ${industryContext.targetEmotions.join(' and ')}
- Primary color should reflect ${formData.industry} industry standards
- Ensure WCAG AA contrast ratios (4.5:1 minimum) for text colors
- Match ${formData.stylePreference} aesthetic
- Consider ${formData.targetAudience} preferences
- Background and surface colors should be light for readability
- Text colors should provide sufficient contrast against backgrounds

CRITICAL: Each color value must be EXACTLY in format "#RRGGBB" with no additional text or comments.
`;
}

/**
 * Generate industry-specific image prompts
 */
export function generateImagePrompt(formData: LandingPageFormData): string {
  const industryContext = INDUSTRY_CONTEXTS[formData.industry as keyof typeof INDUSTRY_CONTEXTS];
  
  if (!industryContext) {
    throw new Error(`Unsupported industry: ${formData.industry}`);
  }

  return `
Generate image prompts for a ${formData.industry} ${formData.businessCategory} landing page.

INDUSTRY CONTEXT:
- Industry: ${formData.industry}
- Visual style: ${industryContext.tone}
- Target emotions: ${industryContext.targetEmotions.join(', ')}

TARGET AUDIENCE: ${formData.targetAudience}
STYLE PREFERENCE: ${formData.stylePreference}

Generate image prompts in this EXACT JSON format:
{
  "hero": "Detailed prompt for hero image that evokes ${industryContext.targetEmotions[0]} and represents ${formData.industry}",
  "features": [
    "Feature image prompt 1 showing ${formData.industry} benefits",
    "Feature image prompt 2 relevant to ${formData.targetAudience}",
    "Feature image prompt 3 matching ${formData.stylePreference} aesthetic"
  ],
  "testimonials": [
    "Professional person from ${formData.industry} industry, diverse representation",
    "Happy customer relevant to ${formData.targetAudience}, authentic setting"
  ],
  "background": "Subtle background pattern or texture matching ${formData.stylePreference} and ${formData.industry} aesthetic"
}

IMAGE REQUIREMENTS:
- Hero image must be compelling and industry-specific
- All images should evoke ${industryContext.targetEmotions.join(' and ')}
- Match ${formData.stylePreference} visual style
- Represent diverse, professional people
- Avoid stock photo clichés
- Ensure images appeal to ${formData.targetAudience}
`;
}
