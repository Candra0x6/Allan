import { GoogleGenerativeAI } from '@google/generative-ai';
import { 
  LandingPageFormData, 
  AIGeneratedContent, 
  CopywritingContent,
  LayoutStructure,
  StylingRules,
  ImagePrompts,
  HTMLGenerationResult,
  APIError 
} from './types';
import {
  generateCopywritingPrompt,
  generateLayoutPrompt,
  generateStylingPrompt,
  generateImagePrompt
} from './prompts';
import {
  validateCopywriting,
  validateLayout,
  validateStyling,
  validateImagePrompts,
  ValidationResult
} from './validation';

// Initialize Gemini AI client
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || '');

// Model configurations
const TEXT_MODEL = 'gemini-2.5-flash';
const IMAGE_MODEL = 'gemini-2.5-flash-image-preview';

/**
 * Main service class for Gemini API integration
 * Handles all AI generation tasks for the landing page builder
 */
export class GeminiService {
  private textModel;
  private imageModel;

  constructor() {
    this.textModel = genAI.getGenerativeModel({ model: TEXT_MODEL });
    this.imageModel = genAI.getGenerativeModel({ model: IMAGE_MODEL });
  }

  /**
   * Generate complete landing page content based on user input
   * @param formData User's form input data
   * @returns Complete AI-generated content for the landing page
   */
  async generateLandingPage(formData: LandingPageFormData): Promise<AIGeneratedContent> {
    try {
      // Generate all content in parallel for better performance
      const [copywriting, layout, styling, images] = await Promise.all([
        this.generateCopywriting(formData),
        this.generateLayoutStructure(formData),
        this.generateStylingRules(formData),
        this.generateImagePrompts(formData)
      ]);

      return {
        copywriting,
        layout,
        styling,
        images
      };
    } catch (error) {
      throw this.handleError(error, 'Failed to generate landing page content');
    }
  }

  /**
   * Generate copywriting content (headlines, descriptions, CTAs)
   * @param formData User's form input data
   * @returns Generated copywriting content
   */
  async generateCopywriting(formData: LandingPageFormData): Promise<CopywritingContent> {
    const prompt = generateCopywritingPrompt(formData);
    
    try {
      const result = await this.textModel.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      
      const parsedContent = this.parseCopywritingResponse(text);
      const validation = validateCopywriting(parsedContent, formData);
      
      // Validate the generated content
      // const validation = validateCopywriting(parsedContent, formData);
      this.logValidationResults('Copywriting', validation, formData);
      
      if (!parsedContent) {
        // Use fallback content if validation fails
        return this.getFallbackCopywriting();
      }
      
      return parsedContent;
    } catch (error) {
      throw this.handleError(error, 'Failed to generate copywriting content');
    }
  }

  /**
   * Generate layout structure for the landing page
   * @param formData User's form input data
   * @returns Generated layout structure
   */
    async generateLayoutStructure(formData: LandingPageFormData): Promise<LayoutStructure> {
    const prompt = generateLayoutPrompt(formData);
    
    try {
      const result = await this.textModel.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      
      const parsedLayout = this.parseLayoutResponse(text);
      
      // Validate the generated layout
      const validation = validateLayout(parsedLayout, formData);
      this.logValidationResults('Layout', validation, formData);
      
      if (!validation.isValid) {
        return this.getFallbackLayout();
      }
      
      return parsedLayout;
    } catch (error) {
      throw this.handleError(error, 'Failed to generate layout structure');
    }
  }

  /**
   * Generate styling rules (colors, typography, spacing)
   * @param formData User's form input data
   * @returns Generated styling rules
   */
  async generateStylingRules(formData: LandingPageFormData): Promise<StylingRules> {
    const prompt = generateStylingPrompt(formData);
    
    try {
      const result = await this.textModel.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      
      const parsedStyling = this.parseStylingResponse(text);
      
      // Validate the generated styling
      const validation = validateStyling(parsedStyling, formData);
      this.logValidationResults('Styling', validation, formData);
      
      if (!validation.isValid) {
        return this.getFallbackStyling();
      }
      
      return parsedStyling;
    } catch (error) {
      throw this.handleError(error, 'Failed to generate styling rules');
    }
  }

  /**
   * Generate image prompts for AI image generation
   * @param formData User's form input data
   * @returns Generated image prompts
   */
  async generateImagePrompts(formData: LandingPageFormData): Promise<ImagePrompts> {
    const prompt = generateImagePrompt(formData);
    
    try {
      const result = await this.imageModel.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      
      const parsedImages = this.parseImageResponse(text);
      
      // Validate the generated image prompts
      const validation = validateImagePrompts(parsedImages, formData);
      this.logValidationResults('Image Prompts', validation, formData);
      
      if (!validation.isValid) {
        return this.getFallbackImages();
      }
      
      return parsedImages;
    } catch (error) {
      throw this.handleError(error, 'Failed to generate image prompts');
    }
  }

  /**
   * Generate complete HTML and CSS for the landing page
   * @param formData User's form input data
   * @returns Complete HTML and CSS code with metadata
   */
  async generateCompleteHTML(formData: LandingPageFormData): Promise<HTMLGenerationResult> {
    try {
      // First generate the structured content
      const aiContent = await this.generateLandingPage(formData);
      
      // Generate HTML structure
      const html = await this.generateHTMLStructure(formData, aiContent);
      
      // Generate CSS styling
      const css = await this.generateCSSStyles(formData, aiContent);
      
      return {
        html,
        css,
        metadata: {
          generatedAt: new Date().toISOString(),
          formData,
          sections: aiContent.layout.hierarchy
        }
      };
    } catch (error) {
      throw this.handleError(error, 'Failed to generate complete HTML/CSS');
    }
  }

  /**
   * Generate HTML structure based on AI content
   * @param formData User's form input data
   * @param aiContent Generated AI content
   * @returns Complete HTML string
   */
  private async generateHTMLStructure(formData: LandingPageFormData, aiContent: AIGeneratedContent): Promise<string> {
    const prompt = this.createHTMLPrompt(formData, aiContent);
    
    try {
      const result = await this.textModel.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      
      // Extract HTML from response
      const htmlMatch = text.match(/```html\n([\s\S]*?)\n```/) || text.match(/<html[\s\S]*<\/html>/);
      if (htmlMatch) {
        return htmlMatch[1] || htmlMatch[0];
      }
      
      // If no HTML tags found, assume the entire response is HTML
      return text.trim();
    } catch (error) {
      throw this.handleError(error, 'Failed to generate HTML structure');
    }
  }

  /**
   * Generate CSS styles based on AI content
   * @param formData User's form input data
   * @param aiContent Generated AI content
   * @returns Complete CSS string
   */
  private async generateCSSStyles(formData: LandingPageFormData, aiContent: AIGeneratedContent): Promise<string> {
    const prompt = this.createCSSPrompt(formData, aiContent);
    
    try {
      const result = await this.textModel.generateContent(prompt);
      const response = await result.response;
      const text = response.text();
      
      // Extract CSS from response
      const cssMatch = text.match(/```css\n([\s\S]*?)\n```/);
      if (cssMatch) {
        return cssMatch[1];
      }
      
      // If no CSS code blocks found, assume the entire response is CSS
      return text.trim();
    } catch (error) {
      throw this.handleError(error, 'Failed to generate CSS styles');
    }
  }

  /**
   * Create HTML generation prompt
   */
  private createHTMLPrompt(formData: LandingPageFormData, aiContent: AIGeneratedContent): string {
    return `
Generate a complete, modern, and responsive HTML landing page for a ${formData.industry} business in the ${formData.businessCategory} category, targeting ${formData.targetAudience} with a ${formData.stylePreference} style.

Use the following content and structure:

COPYWRITING:
- Headline: ${aiContent.copywriting.headline}
- Subheadline: ${aiContent.copywriting.subheadline}
- Hero Description: ${aiContent.copywriting.heroDescription}
- Features: ${JSON.stringify(aiContent.copywriting.features, null, 2)}
- Testimonials: ${JSON.stringify(aiContent.copywriting.testimonials, null, 2)}
- CTA Text: ${aiContent.copywriting.ctaText}
- Footer Text: ${aiContent.copywriting.footerText}

LAYOUT STRUCTURE:
${JSON.stringify(aiContent.layout, null, 2)}

COLOR PALETTE:
${JSON.stringify(aiContent.styling.colorPalette, null, 2)}

REQUIREMENTS:
1. Create a complete HTML5 document with proper DOCTYPE and meta tags
2. Include responsive viewport meta tag
3. Use semantic HTML5 elements (header, nav, main, section, article, footer)
4. Structure the page according to the layout hierarchy: ${aiContent.layout.hierarchy.join(' -> ')}
5. Include proper accessibility attributes (alt text, ARIA labels, etc.)
6. Add CSS classes for styling (use descriptive class names)
7. Include placeholder images with proper alt text
8. Make the page mobile-first responsive
9. Add proper form elements for CTAs
10. Include Font Awesome icons for features (use CDN link)
11. Use Google Fonts for typography
12. Ensure the HTML is clean, well-formatted, and production-ready

Generate ONLY the HTML code without any explanations. The HTML should be complete and ready to use.
`;
  }

  /**
   * Create CSS generation prompt
   */
  private createCSSPrompt(formData: LandingPageFormData, aiContent: AIGeneratedContent): string {
    return `
Generate stunning, modern CSS styles for a ${formData.industry} landing page with a ${formData.stylePreference} design aesthetic that converts visitors into customers.

DESIGN SPECIFICATIONS:

COLOR PALETTE:
- Primary: ${aiContent.styling.colorPalette.primary}
- Secondary: ${aiContent.styling.colorPalette.secondary}
- Accent: ${aiContent.styling.colorPalette.accent}
- Background: ${aiContent.styling.colorPalette.background}
- Surface: ${aiContent.styling.colorPalette.surface}
- Text Primary: ${aiContent.styling.colorPalette.text.primary}
- Text Secondary: ${aiContent.styling.colorPalette.text.secondary}
- Text Muted: ${aiContent.styling.colorPalette.text.muted}

TYPOGRAPHY SYSTEM:
${JSON.stringify(aiContent.styling.typography, null, 2)}

SPACING SYSTEM:
${JSON.stringify(aiContent.styling.spacing, null, 2)}

LAYOUT SECTIONS TO STYLE:
${aiContent.layout.hierarchy.join(', ')}

ADVANCED DESIGN REQUIREMENTS:

🎨 VISUAL HIERARCHY & AESTHETICS:
1. Create a sophisticated visual hierarchy using typography scale, color contrast, and spacing
2. Implement the ${formData.stylePreference} aesthetic with modern design principles
3. Use advanced CSS techniques: backdrop-filter, clip-path, CSS masks, and custom gradients
4. Add subtle micro-interactions and delightful hover states
5. Create depth with layered shadows, gradients, and strategic use of transparency
6. Implement modern glass-morphism or neumorphism effects where appropriate

🚀 LAYOUT & COMPOSITION:
7. Use CSS Grid for complex layouts and Flexbox for component alignment
8. Create asymmetrical, dynamic layouts that break conventional grid patterns
9. Implement advanced responsive design with container queries and fluid typography
10. Add creative section dividers, geometric shapes, and decorative elements
11. Use CSS transforms and perspective for 3D effects and visual interest
12. Create flowing, organic layouts with CSS shapes and custom paths

✨ ANIMATIONS & INTERACTIONS:
13. Add smooth, performant animations using CSS transforms and opacity
14. Implement scroll-triggered animations with CSS @keyframes
15. Create engaging hover effects with scale, rotation, and color transitions
16. Add subtle parallax effects and smooth scrolling behavior
17. Implement loading states and progressive enhancement
18. Use CSS custom properties for dynamic color and size changes

🎯 CONVERSION OPTIMIZATION:
19. Design attention-grabbing CTA buttons with multiple states (hover, active, focus)
20. Create urgency and trust through strategic use of color psychology
21. Implement social proof styling for testimonials and reviews
22. Add visual cues and directional elements to guide user attention
23. Use contrast and whitespace to highlight important elements
24. Create mobile-first, thumb-friendly interactive elements

🔧 TECHNICAL EXCELLENCE:
25. Implement CSS custom properties (variables) for consistent theming
26. Use modern CSS features: clamp(), min(), max(), calc() for fluid design
27. Add proper focus management and accessibility states
28. Implement dark mode support with CSS custom properties
29. Use CSS logical properties for better internationalization
30. Optimize for performance with efficient selectors and minimal reflows

📱 RESPONSIVE MASTERY:
31. Create fluid, container-based responsive design
32. Implement advanced breakpoint strategies beyond standard mobile/desktop
33. Use CSS Grid areas for complex responsive layouts
34. Add touch-friendly interactions for mobile devices
35. Implement responsive typography with clamp() and viewport units

🎪 STYLE-SPECIFIC ENHANCEMENTS:
${this.getStyleSpecificRequirements(formData.stylePreference)}

TECHNICAL SPECIFICATIONS:
- Use CSS Grid and Flexbox for all layouts
- Implement CSS custom properties for all colors, spacing, and typography
- Add smooth transitions (0.2s-0.3s) for all interactive elements
- Use transform3d() for hardware acceleration
- Implement proper z-index layering system
- Add CSS-only loading animations and skeleton screens
- Use CSS logical properties (margin-inline, padding-block, etc.)
- Implement advanced CSS selectors and pseudo-elements
- Add print styles and reduced-motion preferences
- Use CSS containment for performance optimization

Generate ONLY the complete CSS code without explanations. The CSS should be production-ready, highly optimized, and create a stunning visual experience that converts visitors into customers.
`;
  }

  /**
   * Get style-specific CSS requirements
   */
  private getStyleSpecificRequirements(stylePreference: string): string {
    const styleRequirements: Record<string, string> = {
      minimalist: `
- Use generous whitespace and clean lines
- Implement subtle shadows and minimal color palette
- Add elegant typography with perfect letter-spacing
- Create zen-like balance with asymmetrical layouts
- Use CSS Grid for precise, minimal compositions`,
      
      bold: `
- Use high contrast colors and dramatic typography
- Implement strong geometric shapes and patterns
- Add bold gradients and vibrant accent colors
- Create impactful hover effects with scale transforms
- Use large, attention-grabbing elements and strong visual hierarchy`,
      
      modern: `
- Implement glass-morphism and backdrop-filter effects
- Use CSS Grid for complex, magazine-style layouts
- Add subtle animations and micro-interactions
- Create depth with layered shadows and gradients
- Use modern CSS features like clip-path and CSS masks`,
      
      playful: `
- Add bouncy animations and fun hover effects
- Use bright colors and organic, rounded shapes
- Implement creative CSS transforms and rotations
- Add whimsical illustrations and decorative elements
- Create joyful interactions with scale and color changes`,
      
      elegant: `
- Use sophisticated typography and refined spacing
- Implement subtle gradients and premium color palettes
- Add luxurious hover effects and smooth transitions
- Create timeless layouts with classical proportions
- Use elegant shadows and refined border treatments`
    };

    return styleRequirements[stylePreference] || styleRequirements.modern;
  }


  /**
   * Parse copywriting response from AI
   */
  private parseCopywritingResponse(text: string): CopywritingContent {
    try {
      // Extract JSON from response text
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        throw new Error('No JSON found in response');
      }
      
      const parsed = JSON.parse(jsonMatch[0]);
      
      // Validate required fields
      if (!parsed.headline || !parsed.subheadline || !parsed.heroDescription) {
        throw new Error('Missing required copywriting fields');
      }
      
      return parsed as CopywritingContent;
    } catch (error) {
      // Fallback content if parsing fails
      return this.getFallbackCopywriting();
    }
  }

  /**
   * Parse layout response from AI
   */
  private parseLayoutResponse(text: string): LayoutStructure {
    try {
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        throw new Error('No JSON found in response');
      }
      
      const parsed = JSON.parse(jsonMatch[0]);
      return parsed as LayoutStructure;
    } catch (error) {
      return this.getFallbackLayout();
    }
  }

  /**
   * Parse styling response from AI
   */
  private parseStylingResponse(text: string): StylingRules {
    try {
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        throw new Error('No JSON found in response');
      }
      
      const parsed = JSON.parse(jsonMatch[0]);
      
      // Fix any invalid hex colors
      const fixedStyling = this.fixHexColors(parsed);
      
      return fixedStyling as StylingRules;
    } catch (error) {
      console.error('Failed to parse styling response:', error);
      return this.getFallbackStyling();
    }
  }

  /**
   * Fix invalid hex colors in styling rules
   */
  private fixHexColors(styling: any): any {
    const isValidHex = (color: string): boolean => {
      return /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/.test(color);
    };

    const extractHexFromString = (colorString: string): string => {
      // Try to extract hex color from string with comments
      const hexMatch = colorString.match(/#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})/);
      return hexMatch ? hexMatch[0] : '';
    };

    const getDefaultColor = (colorType: string): string => {
      const defaults: Record<string, string> = {
        primary: '#3B82F6',
        secondary: '#1E40AF', 
        accent: '#F59E0B',
        background: '#FFFFFF',
        surface: '#F8FAFC',
        'text.primary': '#1F2937',
        'text.secondary': '#6B7280',
        'text.muted': '#9CA3AF'
      };
      return defaults[colorType] || '#000000';
    };

    if (styling.colorPalette) {
      // Fix main colors
      const colorKeys = ['primary', 'secondary', 'accent', 'background', 'surface'];
      colorKeys.forEach(key => {
        if (styling.colorPalette[key]) {
          const colorValue = styling.colorPalette[key];
          if (typeof colorValue === 'string') {
            if (!isValidHex(colorValue)) {
              // Try to extract hex from string
              const extractedHex = extractHexFromString(colorValue);
              if (extractedHex && isValidHex(extractedHex)) {
                styling.colorPalette[key] = extractedHex;
              } else {
                // Use default color
                styling.colorPalette[key] = getDefaultColor(key);
                console.warn(`Invalid hex color for ${key}: ${colorValue}, using default: ${styling.colorPalette[key]}`);
              }
            }
          } else {
            styling.colorPalette[key] = getDefaultColor(key);
          }
        } else {
          styling.colorPalette[key] = getDefaultColor(key);
        }
      });

      // Fix text colors
      if (styling.colorPalette.text) {
        const textKeys = ['primary', 'secondary', 'muted'];
        textKeys.forEach(key => {
          if (styling.colorPalette.text[key]) {
            const colorValue = styling.colorPalette.text[key];
            if (typeof colorValue === 'string') {
              if (!isValidHex(colorValue)) {
                // Try to extract hex from string
                const extractedHex = extractHexFromString(colorValue);
                if (extractedHex && isValidHex(extractedHex)) {
                  styling.colorPalette.text[key] = extractedHex;
                } else {
                  // Use default color
                  styling.colorPalette.text[key] = getDefaultColor(`text.${key}`);
                  console.warn(`Invalid hex color for text.${key}: ${colorValue}, using default: ${styling.colorPalette.text[key]}`);
                }
              }
            } else {
              styling.colorPalette.text[key] = getDefaultColor(`text.${key}`);
            }
          } else {
            styling.colorPalette.text[key] = getDefaultColor(`text.${key}`);
          }
        });
      } else {
        // Create text colors if missing
        styling.colorPalette.text = {
          primary: getDefaultColor('text.primary'),
          secondary: getDefaultColor('text.secondary'),
          muted: getDefaultColor('text.muted')
        };
      }
    }

    return styling;
  }

  /**
   * Parse image response from AI
   */
  private parseImageResponse(text: string): ImagePrompts {
    try {
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (!jsonMatch) {
        throw new Error('No JSON found in response');
      }
      
      const parsed = JSON.parse(jsonMatch[0]);
      return parsed as ImagePrompts;
    } catch (error) {
      return this.getFallbackImages();
    }
  }

  /**
   * Handle API errors with proper error formatting and enhanced logging
   */
  private handleError(error: any, message: string): APIError {
    const timestamp = new Date().toISOString();
    const errorDetails = {
      timestamp,
      message,
      originalError: error.message || 'Unknown error',
      code: error.code || 'UNKNOWN_ERROR',
      stack: error.stack,
      apiModel: error.model || 'unknown'
    };

    // Enhanced error logging
    console.error(`[${timestamp}] Gemini API Error: ${message}`, errorDetails);
    
    // Log specific error types for monitoring
    if (error.code === 'RATE_LIMIT_EXCEEDED') {
      console.warn('Rate limit exceeded - consider implementing retry logic');
    } else if (error.code === 'INVALID_API_KEY') {
      console.error('Invalid API key - check environment configuration');
    } else if (error.code === 'QUOTA_EXCEEDED') {
      console.error('API quota exceeded - check billing and usage');
    }
    
    return {
      message,
      code: error.code || 'UNKNOWN_ERROR',
      details: error.message || 'An unexpected error occurred'
    };
  }

  /**
   * Log validation results for monitoring and improvement
   */
  private logValidationResults(
    contentType: string, 
    validation: ValidationResult, 
    formData: LandingPageFormData
  ): void {
    const timestamp = new Date().toISOString();
    
    if (!validation.isValid) {
      console.error(`[${timestamp}] ${contentType} validation failed for ${formData.industry}/${formData.businessCategory}:`, {
        errors: validation.errors,
        formData: {
          industry: formData.industry,
          businessCategory: formData.businessCategory,
          stylePreference: formData.stylePreference
        }
      });
    }
    
    if (validation.warnings.length > 0) {
      console.warn(`[${timestamp}] ${contentType} validation warnings for ${formData.industry}/${formData.businessCategory}:`, {
        warnings: validation.warnings,
        formData: {
          industry: formData.industry,
          businessCategory: formData.businessCategory,
          stylePreference: formData.stylePreference
        }
      });
    }
  }

  /**
   * Fallback copywriting content
   */
  private getFallbackCopywriting(): CopywritingContent {
    return {
      headline: "Transform Your Business Today",
      subheadline: "Discover innovative solutions tailored to your needs",
      heroDescription: "Join thousands of satisfied customers who have revolutionized their business with our cutting-edge platform.",
      features: [
        {
          title: "Easy Integration",
          description: "Seamlessly integrate with your existing workflow in minutes",
          icon: "integration"
        },
        {
          title: "24/7 Support",
          description: "Get help whenever you need it with our dedicated support team",
          icon: "support"
        },
        {
          title: "Secure & Reliable",
          description: "Enterprise-grade security with 99.9% uptime guarantee",
          icon: "security"
        }
      ],
      testimonials: [
        {
          name: "Sarah Johnson",
          role: "CEO",
          company: "TechCorp",
          content: "This platform has completely transformed how we operate. Highly recommended!",
          rating: 5
        },
        {
          name: "Michael Chen",
          role: "Marketing Director",
          company: "GrowthCo",
          content: "The results speak for themselves. Our efficiency increased by 300%.",
          rating: 5
        }
      ],
      ctaText: "Get Started Now",
      footerText: "Join thousands of satisfied customers worldwide"
    };
  }

  /**
   * Fallback layout structure
   */
  private getFallbackLayout(): LayoutStructure {
    return {
      sections: [
        { type: 'header', order: 1, variant: 'simple', props: {} },
        { type: 'hero', order: 2, variant: 'centered', props: {} },
        { type: 'features', order: 3, variant: 'grid', props: {} },
        { type: 'testimonials', order: 4, variant: 'carousel', props: {} },
        { type: 'cta', order: 5, variant: 'centered', props: {} },
        { type: 'footer', order: 6, variant: 'simple', props: {} }
      ],
      hierarchy: ['header', 'hero', 'features', 'testimonials', 'cta', 'footer']
    };
  }

  /**
   * Fallback styling rules
   */
  private getFallbackStyling(): StylingRules {
    return {
      colorPalette: {
        primary: '#3B82F6',
        secondary: '#1E40AF',
        accent: '#F59E0B',
        background: '#FFFFFF',
        surface: '#F8FAFC',
        text: {
          primary: '#1F2937',
          secondary: '#6B7280',
          muted: '#9CA3AF'
        }
      },
      typography: {
        fontFamily: {
          heading: 'Inter',
          body: 'Inter'
        },
        fontSizes: {
          xs: '0.75rem',
          sm: '0.875rem',
          base: '1rem',
          lg: '1.125rem',
          xl: '1.25rem',
          '2xl': '1.5rem',
          '3xl': '1.875rem',
          '4xl': '2.25rem'
        },
        fontWeights: {
          normal: '400',
          medium: '500',
          semibold: '600',
          bold: '700'
        }
      },
      spacing: {
        sections: '4rem',
        components: '2rem',
        elements: '1rem'
      },
      borderRadius: '0.5rem',
      shadows: ['0 1px 3px 0 rgb(0 0 0 / 0.1)', '0 4px 6px -1px rgb(0 0 0 / 0.1)']
    };
  }

  /**
   * Fallback image prompts
   */
  private getFallbackImages(): ImagePrompts {
    return {
      hero: "Professional business team collaborating in modern office environment, bright and optimistic",
      features: [
        "Clean, modern interface on laptop screen showing dashboard",
        "Happy customer service representative with headset",
        "Secure lock icon with digital security elements"
      ],
      testimonials: [
        "Professional businesswoman smiling confidently",
        "Successful businessman in modern office setting"
      ],
      background: "Subtle geometric pattern in light colors, modern and clean"
    };
  }
}

// Export singleton instance
export const geminiService = new GeminiService();
