import React from 'react';
import { ComponentGeneratorProps, getVariantStyles, getResponsiveClasses } from './index';

export function FooterGenerator({ content, section }: ComponentGeneratorProps): React.ReactElement {
  const variantStyles = getVariantStyles(section.variant, 'footer');
  const responsiveClasses = getResponsiveClasses('footer');
  
  const brandName = content.copywriting.headline.split(' ')[0] || 'Brand';
  const currentYear = new Date().getFullYear();
  
  switch (section.variant) {
    case 'columns':
      return (
        <footer 
          className={`py-12 ${responsiveClasses}`}
          style={{ 
            backgroundColor: 'var(--surface-color)',
            borderColor: 'var(--text-muted)'
          }}
        >
          <div className="max-w-6xl mx-auto px-6">
            <div className="grid md:grid-cols-4 gap-8 mb-8">
              {/* Brand Column */}
              <div className="md:col-span-1">
                <div 
                  className="text-xl font-bold mb-4"
                  style={{ 
                    color: 'var(--primary-color)',
                    fontFamily: 'var(--font-heading)'
                  }}
                >
                  {brandName}
                </div>
                <p 
                  className="text-sm mb-4"
                  style={{ 
                    color: 'var(--text-muted)',
                    fontFamily: 'var(--font-body)'
                  }}
                >
                  {content.copywriting.footerText}
                </p>
              </div>
              
              {/* Product Column */}
              <div>
                <h4 
                  className="font-semibold mb-4"
                  style={{ 
                    color: 'var(--text-primary)',
                    fontFamily: 'var(--font-heading)'
                  }}
                >
                  Product
                </h4>
                <ul className="space-y-2 text-sm">
                  <li><a href="#features" className="hover:opacity-80 transition-opacity" style={{ color: 'var(--text-muted)' }}>Features</a></li>
                  <li><a href="#pricing" className="hover:opacity-80 transition-opacity" style={{ color: 'var(--text-muted)' }}>Pricing</a></li>
                  <li><a href="#integrations" className="hover:opacity-80 transition-opacity" style={{ color: 'var(--text-muted)' }}>Integrations</a></li>
                  <li><a href="#api" className="hover:opacity-80 transition-opacity" style={{ color: 'var(--text-muted)' }}>API</a></li>
                </ul>
              </div>
              
              {/* Company Column */}
              <div>
                <h4 
                  className="font-semibold mb-4"
                  style={{ 
                    color: 'var(--text-primary)',
                    fontFamily: 'var(--font-heading)'
                  }}
                >
                  Company
                </h4>
                <ul className="space-y-2 text-sm">
                  <li><a href="#about" className="hover:opacity-80 transition-opacity" style={{ color: 'var(--text-muted)' }}>About</a></li>
                  <li><a href="#careers" className="hover:opacity-80 transition-opacity" style={{ color: 'var(--text-muted)' }}>Careers</a></li>
                  <li><a href="#blog" className="hover:opacity-80 transition-opacity" style={{ color: 'var(--text-muted)' }}>Blog</a></li>
                  <li><a href="#contact" className="hover:opacity-80 transition-opacity" style={{ color: 'var(--text-muted)' }}>Contact</a></li>
                </ul>
              </div>
              
              {/* Support Column */}
              <div>
                <h4 
                  className="font-semibold mb-4"
                  style={{ 
                    color: 'var(--text-primary)',
                    fontFamily: 'var(--font-heading)'
                  }}
                >
                  Support
                </h4>
                <ul className="space-y-2 text-sm">
                  <li><a href="#help" className="hover:opacity-80 transition-opacity" style={{ color: 'var(--text-muted)' }}>Help Center</a></li>
                  <li><a href="#docs" className="hover:opacity-80 transition-opacity" style={{ color: 'var(--text-muted)' }}>Documentation</a></li>
                  <li><a href="#status" className="hover:opacity-80 transition-opacity" style={{ color: 'var(--text-muted)' }}>Status</a></li>
                  <li><a href="#community" className="hover:opacity-80 transition-opacity" style={{ color: 'var(--text-muted)' }}>Community</a></li>
                </ul>
              </div>
            </div>
            
            <div className="pt-8 border-t flex flex-col md:flex-row justify-between items-center" style={{ borderColor: 'var(--text-muted)' }}>
              <p 
                className="text-sm mb-4 md:mb-0"
                style={{ color: 'var(--text-muted)' }}
              >
                © {currentYear} {brandName}. All rights reserved.
              </p>
              <div className="flex space-x-6 text-sm">
                <a href="#privacy" className="hover:opacity-80 transition-opacity" style={{ color: 'var(--text-muted)' }}>Privacy</a>
                <a href="#terms" className="hover:opacity-80 transition-opacity" style={{ color: 'var(--text-muted)' }}>Terms</a>
                <a href="#cookies" className="hover:opacity-80 transition-opacity" style={{ color: 'var(--text-muted)' }}>Cookies</a>
              </div>
            </div>
          </div>
        </footer>
      );
      
    case 'social':
      return (
        <footer 
          className={`py-8 ${responsiveClasses}`}
          style={{ 
            backgroundColor: 'var(--surface-color)',
            borderColor: 'var(--text-muted)'
          }}
        >
          <div className="max-w-6xl mx-auto px-6">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <div className="flex items-center space-x-6 mb-4 md:mb-0">
                <div 
                  className="text-lg font-bold"
                  style={{ 
                    color: 'var(--primary-color)',
                    fontFamily: 'var(--font-heading)'
                  }}
                >
                  {brandName}
                </div>
                <p 
                  className="text-sm"
                  style={{ color: 'var(--text-muted)' }}
                >
                  © {currentYear} All rights reserved.
                </p>
              </div>
              
              <div className="flex items-center space-x-4">
                <span 
                  className="text-sm mr-4"
                  style={{ color: 'var(--text-muted)' }}
                >
                  Follow us:
                </span>
                <a href="#twitter" className="w-8 h-8 rounded-full flex items-center justify-center hover:opacity-80 transition-opacity" style={{ backgroundColor: 'var(--primary-color)' }}>
                  <span className="text-white text-sm">T</span>
                </a>
                <a href="#linkedin" className="w-8 h-8 rounded-full flex items-center justify-center hover:opacity-80 transition-opacity" style={{ backgroundColor: 'var(--primary-color)' }}>
                  <span className="text-white text-sm">L</span>
                </a>
                <a href="#github" className="w-8 h-8 rounded-full flex items-center justify-center hover:opacity-80 transition-opacity" style={{ backgroundColor: 'var(--primary-color)' }}>
                  <span className="text-white text-sm">G</span>
                </a>
              </div>
            </div>
          </div>
        </footer>
      );
      
    case 'minimal':
      return (
        <footer 
          className={`py-4 text-center ${responsiveClasses}`}
          style={{ 
            backgroundColor: 'var(--background-color)',
            borderColor: 'var(--text-muted)'
          }}
        >
          <div className="max-w-6xl mx-auto px-6">
            <p 
              className="text-sm"
              style={{ color: 'var(--text-muted)' }}
            >
              © {currentYear} {brandName} • {content.copywriting.footerText}
            </p>
          </div>
        </footer>
      );
      
    case 'simple':
    default:
      return (
        <footer 
          className={`py-8 text-center ${responsiveClasses}`}
          style={{ 
            backgroundColor: 'var(--surface-color)',
            borderColor: 'var(--text-muted)'
          }}
        >
          <div className="max-w-6xl mx-auto px-6">
            <div 
              className="text-lg font-bold mb-4"
              style={{ 
                color: 'var(--primary-color)',
                fontFamily: 'var(--font-heading)'
              }}
            >
              {brandName}
            </div>
            <p 
              className="mb-4"
              style={{ 
                color: 'var(--text-muted)',
                fontFamily: 'var(--font-body)'
              }}
            >
              {content.copywriting.footerText}
            </p>
            <div className="flex justify-center space-x-6 text-sm mb-4">
              <a href="#privacy" className="hover:opacity-80 transition-opacity" style={{ color: 'var(--text-muted)' }}>Privacy Policy</a>
              <a href="#terms" className="hover:opacity-80 transition-opacity" style={{ color: 'var(--text-muted)' }}>Terms of Service</a>
              <a href="#contact" className="hover:opacity-80 transition-opacity" style={{ color: 'var(--text-muted)' }}>Contact Us</a>
            </div>
            <p 
              className="text-sm"
              style={{ color: 'var(--text-muted)' }}
            >
              © {currentYear} {brandName}. All rights reserved.
            </p>
          </div>
        </footer>
      );
  }
}
