
'use client';

import { useState } from 'react';
import LandingPageForm from '@/components/LandingPageForm';
import PreviewContainer from '@/components/PreviewContainer';
import HTMLGenerator from '@/components/HTMLGenerator';
import { LandingPageFormData, AIGeneratedContent, HTMLGenerationResult } from '@/lib/types';
import { geminiService } from '@/lib/gemini';

type ViewMode = 'preview' | 'html-css';

export default function Home() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedContent, setGeneratedContent] = useState<AIGeneratedContent | null>(null);
  const [formData, setFormData] = useState<LandingPageFormData | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<ViewMode>('preview');
  const [htmlResult, setHtmlResult] = useState<HTMLGenerationResult | null>(null);
  const [isGeneratingHTML, setIsGeneratingHTML] = useState(false);

  const handleFormSubmit = async (data: LandingPageFormData) => {
    setIsGenerating(true);
    setError(null);
    
    try {
      console.log('Generating landing page with data:', data);
      
      // Store form data for preview
      setFormData(data);
      
      // Generate content using Gemini API
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });
      const content = await response.json();
      console.log('Generated content:', content);
      setGeneratedContent(content);

    } catch (err: any) {
      console.error('Error generating content:', err);
      setError(err.message || 'Failed to generate landing page content');
    } finally {
      setIsGenerating(false);
    }
  };

  const handleContentEdit = (section: string, field: string, value: string) => {
    if (!generatedContent) return;
    
    // Update the generated content with the edited value
    const updatedContent = { ...generatedContent };
    
    if (section === 'hero' && field === 'headline') {
      updatedContent.copywriting.headline = value;
    }
    // Add more edit handlers as needed
    
    setGeneratedContent(updatedContent);
  };

  const handleGenerateHTML = async () => {
    if (!formData) return;
    
    setIsGeneratingHTML(true);
    setError(null);
    
    try {
      const response = await fetch('/api/generate-html', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to generate HTML/CSS');
      }
      
      const result: HTMLGenerationResult = await response.json();
      setHtmlResult(result);
      setViewMode('html-css');
    } catch (err: any) {
      setError(err.message || 'Failed to generate HTML/CSS');
    } finally {
      setIsGeneratingHTML(false);
    }
  };

  const handleExport = () => {
    if (viewMode === 'html-css' && htmlResult) {
      // Export HTML/CSS
      const completeHTML = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Generated Landing Page</title>
    <style>
        ${htmlResult.css}
    </style>
</head>
${htmlResult.html.includes('<body') ? htmlResult.html.substring(htmlResult.html.indexOf('<body')) : `<body>${htmlResult.html}</body>`}
</html>`;

      const blob = new Blob([completeHTML], { type: 'text/html' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `landing-page-${formData?.industry}-${Date.now()}.html`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    } else if (generatedContent && formData) {
      // Export JSON data
      const exportData = {
        content: generatedContent,
        formData: formData,
        timestamp: new Date().toISOString()
      };
      
      const blob = new Blob([JSON.stringify(exportData, null, 2)], {
        type: 'application/json'
      });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `landing-page-${formData.industry}-${Date.now()}.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {!generatedContent || !formData ? (
        <div className="py-8">
          <div className="max-w-7xl mx-auto px-4">
            <LandingPageForm onSubmit={handleFormSubmit} isLoading={isGenerating} />
          </div>
        </div>
      ) : (
        <div className="space-y-0">
        {/* Action Bar */}
        <div className="bg-white border-b border-gray-200 px-4 py-3">
          <div className="max-w-7xl mx-auto flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <h2 className="text-xl font-bold text-green-600">
                🎉 Landing Page Generated!
              </h2>
              <div className="text-sm text-gray-600">
                {formData.industry} • {formData.businessCategory} • {formData.stylePreference}
              </div>
            </div>
            <div className="flex items-center space-x-4">
              {/* View Mode Toggle */}
              <div className="flex items-center space-x-2 bg-gray-100 rounded-lg p-1">
                <button
                  onClick={() => setViewMode('preview')}
                  className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                    viewMode === 'preview'
                      ? 'bg-white text-gray-900 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  Preview
                </button>
                <button
                  onClick={() => {
                    if (!htmlResult) {
                      handleGenerateHTML();
                    } else {
                      setViewMode('html-css');
                    }
                  }}
                  disabled={isGeneratingHTML}
                  className={`px-3 py-1 rounded-md text-sm font-medium transition-colors ${
                    viewMode === 'html-css'
                      ? 'bg-white text-gray-900 shadow-sm'
                      : 'text-gray-600 hover:text-gray-900'
                  } disabled:opacity-50`}
                >
                  {isGeneratingHTML ? 'Generating...' : 'HTML/CSS'}
                </button>
              </div>
              
              <button
                onClick={() => {
                  setGeneratedContent(null);
                  setFormData(null);
                  setHtmlResult(null);
                  setError(null);
                  setViewMode('preview');
                }}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
              >
                Generate New Page
              </button>
            </div>
        </div>

        {/* Content Container */}
        {viewMode === 'preview' ? (
          <PreviewContainer
            content={generatedContent}
            formData={formData}
            onEdit={handleContentEdit}
            onExport={handleExport}
          />
        ) : (
          <div className="p-4">
            <div className="max-w-6xl mx-auto">
              {htmlResult ? (
                <div className="w-full max-w-6xl mx-auto p-6 bg-white rounded-lg shadow-lg">
                  <div className="mb-6">
                    <h2 className="text-2xl font-bold text-gray-800 mb-4">
                      Generated HTML & CSS
                    </h2>
                    
                    {/* Action Buttons */}
                    <div className="flex flex-wrap gap-3 mb-6">
                      <button
                        onClick={() => {
                          const completeHTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Landing Page Preview</title>
  <style>
      ${htmlResult.css}
  </style>
</head>
${htmlResult.html.includes('<body') ? htmlResult.html.substring(htmlResult.html.indexOf('<body')) : `<body>${htmlResult.html}</body>`}
</html>`;
                          const newWindow = window.open();
                          if (newWindow) {
                            newWindow.document.write(completeHTML);
                            newWindow.document.close();
                          }
                        }}
                        className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
                      >
                        Open Preview in New Tab
                      </button>
                      <button
                        onClick={handleExport}
                        className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
                      >
                        Download HTML
                      </button>
                      <button
                        onClick={handleGenerateHTML}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
                      >
                        Regenerate
                      </button>
                    </div>

                    {/* Preview iframe */}
                    <div className="border border-gray-300 rounded-lg overflow-hidden mb-6">
                      <div className="bg-gray-50 px-4 py-2 border-b border-gray-300">
                        <span className="text-sm text-gray-600">Live Preview</span>
                      </div>
                      <iframe
                        srcDoc={`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Preview</title>
  <style>${htmlResult.css}</style>
</head>
${htmlResult.html.includes('<body') ? htmlResult.html.substring(htmlResult.html.indexOf('<body')) : `<body>${htmlResult.html}</body>`}
</html>`}
                        className="w-full h-96 border-0"
                        title="Landing Page Preview"
                      />
                    </div>

                    {/* Code Display */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                      <div className="border border-gray-300 rounded-lg overflow-hidden">
                        <div className="bg-gray-50 px-4 py-2 border-b border-gray-300 flex justify-between items-center">
                          <span className="text-sm text-gray-600">HTML Code</span>
                          <button
                            onClick={() => navigator.clipboard.writeText(htmlResult.html)}
                            className="text-xs bg-gray-200 hover:bg-gray-300 px-2 py-1 rounded"
                          >
                            Copy
                          </button>
                        </div>
                        <pre className="p-4 bg-gray-900 text-green-400 text-sm overflow-auto h-64">
                          <code>{htmlResult.html}</code>
                        </pre>
                      </div>

                      <div className="border border-gray-300 rounded-lg overflow-hidden">
                        <div className="bg-gray-50 px-4 py-2 border-b border-gray-300 flex justify-between items-center">
                          <span className="text-sm text-gray-600">CSS Code</span>
                          <button
                            onClick={() => navigator.clipboard.writeText(htmlResult.css)}
                            className="text-xs bg-gray-200 hover:bg-gray-300 px-2 py-1 rounded"
                          >
                            Copy
                          </button>
                        </div>
                        <pre className="p-4 bg-gray-900 text-blue-400 text-sm overflow-auto h-64">
                          <code>{htmlResult.css}</code>
                        </pre>
                      </div>
                    </div>

                    {/* Metadata */}
                    <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                      <h3 className="text-lg font-semibold text-gray-800 mb-2">Generation Details</h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
                        <div>
                          <strong>Generated:</strong> {new Date(htmlResult.metadata.generatedAt).toLocaleString()}
                        </div>
                        <div>
                          <strong>Industry:</strong> {htmlResult.metadata.formData.industry}
                        </div>
                        <div>
                          <strong>Business Category:</strong> {htmlResult.metadata.formData.businessCategory}
                        </div>
                        <div>
                          <strong>Target Audience:</strong> {htmlResult.metadata.formData.targetAudience}
                        </div>
                        <div>
                          <strong>Style:</strong> {htmlResult.metadata.formData.stylePreference}
                        </div>
                        <div>
                          <strong>Sections:</strong> {htmlResult.metadata.sections.join(', ')}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="text-center py-8">
                  <div className="animate-spin rounded-full h-8 w-8 border-2 border-blue-600 border-t-transparent mx-auto mb-4"></div>
                  <p className="text-gray-600">Generating HTML and CSS...</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    

    {/* Error Display */}
    {error && (
      <div className="fixed bottom-4 right-4 max-w-md p-4 bg-red-50 border border-red-200 rounded-md shadow-lg">
        <div className="flex">
          <div className="ml-3">
            <h3 className="text-sm font-medium text-red-800">
              Error generating content
            </h3>
            <div className="mt-2 text-sm text-red-700">
              <p>{error}</p>
            </div>
            <button
              onClick={() => setError(null)}
              className="mt-2 text-xs text-red-600 hover:text-red-800"
            >
              Dismiss
            </button>
          </div>
        </div>
      </div>
    )}
  </div>
  )}
    </div>
  );
}
