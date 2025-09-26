import { 
  CopywritingContent, 
  LayoutStructure, 
  StylingRules, 
  ImagePrompts,
  LandingPageFormData 
} from './types';

/**
 * Content validation schemas and functions
 * Ensures AI-generated content meets quality standards
 */

// Validation error types
export interface ValidationError {
  field: string;
  message: string;
  severity: 'error' | 'warning';
}

export interface ValidationResult {
  isValid: boolean;
  errors: ValidationError[];
  warnings: ValidationError[];
}

/**
 * Validate copywriting content quality and format
 */
export function validateCopywriting(content: CopywritingContent, formData: LandingPageFormData): ValidationResult {
  const errors: ValidationError[] = [];
  const warnings: ValidationError[] = [];

  // Headline validation
  if (!content.headline || content.headline.trim().length === 0) {
    errors.push({
      field: 'headline',
      message: 'Headline is required',
      severity: 'error'
    });
  } else if (content.headline.length > 60) {
    errors.push({
      field: 'headline',
      message: 'Headline exceeds 60 character limit',
      severity: 'error'
    });
  } else if (content.headline.length < 10) {
    warnings.push({
      field: 'headline',
      message: 'Headline may be too short for impact',
      severity: 'warning'
    });
  }

  // Subheadline validation
  if (!content.subheadline || content.subheadline.trim().length === 0) {
    errors.push({
      field: 'subheadline',
      message: 'Subheadline is required',
      severity: 'error'
    });
  } else if (content.subheadline.length > 120) {
    errors.push({
      field: 'subheadline',
      message: 'Subheadline exceeds 120 character limit',
      severity: 'error'
    });
  }

  // Hero description validation
  if (!content.heroDescription || content.heroDescription.trim().length === 0) {
    errors.push({
      field: 'heroDescription',
      message: 'Hero description is required',
      severity: 'error'
    });
  } else if (content.heroDescription.length > 200) {
    errors.push({
      field: 'heroDescription',
      message: 'Hero description exceeds 200 character limit',
      severity: 'error'
    });
  }

  // Features validation
  if (!content.features || content.features.length === 0) {
    errors.push({
      field: 'features',
      message: 'At least one feature is required',
      severity: 'error'
    });
  } else {
    if (content.features.length < 3) {
      warnings.push({
        field: 'features',
        message: 'Consider adding more features for better conversion',
        severity: 'warning'
      });
    }

    content.features.forEach((feature, index) => {
      if (!feature.title || feature.title.trim().length === 0) {
        errors.push({
          field: `features[${index}].title`,
          message: 'Feature title is required',
          severity: 'error'
        });
      }

      if (!feature.description || feature.description.trim().length === 0) {
        errors.push({
          field: `features[${index}].description`,
          message: 'Feature description is required',
          severity: 'error'
        });
      } else if (feature.description.length > 150) {
        errors.push({
          field: `features[${index}].description`,
          message: 'Feature description exceeds 150 character limit',
          severity: 'error'
        });
      }

      if (!feature.icon || feature.icon.trim().length === 0) {
        warnings.push({
          field: `features[${index}].icon`,
          message: 'Feature icon is missing',
          severity: 'warning'
        });
      }
    });
  }

  // Testimonials validation
  if (!content.testimonials || content.testimonials.length === 0) {
    warnings.push({
      field: 'testimonials',
      message: 'Testimonials help build trust and credibility',
      severity: 'warning'
    });
  } else {
    content.testimonials.forEach((testimonial, index) => {
      if (!testimonial.name || testimonial.name.trim().length === 0) {
        errors.push({
          field: `testimonials[${index}].name`,
          message: 'Testimonial name is required',
          severity: 'error'
        });
      }

      if (!testimonial.content || testimonial.content.trim().length === 0) {
        errors.push({
          field: `testimonials[${index}].content`,
          message: 'Testimonial content is required',
          severity: 'error'
        });
      } else if (testimonial.content.length > 200) {
        errors.push({
          field: `testimonials[${index}].content`,
          message: 'Testimonial content exceeds 200 character limit',
          severity: 'error'
        });
      }

      if (!testimonial.rating || testimonial.rating < 1 || testimonial.rating > 5) {
        errors.push({
          field: `testimonials[${index}].rating`,
          message: 'Testimonial rating must be between 1 and 5',
          severity: 'error'
        });
      }
    });
  }

  // CTA validation
  if (!content.ctaText || content.ctaText.trim().length === 0) {
    errors.push({
      field: 'ctaText',
      message: 'CTA text is required',
      severity: 'error'
    });
  } else if (content.ctaText.length > 30) {
    errors.push({
      field: 'ctaText',
      message: 'CTA text exceeds 30 character limit',
      severity: 'error'
    });
  }

  // Industry-specific validation
  validateIndustryRelevance(content, formData, errors, warnings);

  return {
    isValid: errors.length === 0,
    errors,
    warnings
  };
}

/**
 * Validate layout structure
 */
export function validateLayout(layout: LayoutStructure, formData: LandingPageFormData): ValidationResult {
  const errors: ValidationError[] = [];
  const warnings: ValidationError[] = [];

  // Sections validation
  if (!layout.sections || layout.sections.length === 0) {
    errors.push({
      field: 'sections',
      message: 'At least one section is required',
      severity: 'error'
    });
  } else {
    // Check for required sections
    const sectionTypes = layout.sections.map(s => s.type);
    const requiredSections = ['header', 'hero', 'cta', 'footer'];
    
    requiredSections.forEach(required => {
      if (!sectionTypes.includes(required as any)) {
        errors.push({
          field: 'sections',
          message: `Required section '${required}' is missing`,
          severity: 'error'
        });
      }
    });

    // Validate section order
    const orders = layout.sections.map(s => s.order);
    const uniqueOrders = new Set(orders);
    if (orders.length !== uniqueOrders.size) {
      errors.push({
        field: 'sections',
        message: 'Section orders must be unique',
        severity: 'error'
      });
    }

    // Check for optimal section count
    if (layout.sections.length < 5) {
      warnings.push({
        field: 'sections',
        message: 'Consider adding more sections for better conversion',
        severity: 'warning'
      });
    } else if (layout.sections.length > 8) {
      warnings.push({
        field: 'sections',
        message: 'Too many sections may overwhelm users',
        severity: 'warning'
      });
    }

    // Validate individual sections
    layout.sections.forEach((section, index) => {
      if (!section.type) {
        errors.push({
          field: `sections[${index}].type`,
          message: 'Section type is required',
          severity: 'error'
        });
      }

      if (!section.variant) {
        warnings.push({
          field: `sections[${index}].variant`,
          message: 'Section variant should be specified',
          severity: 'warning'
        });
      }

      if (typeof section.order !== 'number' || section.order < 1) {
        errors.push({
          field: `sections[${index}].order`,
          message: 'Section order must be a positive number',
          severity: 'error'
        });
      }
    });
  }

  // Hierarchy validation
  if (!layout.hierarchy || layout.hierarchy.length === 0) {
    errors.push({
      field: 'hierarchy',
      message: 'Layout hierarchy is required',
      severity: 'error'
    });
  } else if (layout.sections && layout.hierarchy.length !== layout.sections.length) {
    errors.push({
      field: 'hierarchy',
      message: 'Hierarchy must match sections count',
      severity: 'error'
    });
  }

  return {
    isValid: errors.length === 0,
    errors,
    warnings
  };
}

/**
 * Validate styling rules
 */
export function validateStyling(styling: StylingRules, formData: LandingPageFormData): ValidationResult {
  const errors: ValidationError[] = [];
  const warnings: ValidationError[] = [];

  // Color palette validation
  if (!styling.colorPalette) {
    errors.push({
      field: 'colorPalette',
      message: 'Color palette is required',
      severity: 'error'
    });
  } else {
    const requiredColors = ['primary', 'secondary', 'accent', 'background', 'surface'];
    requiredColors.forEach(color => {
      const colorValue = styling.colorPalette[color as keyof typeof styling.colorPalette];
      if (!colorValue) {
        errors.push({
          field: `colorPalette.${color}`,
          message: `${color} color is required`,
          severity: 'error'
        });
      } else if (!isValidHexColor(colorValue as string)) {
        errors.push({
          field: `colorPalette.${color}`,
          message: `${color} must be a valid hex color`,
          severity: 'error'
        });
      }
    });

    // Text colors validation
    if (!styling.colorPalette.text) {
      errors.push({
        field: 'colorPalette.text',
        message: 'Text colors are required',
        severity: 'error'
      });
    } else {
      const textColors = ['primary', 'secondary', 'muted'];
      textColors.forEach(textColor => {
        const colorValue = styling.colorPalette.text[textColor as keyof typeof styling.colorPalette.text];
        if (!colorValue) {
          errors.push({
            field: `colorPalette.text.${textColor}`,
            message: `Text ${textColor} color is required`,
            severity: 'error'
          });
        } else if (!isValidHexColor(colorValue)) {
          errors.push({
            field: `colorPalette.text.${textColor}`,
            message: `Text ${textColor} must be a valid hex color`,
            severity: 'error'
          });
        }
      });
    }

    // Contrast validation
    validateColorContrast(styling.colorPalette, errors, warnings);
  }

  // Typography validation
  if (!styling.typography) {
    errors.push({
      field: 'typography',
      message: 'Typography rules are required',
      severity: 'error'
    });
  } else {
    if (!styling.typography.fontFamily?.heading) {
      errors.push({
        field: 'typography.fontFamily.heading',
        message: 'Heading font family is required',
        severity: 'error'
      });
    }

    if (!styling.typography.fontFamily?.body) {
      errors.push({
        field: 'typography.fontFamily.body',
        message: 'Body font family is required',
        severity: 'error'
      });
    }
  }

  return {
    isValid: errors.length === 0,
    errors,
    warnings
  };
}

/**
 * Validate image prompts
 */
export function validateImagePrompts(images: ImagePrompts, formData: LandingPageFormData): ValidationResult {
  const errors: ValidationError[] = [];
  const warnings: ValidationError[] = [];

  // Hero image validation
  if (!images.hero || images.hero.trim().length === 0) {
    errors.push({
      field: 'hero',
      message: 'Hero image prompt is required',
      severity: 'error'
    });
  } else if (images.hero.length < 20) {
    warnings.push({
      field: 'hero',
      message: 'Hero image prompt may be too short for detailed generation',
      severity: 'warning'
    });
  }

  // Features images validation
  if (!images.features || images.features.length === 0) {
    warnings.push({
      field: 'features',
      message: 'Feature images help illustrate benefits',
      severity: 'warning'
    });
  } else {
    images.features.forEach((prompt, index) => {
      if (!prompt || prompt.trim().length === 0) {
        warnings.push({
          field: `features[${index}]`,
          message: 'Feature image prompt is empty',
          severity: 'warning'
        });
      }
    });
  }

  // Background validation
  if (!images.background || images.background.trim().length === 0) {
    warnings.push({
      field: 'background',
      message: 'Background image prompt helps create cohesive design',
      severity: 'warning'
    });
  }

  return {
    isValid: errors.length === 0,
    errors,
    warnings
  };
}

/**
 * Validate industry relevance in content
 */
function validateIndustryRelevance(
  content: CopywritingContent, 
  formData: LandingPageFormData, 
  errors: ValidationError[], 
  warnings: ValidationError[]
): void {
  const industryKeywords = getIndustryKeywords(formData.industry);
  
  // Check if headline contains industry-relevant terms
  const headlineWords = content.headline.toLowerCase().split(' ');
  const hasIndustryRelevance = industryKeywords.some(keyword => 
    headlineWords.some(word => word.includes(keyword.toLowerCase()))
  );

  if (!hasIndustryRelevance) {
    warnings.push({
      field: 'headline',
      message: `Consider including ${formData.industry}-specific terminology`,
      severity: 'warning'
    });
  }

  // Validate tone appropriateness
  const inappropriateWords = getInappropriateWords(formData.industry);
  const allText = [
    content.headline,
    content.subheadline,
    content.heroDescription,
    ...content.features.map(f => f.title + ' ' + f.description),
    ...content.testimonials.map(t => t.content)
  ].join(' ').toLowerCase();

  inappropriateWords.forEach(word => {
    if (allText.includes(word.toLowerCase())) {
      warnings.push({
        field: 'tone',
        message: `Word "${word}" may not be appropriate for ${formData.industry} industry`,
        severity: 'warning'
      });
    }
  });
}

/**
 * Validate color contrast for accessibility
 */
function validateColorContrast(
  colorPalette: any, 
  errors: ValidationError[], 
  warnings: ValidationError[]
): void {
  // Simplified contrast validation (in real implementation, use a proper contrast calculation library)
  const lightColors = ['#ffffff', '#f8f9fa', '#e9ecef', '#dee2e6'];
  const darkColors = ['#000000', '#212529', '#343a40', '#495057'];

  // Check if background and text have sufficient contrast
  if (colorPalette.background && colorPalette.text?.primary) {
    const bgIsLight = lightColors.some(color => 
      colorPalette.background.toLowerCase().includes(color.substring(1))
    );
    const textIsLight = lightColors.some(color => 
      colorPalette.text.primary.toLowerCase().includes(color.substring(1))
    );

    if (bgIsLight === textIsLight) {
      warnings.push({
        field: 'colorPalette.contrast',
        message: 'Background and text colors may not have sufficient contrast',
        severity: 'warning'
      });
    }
  }
}

/**
 * Helper functions
 */
function isValidHexColor(color: string): boolean {
  return /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/.test(color);
}

function getIndustryKeywords(industry: string): string[] {
  const keywordMap: Record<string, string[]> = {
    fashion: ['style', 'design', 'trendy', 'fashion', 'boutique', 'collection'],
    tech: ['technology', 'innovation', 'digital', 'software', 'solution', 'platform'],
    healthcare: ['health', 'medical', 'care', 'treatment', 'wellness', 'professional'],
    education: ['learning', 'education', 'course', 'skill', 'knowledge', 'training'],
    'real-estate': ['property', 'home', 'investment', 'location', 'real estate'],
    finance: ['financial', 'investment', 'money', 'wealth', 'secure', 'growth'],
    food: ['food', 'restaurant', 'cuisine', 'fresh', 'delicious', 'quality'],
    travel: ['travel', 'vacation', 'destination', 'adventure', 'explore', 'journey'],
    fitness: ['fitness', 'health', 'workout', 'training', 'strength', 'wellness'],
    consulting: ['consulting', 'expertise', 'strategy', 'business', 'professional', 'results']
  };

  return keywordMap[industry] || [];
}

function getInappropriateWords(industry: string): string[] {
  // Words that might be inappropriate for certain industries
  const inappropriateMap: Record<string, string[]> = {
    healthcare: ['cheap', 'quick fix', 'miracle', 'guaranteed cure'],
    finance: ['get rich quick', 'guaranteed returns', 'risk-free'],
    education: ['easy money', 'no effort required', 'instant success'],
    'real-estate': ['guaranteed profit', 'can\'t lose', 'risk-free investment']
  };

  return inappropriateMap[industry] || [];
}

/**
 * Comprehensive validation function for all content types
 */
export function validateAllContent(
  content: {
    copywriting: CopywritingContent;
    layout: LayoutStructure;
    styling: StylingRules;
    images: ImagePrompts;
  },
  formData: LandingPageFormData
): ValidationResult {
  const copywritingResult = validateCopywriting(content.copywriting, formData);
  const layoutResult = validateLayout(content.layout, formData);
  const stylingResult = validateStyling(content.styling, formData);
  const imagesResult = validateImagePrompts(content.images, formData);

  const allErrors = [
    ...copywritingResult.errors,
    ...layoutResult.errors,
    ...stylingResult.errors,
    ...imagesResult.errors
  ];

  const allWarnings = [
    ...copywritingResult.warnings,
    ...layoutResult.warnings,
    ...stylingResult.warnings,
    ...imagesResult.warnings
  ];

  return {
    isValid: allErrors.length === 0,
    errors: allErrors,
    warnings: allWarnings
  };
}
