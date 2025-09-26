'use client';

import React, { useState, useEffect } from 'react';
import { AIGeneratedContent, LandingPageFormData } from '@/lib/types';
import { generateComponent } from '@/components/generators';

interface PreviewContainerProps {
  content: AIGeneratedContent;
  formData: LandingPageFormData;
  onEdit?: (section: string, field: string, value: string) => void;
  onExport?: () => void;
}

type ViewMode = 'desktop' | 'tablet' | 'mobile';

export default function PreviewContainer({ 
  content, 
  formData, 
  onEdit, 
  onExport 
}: PreviewContainerProps) {
  const [viewMode, setViewMode] = useState<ViewMode>('desktop');
  const [isEditing, setIsEditing] = useState<string | null>(null);
  const [editValue, setEditValue] = useState('');

  // // Generate dynamic CSS variables from styling rules
  // const cssVariables = {
  //   '--primary-color': content.styling.colorPalette.primary,
  //   '--secondary-color': content.styling.colorPalette.secondary,
  //   '--accent-color': content.styling.colorPalette.accent,
  //   '--background-color': content.styling.colorPalette.background,
  //   '--surface-color': content.styling.colorPalette.surface,
  //   '--text-primary': content.styling.colorPalette.text.primary,
  //   '--text-secondary': content.styling.colorPalette.text.secondary,
  //   '--text-muted': content.styling.colorPalette.text.muted,
  //   '--font-heading': content.styling.typography.fontFamily.heading,
  //   '--font-body': content.styling.typography.fontFamily.body,
  //   '--border-radius': content.styling.borderRadius,
  //   '--section-spacing': content.styling.spacing.sections,
  //   '--component-spacing': content.styling.spacing.components,
  //   '--element-spacing': content.styling.spacing.elements,
  // } as React.CSSProperties;

  const getViewModeClasses = () => {
    switch (viewMode) {
      case 'mobile':
        return 'max-w-sm mx-auto';
      case 'tablet':
        return 'max-w-2xl mx-auto';
      case 'desktop':
      default:
        return 'max-w-7xl mx-auto';
    }
  };

  const handleEditStart = (field: string, currentValue: string) => {
    setIsEditing(field);
    setEditValue(currentValue);
  };

  const handleEditSave = (section: string, field: string) => {
    if (onEdit) {
      onEdit(section, field, editValue);
    }
    setIsEditing(null);
    setEditValue('');
  };

  const handleEditCancel = () => {
    setIsEditing(null);
    setEditValue('');
  };

  return (
    <div className="w-full bg-gray-50 min-h-screen">
      {/* Preview Controls */}
      <div className="sticky top-0 z-50 bg-white border-b border-gray-200 px-4 py-3">
        <div className="flex items-center justify-between max-w-7xl mx-auto">
          <div className="flex items-center space-x-4">
            <h2 className="text-lg font-semibold text-gray-900">
              Live Preview
            </h2>
            <div className="text-sm text-gray-500">
              {formData.industry} • {formData.businessCategory} • {formData.stylePreference}
            </div>
          </div>

          <div className="flex items-center space-x-4">
            {/* View Mode Selector */}
            <div className="flex items-center space-x-2 bg-gray-100 rounded-lg p-1">
              {(['desktop', 'tablet', 'mobile'] as ViewMode[]).map((mode) => (
                <button
                  key={mode}
                  onClick={() => setViewMode(mode)}
                  className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                    viewMode === mode
                      ? 'bg-white text-gray-900 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {mode.charAt(0).toUpperCase() + mode.slice(1)}
                </button>
              ))}
            </div>

            {/* Export Button */}
            {onExport && (
              <button
                onClick={onExport}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors text-sm font-medium"
              >
                Export
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Preview Content */}
      <div className="p-4">
        <div 
          className={`transition-all duration-300 ${getViewModeClasses()}`}
        >
          <div className="bg-white shadow-lg rounded-lg overflow-hidden">
            {/* Render sections based on layout hierarchy */}
            {content.layout.sections
              .sort((a, b) => a.order - b.order)
              .map((section) => (
                <div key={`${section.type}-${section.order}`}>
                  {generateComponent({
                    content,
                    section,
                    isEditing,
                    editValue,
                    onEditStart: handleEditStart,
                    onEditSave: handleEditSave,
                    onEditCancel: handleEditCancel,
                    setEditValue
                  })}
                </div>
              ))}
          </div>
        </div>
      </div>
    </div>
  );
}
