'use client';

import React, { useState } from 'react';
import { 
  LandingPageFormData, 
  INDUSTRIES, 
  BUSINESS_CATEGORIES, 
  STYLE_PREFERENCES,
  StylePreference 
} from '@/lib/types';

interface LandingPageFormProps {
  onSubmit: (data: LandingPageFormData) => void;
  isLoading?: boolean;
}

export default function LandingPageForm({ onSubmit, isLoading = false }: LandingPageFormProps) {
  const [formData, setFormData] = useState<LandingPageFormData>({
    industry: '',
    businessCategory: '',
    targetAudience: '',
    stylePreference: 'modern',
  });

  const [errors, setErrors] = useState<Partial<LandingPageFormData>>({});

  const validateForm = (): boolean => {
    const newErrors: Partial<LandingPageFormData> = {};

    if (!formData.industry) {
      newErrors.industry = 'Please select an industry';
    }

    if (!formData.businessCategory) {
      newErrors.businessCategory = 'Please select a business category';
    }

    if (!formData.targetAudience.trim()) {
      newErrors.targetAudience = 'Please describe your target audience';
    } else if (formData.targetAudience.trim().length < 3) {
      newErrors.targetAudience = 'Target audience description must be at least 3 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  const handleInputChange = (field: keyof LandingPageFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  return (
    <div className="max-w-2xl mx-auto p-6 bg-white rounded-lg shadow-lg">
      <div className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          AI Landing Page Builder
        </h1>
        <p className="text-gray-600">
          Generate a complete landing page tailored to your business in minutes
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Industry Selection */}
        <div>
          <label htmlFor="industry" className="block text-sm font-medium text-gray-700 mb-2">
            Industry *
          </label>
          <select
            id="industry"
            value={formData.industry}
            onChange={(e) => handleInputChange('industry', e.target.value)}
            className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
              errors.industry ? 'border-red-500' : 'border-gray-300'
            }`}
          >
            <option value="">Select your industry</option>
            {INDUSTRIES.map((industry) => (
              <option key={industry.value} value={industry.value}>
                {industry.label}
              </option>
            ))}
          </select>
          {errors.industry && (
            <p className="mt-1 text-sm text-red-600">{errors.industry}</p>
          )}
        </div>

        {/* Business Category Selection */}
        <div>
          <label htmlFor="businessCategory" className="block text-sm font-medium text-gray-700 mb-2">
            Business Category *
          </label>
          <select
            id="businessCategory"
            value={formData.businessCategory}
            onChange={(e) => handleInputChange('businessCategory', e.target.value)}
            className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
              errors.businessCategory ? 'border-red-500' : 'border-gray-300'
            }`}
          >
            <option value="">Select your business category</option>
            {BUSINESS_CATEGORIES.map((category) => (
              <option key={category.value} value={category.value}>
                {category.label}
              </option>
            ))}
          </select>
          {errors.businessCategory && (
            <p className="mt-1 text-sm text-red-600">{errors.businessCategory}</p>
          )}
        </div>

        {/* Target Audience Input */}
        <div>
          <label htmlFor="targetAudience" className="block text-sm font-medium text-gray-700 mb-2">
            Target Audience *
          </label>
          <textarea
            id="targetAudience"
            value={formData.targetAudience}
            onChange={(e) => handleInputChange('targetAudience', e.target.value)}
            placeholder="Describe your target audience (e.g., Young professionals aged 25-35 who value sustainability and convenience)"
            rows={3}
            className={`w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none ${
              errors.targetAudience ? 'border-red-500' : 'border-gray-300'
            }`}
          />
          {errors.targetAudience && (
            <p className="mt-1 text-sm text-red-600">{errors.targetAudience}</p>
          )}
        </div>

        {/* Style Preference Selection */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-3">
            Style Preference *
          </label>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
            {STYLE_PREFERENCES.map((style) => (
              <label
                key={style.value}
                className={`relative flex items-center justify-center p-4 border-2 rounded-lg cursor-pointer transition-all hover:border-blue-300 ${
                  formData.stylePreference === style.value
                    ? 'border-blue-500 bg-blue-50 text-blue-700'
                    : 'border-gray-200 hover:bg-gray-50'
                }`}
              >
                <input
                  type="radio"
                  name="stylePreference"
                  value={style.value}
                  checked={formData.stylePreference === style.value}
                  onChange={(e) => handleInputChange('stylePreference', e.target.value as StylePreference)}
                  className="sr-only"
                />
                <span className="font-medium">{style.label}</span>
                {formData.stylePreference === style.value && (
                  <div className="absolute top-2 right-2 w-4 h-4 bg-blue-500 rounded-full flex items-center justify-center">
                    <div className="w-2 h-2 bg-white rounded-full"></div>
                  </div>
                )}
              </label>
            ))}
          </div>
        </div>

        {/* Submit Button */}
        <div className="pt-4">
          <button
            type="submit"
            disabled={isLoading}
            className={`w-full py-3 px-4 rounded-md font-medium text-white transition-colors ${
              isLoading
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2'
            }`}
          >
            {isLoading ? (
              <div className="flex items-center justify-center">
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                Generating Landing Page...
              </div>
            ) : (
              'Generate Landing Page'
            )}
          </button>
        </div>
      </form>
    </div>
  );
}
