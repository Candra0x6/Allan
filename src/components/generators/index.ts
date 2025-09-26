import React from 'react';
import { AIGeneratedContent, LayoutSection } from '@/lib/types';

// Component generator types
export interface ComponentGeneratorProps {
  content: AIGeneratedContent;
  section: LayoutSection;
  isEditing?: string | null;
  editValue?: string;
  onEditStart?: (field: string, currentValue: string) => void;
  onEditSave?: (section: string, field: string) => void;
  onEditCancel?: () => void;
  setEditValue?: (value: string) => void;
}

export type ComponentGenerator = (props: ComponentGeneratorProps) => React.ReactElement;

// Import all generators
import { HeaderGenerator } from './HeaderGenerator';
import { HeroGenerator } from './HeroGenerator';
import { FeaturesGenerator } from './FeaturesGenerator';
import { TestimonialsGenerator } from './TestimonialsGenerator';
import { CTAGenerator } from './CTAGenerator';
import { FooterGenerator } from './FooterGenerator';

// Component generator registry
export const componentGenerators: Record<string, ComponentGenerator> = {
  header: HeaderGenerator,
  hero: HeroGenerator,
  features: FeaturesGenerator,
  testimonials: TestimonialsGenerator,
  cta: CTAGenerator,
  footer: FooterGenerator,
};

/**
 * Main component generator function
 * Dynamically renders components based on layout structure
 */
export function generateComponent(props: ComponentGeneratorProps): React.ReactElement {
  const { section } = props;
  const generator = componentGenerators[section.type];
  
  if (!generator) {
    console.warn(`No generator found for section type: ${section.type}`);
    return React.createElement('div', {
      className: 'p-4 bg-yellow-100 border border-yellow-400 rounded-md',
      children: `Component generator not found for: ${section.type}`
    });
  }
  
  return generator(props);
}

/**
 * Utility function to get variant-specific styles
 */
export function getVariantStyles(variant: string, sectionType: string): string {
  const variantMap: Record<string, Record<string, string>> = {
    header: {
      simple: 'px-6 py-4 border-b',
      centered: 'px-6 py-6 text-center border-b',
      split: 'px-6 py-4 flex justify-between items-center border-b',
      minimal: 'px-6 py-3 border-b border-opacity-50',
    },
    hero: {
      centered: 'px-6 py-16 md:py-24 text-center',
      split: 'px-6 py-16 md:py-24 grid md:grid-cols-2 gap-12 items-center',
      minimal: 'px-6 py-12 text-center',
      fullscreen: 'px-6 py-32 md:py-48 text-center min-h-screen flex items-center',
    },
    features: {
      grid: 'px-6 py-16 grid md:grid-cols-2 lg:grid-cols-3 gap-8',
      list: 'px-6 py-16 space-y-8',
      carousel: 'px-6 py-16 overflow-x-auto',
      alternating: 'px-6 py-16 space-y-16',
    },
    testimonials: {
      grid: 'px-6 py-16 grid md:grid-cols-2 gap-8',
      carousel: 'px-6 py-16 overflow-x-auto flex space-x-6',
      centered: 'px-6 py-16 text-center max-w-4xl mx-auto',
      masonry: 'px-6 py-16 columns-1 md:columns-2 lg:columns-3 gap-6',
    },
    cta: {
      centered: 'px-6 py-16 text-center',
      split: 'px-6 py-16 grid md:grid-cols-2 gap-12 items-center',
      banner: 'px-6 py-8 text-center',
      sidebar: 'px-6 py-16 flex items-center justify-between',
    },
    footer: {
      simple: 'px-6 py-8 text-center border-t',
      columns: 'px-6 py-12 grid md:grid-cols-4 gap-8 border-t',
      minimal: 'px-6 py-4 text-center border-t border-opacity-50',
      social: 'px-6 py-8 flex justify-between items-center border-t',
    },
  };
  
  return variantMap[sectionType]?.[variant] || variantMap[sectionType]?.['simple'] || 'px-6 py-8';
}

/**
 * Utility function to get responsive classes based on section type
 */
export function getResponsiveClasses(sectionType: string): string {
  const responsiveMap: Record<string, string> = {
    header: 'w-full',
    hero: 'w-full max-w-6xl mx-auto',
    features: 'w-full max-w-6xl mx-auto',
    testimonials: 'w-full max-w-6xl mx-auto',
    cta: 'w-full max-w-4xl mx-auto',
    footer: 'w-full',
  };
  
  return responsiveMap[sectionType] || 'w-full max-w-6xl mx-auto';
}
