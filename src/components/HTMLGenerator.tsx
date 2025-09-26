'use client';

import { useState } from 'react';
import { LandingPageFormData, HTMLGenerationResult } from '@/lib/types';

interface HTMLGeneratorProps {
  formData: LandingPageFormData;
}

export default function HTMLGenerator({ formData }: HTMLGeneratorProps) {
  const [htmlResult, setHtmlResult] = useState<HTMLGenerationResult | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'preview' | 'html' | 'css'>('preview');

  const generateHTML = async () => {
    setIsGenerating(true);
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
    } catch (err: any) {
      setError(err.message || 'An error occurred while generating HTML/CSS');
      console.error('HTML generation error:', err);
    } finally {
      setIsGenerating(false);
    }
  };

  const downloadHTML = () => {
    if (!htmlResult) return;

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
    a.download = 'landing-page.html';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const downloadCSS = () => {
    if (!htmlResult) return;

    const blob = new Blob([htmlResult.css], { type: 'text/css' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'styles.css';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const openPreviewInNewTab = () => {
    if (!htmlResult) return;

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
  };

  return (
    <div className="w-full max-w-6xl mx-auto p-6 bg-white rounded-lg shadow-lg">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">
          HTML & CSS Generator
        </h2>
        
        {!htmlResult && (
          <button
            onClick={generateHTML}
            disabled={isGenerating}
            className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white px-6 py-3 rounded-lg font-medium transition-colors flex items-center gap-2"
          >
            {isGenerating ? (
              <>
                <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                Generating...
              </>
            ) : (
              'Generate HTML & CSS'
            )}
          </button>
        )}

        {error && (
          <div className="mt-4 p-4 bg-red-50 border border-red-200 rounded-lg">
            <p className="text-red-700">{error}</p>
          </div>
        )}
      </div>

      {htmlResult && (
        <div className="space-y-6">
          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3">
            <button
              onClick={openPreviewInNewTab}
              className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
            >
              Open Preview in New Tab
            </button>
            <button
              onClick={downloadHTML}
              className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
            >
              Download HTML
            </button>
            <button
              onClick={downloadCSS}
              className="bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 rounded-lg font-medium transition-colors"
            >
              Download CSS
            </button>
            <button
              onClick={generateHTML}
              disabled={isGenerating}
              className="bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white px-4 py-2 rounded-lg font-medium transition-colors"
            >
              Regenerate
            </button>
          </div>

          {/* Tab Navigation */}
          <div className="border-b border-gray-200">
            <nav className="-mb-px flex space-x-8">
              {[
                { key: 'preview', label: 'Preview' },
                { key: 'html', label: 'HTML Code' },
                { key: 'css', label: 'CSS Code' }
              ].map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => setActiveTab(tab.key as any)}
                  className={`py-2 px-1 border-b-2 font-medium text-sm ${
                    activeTab === tab.key
                      ? 'border-blue-500 text-blue-600'
                      : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </nav>
          </div>

          {/* Tab Content */}
          <div className="mt-6">
            {activeTab === 'preview' && (
              <div className="border border-gray-300 rounded-lg overflow-hidden">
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
            )}

            {activeTab === 'html' && (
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
                <pre className="p-4 bg-gray-900 text-green-400 text-sm overflow-auto h-96">
                  <code>{htmlResult.html}</code>
                </pre>
              </div>
            )}

            {activeTab === 'css' && (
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
                <pre className="p-4 bg-gray-900 text-blue-400 text-sm overflow-auto h-96">
                  <code>{htmlResult.css}</code>
                </pre>
              </div>
            )}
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
      )}
    </div>
  );
}
