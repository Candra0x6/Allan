import React from 'react';
import { ComponentGeneratorProps, getVariantStyles, getResponsiveClasses } from './index';

export function HeaderGenerator({ content, section }: ComponentGeneratorProps): React.ReactElement {
  const variantStyles = getVariantStyles(section.variant, 'header');
  const responsiveClasses = getResponsiveClasses('header');
  
  const brandName = content.copywriting.headline.split(' ')[0] || 'Brand';
  
  switch (section.variant) {
    case 'centered':
      return (
        <header 
          className={`${variantStyles} ${responsiveClasses}`}
          style={{ 
            backgroundColor: 'var(--surface-color)',
            borderColor: 'var(--text-muted)'
          }}
        >
          <div className="max-w-6xl mx-auto">
            <div 
              className="text-2xl font-bold mb-4"
              style={{ 
                color: 'var(--primary-color)',
                fontFamily: 'var(--font-heading)'
              }}
            >
              {brandName}
            </div>
            <nav className="flex justify-center space-x-8">
              <a href="#features" className="text-sm font-medium hover:opacity-80 transition-opacity">
                Features
              </a>
              <a href="#testimonials" className="text-sm font-medium hover:opacity-80 transition-opacity">
                Testimonials
              </a>
              <a href="#pricing" className="text-sm font-medium hover:opacity-80 transition-opacity">
                Pricing
              </a>
              <a href="#contact" className="text-sm font-medium hover:opacity-80 transition-opacity">
                Contact
              </a>
            </nav>
          </div>
        </header>
      );
      
    case 'minimal':
      return (
        <header 
          className={`${variantStyles} ${responsiveClasses}`}
          style={{ 
            backgroundColor: 'var(--background-color)',
            borderColor: 'var(--text-muted)'
          }}
        >
          <div className="max-w-6xl mx-auto flex justify-between items-center">
            <div 
              className="text-lg font-semibold"
              style={{ 
                color: 'var(--primary-color)',
                fontFamily: 'var(--font-heading)'
              }}
            >
              {brandName}
            </div>
            <button 
              className="px-4 py-2 text-sm font-medium rounded-md hover:opacity-90 transition-opacity"
              style={{ 
                backgroundColor: 'var(--primary-color)',
                color: 'white',
                borderRadius: 'var(--border-radius)'
              }}
            >
              {content.copywriting.ctaText}
            </button>
          </div>
        </header>
      );
      
    case 'split':
    default:
      return (
        <header 
          className={`${variantStyles} ${responsiveClasses}`}
          style={{ 
            backgroundColor: 'var(--surface-color)',
            borderColor: 'var(--text-muted)'
          }}
        >
          <div className="max-w-6xl mx-auto flex justify-between items-center">
            <div 
              className="text-xl font-bold"
              style={{ 
                color: 'var(--primary-color)',
                fontFamily: 'var(--font-heading)'
              }}
            >
              {brandName}
            </div>
            <nav className="hidden md:flex items-center space-x-6">
              <a href="#features" className="text-sm font-medium hover:opacity-80 transition-opacity">
                Features
              </a>
              <a href="#testimonials" className="text-sm font-medium hover:opacity-80 transition-opacity">
                Testimonials
              </a>
              <a href="#pricing" className="text-sm font-medium hover:opacity-80 transition-opacity">
                Pricing
              </a>
              <a href="#contact" className="text-sm font-medium hover:opacity-80 transition-opacity">
                Contact
              </a>
              <button 
                className="ml-4 px-4 py-2 text-sm font-medium rounded-md hover:opacity-90 transition-opacity"
                style={{ 
                  backgroundColor: 'var(--accent-color)',
                  color: 'white',
                  borderRadius: 'var(--border-radius)'
                }}
              >
                {content.copywriting.ctaText}
              </button>
            </nav>
          </div>
        </header>
      );
  }
}
