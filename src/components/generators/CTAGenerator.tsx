import React from 'react';
import { ComponentGeneratorProps, getVariantStyles, getResponsiveClasses } from './index';

export function CTAGenerator({ content, section }: ComponentGeneratorProps): React.ReactElement {
  const variantStyles = getVariantStyles(section.variant, 'cta');
  const responsiveClasses = getResponsiveClasses('cta');
  
  switch (section.variant) {
    case 'split':
      return (
        <section 
          className={`py-16 ${responsiveClasses}`}
          style={{ backgroundColor: 'var(--primary-color)' }}
        >
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 
                  className="text-3xl md:text-4xl font-bold mb-6 text-white"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  Ready to Get Started?
                </h2>
                <p 
                  className="text-xl text-white opacity-90 mb-6"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  Join thousands of satisfied customers and transform your business today.
                </p>
                <ul className="space-y-3 text-white opacity-90">
                  <li className="flex items-center">
                    <span className="mr-3">✓</span>
                    No setup fees
                  </li>
                  <li className="flex items-center">
                    <span className="mr-3">✓</span>
                    Cancel anytime
                  </li>
                  <li className="flex items-center">
                    <span className="mr-3">✓</span>
                    24/7 support
                  </li>
                </ul>
              </div>
              <div className="text-center md:text-right">
                <button 
                  className="px-8 py-4 text-lg font-semibold rounded-lg hover:opacity-90 transition-opacity shadow-lg mb-4"
                  style={{ 
                    backgroundColor: 'var(--accent-color)',
                    color: 'white',
                    borderRadius: 'var(--border-radius)'
                  }}
                >
                  {content.copywriting.ctaText}
                </button>
                <p className="text-sm text-white opacity-75">
                  Start your free trial today
                </p>
              </div>
            </div>
          </div>
        </section>
      );
      
    case 'banner':
      return (
        <section 
          className={`py-8 ${responsiveClasses}`}
          style={{ backgroundColor: 'var(--accent-color)' }}
        >
          <div className="max-w-6xl mx-auto px-6">
            <div className="flex flex-col md:flex-row items-center justify-between text-center md:text-left">
              <div className="mb-4 md:mb-0">
                <h3 
                  className="text-xl font-bold text-white mb-2"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  Don't miss out!
                </h3>
                <p 
                  className="text-white opacity-90"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  Limited time offer - get started today
                </p>
              </div>
              <button 
                className="px-6 py-3 font-semibold rounded-lg hover:opacity-90 transition-opacity"
                style={{ 
                  backgroundColor: 'white',
                  color: 'var(--accent-color)',
                  borderRadius: 'var(--border-radius)'
                }}
              >
                {content.copywriting.ctaText}
              </button>
            </div>
          </div>
        </section>
      );
      
    case 'sidebar':
      return (
        <section 
          className={`py-16 ${responsiveClasses}`}
          style={{ backgroundColor: 'var(--surface-color)' }}
        >
          <div className="max-w-6xl mx-auto px-6">
            <div className="flex flex-col lg:flex-row items-center justify-between p-8 rounded-lg" 
                 style={{ backgroundColor: 'var(--primary-color)' }}>
              <div className="text-center lg:text-left mb-6 lg:mb-0">
                <h2 
                  className="text-2xl md:text-3xl font-bold mb-4 text-white"
                  style={{ fontFamily: 'var(--font-heading)' }}
                >
                  Ready to Transform Your Business?
                </h2>
                <p 
                  className="text-lg text-white opacity-90"
                  style={{ fontFamily: 'var(--font-body)' }}
                >
                  Get started in minutes, not hours
                </p>
              </div>
              <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4">
                <button 
                  className="px-6 py-3 font-semibold rounded-lg hover:opacity-90 transition-opacity"
                  style={{ 
                    backgroundColor: 'var(--accent-color)',
                    color: 'white',
                    borderRadius: 'var(--border-radius)'
                  }}
                >
                  {content.copywriting.ctaText}
                </button>
                <button 
                  className="px-6 py-3 font-semibold rounded-lg border-2 border-white text-white hover:bg-white hover:text-gray-900 transition-colors"
                  style={{ borderRadius: 'var(--border-radius)' }}
                >
                  Learn More
                </button>
              </div>
            </div>
          </div>
        </section>
      );
      
    case 'centered':
    default:
      return (
        <section 
          className={`py-16 text-center ${responsiveClasses}`}
          style={{ backgroundColor: 'var(--primary-color)' }}
        >
          <div className="max-w-4xl mx-auto px-6">
            <h2 
              className="text-3xl md:text-4xl font-bold mb-6 text-white"
              style={{ fontFamily: 'var(--font-heading)' }}
            >
              Ready to Get Started?
            </h2>
            <p 
              className="text-xl mb-8 text-white opacity-90"
              style={{ fontFamily: 'var(--font-body)' }}
            >
              Join thousands of satisfied customers today
            </p>
            <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
              <button 
                className="px-8 py-4 text-lg font-semibold rounded-lg hover:opacity-90 transition-opacity shadow-lg"
                style={{ 
                  backgroundColor: 'var(--accent-color)',
                  color: 'white',
                  borderRadius: 'var(--border-radius)'
                }}
              >
                {content.copywriting.ctaText}
              </button>
              <button 
                className="px-8 py-4 text-lg font-semibold rounded-lg border-2 border-white text-white hover:bg-white hover:text-gray-900 transition-colors"
                style={{ borderRadius: 'var(--border-radius)' }}
              >
                Learn More
              </button>
            </div>
            <p className="mt-6 text-sm text-white opacity-75">
              No credit card required • Free 14-day trial
            </p>
          </div>
        </section>
      );
  }
}
