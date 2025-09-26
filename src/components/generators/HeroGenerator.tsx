import React from 'react';
import { ComponentGeneratorProps, getVariantStyles, getResponsiveClasses } from './index';

export function HeroGenerator({ 
  content, 
  section, 
  isEditing, 
  editValue, 
  onEditStart, 
  onEditSave, 
  onEditCancel, 
  setEditValue 
}: ComponentGeneratorProps): React.ReactElement {
  const variantStyles = getVariantStyles(section.variant, 'hero');
  const responsiveClasses = getResponsiveClasses('hero');
  
  const handleEditStart = (field: string, currentValue: string) => {
    if (onEditStart) onEditStart(field, currentValue);
  };

  const handleEditSave = (field: string) => {
    if (onEditSave) onEditSave('hero', field);
  };

  const renderEditableHeadline = () => {
    if (isEditing === 'hero-headline') {
      return (
        <div className="space-y-2 mb-6">
          <input
            type="text"
            value={editValue}
            onChange={(e) => setEditValue && setEditValue(e.target.value)}
            className="w-full text-4xl md:text-6xl font-bold text-center border-2 border-blue-500 rounded-lg px-4 py-2"
            style={{ 
              fontFamily: 'var(--font-heading)',
              color: 'var(--text-primary)'
            }}
            autoFocus
          />
          <div className="flex justify-center space-x-2">
            <button
              onClick={() => handleEditSave('headline')}
              className="px-3 py-1 bg-green-600 text-white rounded text-sm"
            >
              Save
            </button>
            <button
              onClick={onEditCancel}
              className="px-3 py-1 bg-gray-600 text-white rounded text-sm"
            >
              Cancel
            </button>
          </div>
        </div>
      );
    }

    return (
      <h1 
        className="text-4xl md:text-6xl font-bold mb-6 cursor-pointer hover:bg-blue-50 rounded-lg p-2 transition-colors"
        style={{ 
          fontFamily: 'var(--font-heading)',
          color: 'var(--text-primary)'
        }}
        onClick={() => handleEditStart('hero-headline', content.copywriting.headline)}
        title="Click to edit"
      >
        {content.copywriting.headline}
      </h1>
    );
  };

  switch (section.variant) {
    case 'split':
      return (
        <section 
          className={`${variantStyles} ${responsiveClasses}`}
          style={{ backgroundColor: 'var(--background-color)' }}
        >
          <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            {/* Content Side */}
            <div className="space-y-6">
              {renderEditableHeadline()}
              <p 
                className="text-xl md:text-2xl"
                style={{ 
                  color: 'var(--text-secondary)',
                  fontFamily: 'var(--font-body)'
                }}
              >
                {content.copywriting.subheadline}
              </p>
              <p 
                className="text-lg"
                style={{ 
                  color: 'var(--text-muted)',
                  fontFamily: 'var(--font-body)'
                }}
              >
                {content.copywriting.heroDescription}
              </p>
              <div className="flex space-x-4">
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
                  className="px-8 py-4 text-lg font-semibold rounded-lg border-2 hover:opacity-90 transition-opacity"
                  style={{ 
                    borderColor: 'var(--primary-color)',
                    color: 'var(--primary-color)',
                    borderRadius: 'var(--border-radius)'
                  }}
                >
                  Learn More
                </button>
              </div>
            </div>
            
            {/* Image Side */}
            <div 
              className="aspect-video rounded-lg flex items-center justify-center text-gray-500"
              style={{ 
                backgroundColor: 'var(--surface-color)',
                borderRadius: 'var(--border-radius)'
              }}
            >
              <div className="text-center">
                <div className="text-4xl mb-2">🖼️</div>
                <p className="text-sm">Hero Image</p>
                <p className="text-xs mt-1 max-w-xs">{content.images.hero}</p>
              </div>
            </div>
          </div>
        </section>
      );

    case 'minimal':
      return (
        <section 
          className={`${variantStyles} ${responsiveClasses}`}
          style={{ backgroundColor: 'var(--background-color)' }}
        >
          <div className="max-w-4xl mx-auto text-center">
            {renderEditableHeadline()}
            <p 
              className="text-xl mb-8"
              style={{ 
                color: 'var(--text-secondary)',
                fontFamily: 'var(--font-body)'
              }}
            >
              {content.copywriting.subheadline}
            </p>
            <button 
              className="px-6 py-3 text-lg font-semibold rounded-lg hover:opacity-90 transition-opacity"
              style={{ 
                backgroundColor: 'var(--accent-color)',
                color: 'white',
                borderRadius: 'var(--border-radius)'
              }}
            >
              {content.copywriting.ctaText}
            </button>
          </div>
        </section>
      );

    case 'fullscreen':
      return (
        <section 
          className={`${variantStyles} ${responsiveClasses} relative`}
          style={{ backgroundColor: 'var(--background-color)' }}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-transparent to-black opacity-20"></div>
          <div className="relative z-10 max-w-5xl mx-auto text-center">
            {renderEditableHeadline()}
            <p 
              className="text-2xl md:text-3xl mb-8"
              style={{ 
                color: 'var(--text-secondary)',
                fontFamily: 'var(--font-body)'
              }}
            >
              {content.copywriting.subheadline}
            </p>
            <p 
              className="text-xl mb-12 max-w-3xl mx-auto"
              style={{ 
                color: 'var(--text-muted)',
                fontFamily: 'var(--font-body)'
              }}
            >
              {content.copywriting.heroDescription}
            </p>
            <button 
              className="px-12 py-6 text-xl font-semibold rounded-lg hover:opacity-90 transition-opacity shadow-xl"
              style={{ 
                backgroundColor: 'var(--accent-color)',
                color: 'white',
                borderRadius: 'var(--border-radius)'
              }}
            >
              {content.copywriting.ctaText}
            </button>
          </div>
        </section>
      );

    case 'centered':
    default:
      return (
        <section 
          className={`${variantStyles} ${responsiveClasses}`}
          style={{ backgroundColor: 'var(--background-color)' }}
        >
          <div className="max-w-4xl mx-auto text-center">
            {renderEditableHeadline()}
            <p 
              className="text-xl md:text-2xl mb-8"
              style={{ 
                color: 'var(--text-secondary)',
                fontFamily: 'var(--font-body)'
              }}
            >
              {content.copywriting.subheadline}
            </p>
            <p 
              className="text-lg mb-12 max-w-2xl mx-auto"
              style={{ 
                color: 'var(--text-muted)',
                fontFamily: 'var(--font-body)'
              }}
            >
              {content.copywriting.heroDescription}
            </p>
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
          </div>
        </section>
      );
  }
}
