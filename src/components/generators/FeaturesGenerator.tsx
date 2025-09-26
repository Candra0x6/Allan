import React from 'react';
import { ComponentGeneratorProps, getVariantStyles, getResponsiveClasses } from './index';

export function FeaturesGenerator({ content, section }: ComponentGeneratorProps): React.ReactElement {
  const variantStyles = getVariantStyles(section.variant, 'features');
  const responsiveClasses = getResponsiveClasses('features');
  
  const renderFeatureCard = (feature: any, index: number, variant: string) => {
    const baseCardClasses = "p-6 rounded-lg transition-transform hover:scale-105";
    
    switch (variant) {
      case 'list':
        return (
          <div 
            key={index}
            className={`${baseCardClasses} flex items-start space-x-6`}
            style={{ 
              backgroundColor: 'var(--surface-color)',
              borderRadius: 'var(--border-radius)'
            }}
          >
            <div 
              className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold flex-shrink-0"
              style={{ backgroundColor: 'var(--primary-color)', color: 'white' }}
            >
              {index + 1}
            </div>
            <div className="flex-1">
              <h3 
                className="text-xl font-semibold mb-3"
                style={{ 
                  fontFamily: 'var(--font-heading)',
                  color: 'var(--text-primary)'
                }}
              >
                {feature.title}
              </h3>
              <p 
                style={{ 
                  color: 'var(--text-secondary)',
                  fontFamily: 'var(--font-body)'
                }}
              >
                {feature.description}
              </p>
            </div>
          </div>
        );
        
      case 'alternating':
        const isEven = index % 2 === 0;
        return (
          <div 
            key={index}
            className={`${baseCardClasses} grid md:grid-cols-2 gap-8 items-center ${isEven ? '' : 'md:grid-flow-col-dense'}`}
          >
            <div className={isEven ? 'md:order-1' : 'md:order-2'}>
              <div 
                className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mb-4"
                style={{ backgroundColor: 'var(--accent-color)', color: 'white' }}
              >
                {index + 1}
              </div>
              <h3 
                className="text-2xl font-semibold mb-4"
                style={{ 
                  fontFamily: 'var(--font-heading)',
                  color: 'var(--text-primary)'
                }}
              >
                {feature.title}
              </h3>
              <p 
                className="text-lg"
                style={{ 
                  color: 'var(--text-secondary)',
                  fontFamily: 'var(--font-body)'
                }}
              >
                {feature.description}
              </p>
            </div>
            <div 
              className={`aspect-video rounded-lg flex items-center justify-center text-gray-500 ${isEven ? 'md:order-2' : 'md:order-1'}`}
              style={{ 
                backgroundColor: 'var(--surface-color)',
                borderRadius: 'var(--border-radius)'
              }}
            >
              <div className="text-center">
                <div className="text-3xl mb-2">📊</div>
                <p className="text-sm">Feature {index + 1}</p>
              </div>
            </div>
          </div>
        );
        
      case 'carousel':
        return (
          <div 
            key={index}
            className={`${baseCardClasses} min-w-80 text-center`}
            style={{ 
              backgroundColor: 'var(--surface-color)',
              borderRadius: 'var(--border-radius)'
            }}
          >
            <div 
              className="w-20 h-20 mx-auto rounded-full flex items-center justify-center text-3xl font-bold mb-6"
              style={{ backgroundColor: 'var(--primary-color)', color: 'white' }}
            >
              {index + 1}
            </div>
            <h3 
              className="text-xl font-semibold mb-3"
              style={{ 
                fontFamily: 'var(--font-heading)',
                color: 'var(--text-primary)'
              }}
            >
              {feature.title}
            </h3>
            <p 
              style={{ 
                color: 'var(--text-secondary)',
                fontFamily: 'var(--font-body)'
              }}
            >
              {feature.description}
            </p>
          </div>
        );
        
      case 'grid':
      default:
        return (
          <div 
            key={index}
            className={`${baseCardClasses} text-center`}
            style={{ 
              backgroundColor: 'var(--surface-color)',
              borderRadius: 'var(--border-radius)'
            }}
          >
            <div 
              className="w-16 h-16 mx-auto rounded-full flex items-center justify-center text-2xl font-bold mb-4"
              style={{ backgroundColor: 'var(--primary-color)', color: 'white' }}
            >
              {index + 1}
            </div>
            <h3 
              className="text-xl font-semibold mb-3"
              style={{ 
                fontFamily: 'var(--font-heading)',
                color: 'var(--text-primary)'
              }}
            >
              {feature.title}
            </h3>
            <p 
              style={{ 
                color: 'var(--text-secondary)',
                fontFamily: 'var(--font-body)'
              }}
            >
              {feature.description}
            </p>
          </div>
        );
    }
  };

  const containerClass = section.variant === 'carousel' 
    ? 'flex space-x-6 overflow-x-auto pb-4' 
    : section.variant === 'alternating'
    ? 'space-y-16'
    : section.variant === 'list'
    ? 'space-y-6'
    : 'grid md:grid-cols-2 lg:grid-cols-3 gap-8';

  return (
    <section 
      className={`py-16 ${responsiveClasses}`}
      style={{ backgroundColor: 'var(--background-color)' }}
    >
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 
            className="text-3xl md:text-4xl font-bold mb-4"
            style={{ 
              fontFamily: 'var(--font-heading)',
              color: 'var(--text-primary)'
            }}
          >
            Features
          </h2>
          <p 
            className="text-xl max-w-2xl mx-auto"
            style={{ 
              color: 'var(--text-secondary)',
              fontFamily: 'var(--font-body)'
            }}
          >
            Discover what makes our solution unique
          </p>
        </div>
        
        <div className={containerClass}>
          {content.copywriting.features.map((feature, index) => 
            renderFeatureCard(feature, index, section.variant)
          )}
        </div>
      </div>
    </section>
  );
}
