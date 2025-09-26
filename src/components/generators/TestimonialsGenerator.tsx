import React from 'react';
import { ComponentGeneratorProps, getVariantStyles, getResponsiveClasses } from './index';

export function TestimonialsGenerator({ content, section }: ComponentGeneratorProps): React.ReactElement {
  const variantStyles = getVariantStyles(section.variant, 'testimonials');
  const responsiveClasses = getResponsiveClasses('testimonials');
  
  const renderTestimonialCard = (testimonial: any, index: number, variant: string) => {
    const baseCardClasses = "p-6 rounded-lg shadow-md transition-transform hover:scale-105";
    
    switch (variant) {
      case 'centered':
        return (
          <div 
            key={index}
            className={`${baseCardClasses} text-center max-w-2xl mx-auto mb-8`}
            style={{ 
              backgroundColor: 'var(--surface-color)',
              borderRadius: 'var(--border-radius)'
            }}
          >
            <div className="flex justify-center mb-4">
              {[...Array(testimonial.rating)].map((_, i) => (
                <span key={i} className="text-yellow-400 text-2xl">★</span>
              ))}
            </div>
            <p 
              className="text-xl mb-6 italic"
              style={{ 
                color: 'var(--text-secondary)',
                fontFamily: 'var(--font-body)'
              }}
            >
              "{testimonial.content}"
            </p>
            <div className="flex items-center justify-center space-x-4">
              <div 
                className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold"
                style={{ backgroundColor: 'var(--primary-color)' }}
              >
                {testimonial.name.charAt(0)}
              </div>
              <div>
                <p 
                  className="font-semibold"
                  style={{ 
                    color: 'var(--text-primary)',
                    fontFamily: 'var(--font-heading)'
                  }}
                >
                  {testimonial.name}
                </p>
                <p 
                  className="text-sm"
                  style={{ color: 'var(--text-muted)' }}
                >
                  {testimonial.role} at {testimonial.company}
                </p>
              </div>
            </div>
          </div>
        );
        
      case 'carousel':
        return (
          <div 
            key={index}
            className={`${baseCardClasses} min-w-80 flex-shrink-0`}
            style={{ 
              backgroundColor: 'var(--surface-color)',
              borderRadius: 'var(--border-radius)'
            }}
          >
            <div className="flex items-center mb-4">
              {[...Array(testimonial.rating)].map((_, i) => (
                <span key={i} className="text-yellow-400 text-xl">★</span>
              ))}
            </div>
            <p 
              className="mb-4 italic"
              style={{ 
                color: 'var(--text-secondary)',
                fontFamily: 'var(--font-body)'
              }}
            >
              "{testimonial.content}"
            </p>
            <div className="flex items-center space-x-3">
              <div 
                className="w-10 h-10 rounded-full flex items-center justify-center text-white font-bold"
                style={{ backgroundColor: 'var(--primary-color)' }}
              >
                {testimonial.name.charAt(0)}
              </div>
              <div>
                <p 
                  className="font-semibold text-sm"
                  style={{ 
                    color: 'var(--text-primary)',
                    fontFamily: 'var(--font-heading)'
                  }}
                >
                  {testimonial.name}
                </p>
                <p 
                  className="text-xs"
                  style={{ color: 'var(--text-muted)' }}
                >
                  {testimonial.role} at {testimonial.company}
                </p>
              </div>
            </div>
          </div>
        );
        
      case 'masonry':
        return (
          <div 
            key={index}
            className={`${baseCardClasses} break-inside-avoid mb-6`}
            style={{ 
              backgroundColor: 'var(--surface-color)',
              borderRadius: 'var(--border-radius)'
            }}
          >
            <div className="flex items-center mb-3">
              {[...Array(testimonial.rating)].map((_, i) => (
                <span key={i} className="text-yellow-400 text-lg">★</span>
              ))}
            </div>
            <p 
              className="mb-4 italic text-sm"
              style={{ 
                color: 'var(--text-secondary)',
                fontFamily: 'var(--font-body)'
              }}
            >
              "{testimonial.content}"
            </p>
            <div className="flex items-center space-x-3">
              <div 
                className="w-8 h-8 rounded-full flex items-center justify-center text-white font-bold text-sm"
                style={{ backgroundColor: 'var(--primary-color)' }}
              >
                {testimonial.name.charAt(0)}
              </div>
              <div>
                <p 
                  className="font-semibold text-sm"
                  style={{ 
                    color: 'var(--text-primary)',
                    fontFamily: 'var(--font-heading)'
                  }}
                >
                  {testimonial.name}
                </p>
                <p 
                  className="text-xs"
                  style={{ color: 'var(--text-muted)' }}
                >
                  {testimonial.role}
                </p>
              </div>
            </div>
          </div>
        );
        
      case 'grid':
      default:
        return (
          <div 
            key={index}
            className={baseCardClasses}
            style={{ 
              backgroundColor: 'var(--surface-color)',
              borderRadius: 'var(--border-radius)'
            }}
          >
            <div className="flex items-center mb-4">
              {[...Array(testimonial.rating)].map((_, i) => (
                <span key={i} className="text-yellow-400 text-xl">★</span>
              ))}
            </div>
            <p 
              className="mb-4 italic"
              style={{ 
                color: 'var(--text-secondary)',
                fontFamily: 'var(--font-body)'
              }}
            >
              "{testimonial.content}"
            </p>
            <div className="flex items-center space-x-3">
              <div 
                className="w-12 h-12 rounded-full flex items-center justify-center text-white font-bold"
                style={{ backgroundColor: 'var(--primary-color)' }}
              >
                {testimonial.name.charAt(0)}
              </div>
              <div>
                <p 
                  className="font-semibold"
                  style={{ 
                    color: 'var(--text-primary)',
                    fontFamily: 'var(--font-heading)'
                  }}
                >
                  {testimonial.name}
                </p>
                <p 
                  className="text-sm"
                  style={{ color: 'var(--text-muted)' }}
                >
                  {testimonial.role} at {testimonial.company}
                </p>
              </div>
            </div>
          </div>
        );
    }
  };

  const containerClass = section.variant === 'carousel' 
    ? 'flex space-x-6 overflow-x-auto pb-4' 
    : section.variant === 'masonry'
    ? 'columns-1 md:columns-2 lg:columns-3 gap-6'
    : section.variant === 'centered'
    ? 'space-y-8'
    : 'grid md:grid-cols-2 gap-8';

  return (
    <section 
      className={`py-16 ${responsiveClasses}`}
      style={{ backgroundColor: 'var(--surface-color)' }}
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
            What Our Customers Say
          </h2>
          <p 
            className="text-xl max-w-2xl mx-auto"
            style={{ 
              color: 'var(--text-secondary)',
              fontFamily: 'var(--font-body)'
            }}
          >
            Don't just take our word for it
          </p>
        </div>
        
        <div className={containerClass}>
          {content.copywriting.testimonials.map((testimonial, index) => 
            renderTestimonialCard(testimonial, index, section.variant)
          )}
        </div>
      </div>
    </section>
  );
}
