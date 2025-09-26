import { LandingPageFormData } from '@/lib/types';
import { NextRequest, NextResponse } from 'next/server';
import { geminiService } from '@/lib/gemini';

export async function POST(request: NextRequest) {
  try {
    const formData: LandingPageFormData = await request.json();
    
    // Validate input data
    if (!formData.industry || !formData.businessCategory || !formData.targetAudience) {
      return NextResponse.json(
        { error: 'Missing required form data' },
        { status: 400 }
      );
    }

    console.log('Generating complete HTML/CSS for:', {
      industry: formData.industry,
      businessCategory: formData.businessCategory,
      targetAudience: formData.targetAudience,
      stylePreference: formData.stylePreference
    });

    const htmlResult = await geminiService.generateCompleteHTML(formData);
    
    console.log('Successfully generated complete HTML/CSS');
    return NextResponse.json(htmlResult);

  } catch (error: any) {
    console.error('Error generating HTML/CSS:', error);
    
    // Handle specific Gemini API errors
    if (error.message?.includes('API key') || error.message?.includes('PERMISSION_DENIED')) {
      return NextResponse.json(
        { error: 'Invalid API key configuration' },
        { status: 401 }
      );
    }
    
    if (error.message?.includes('quota') || error.message?.includes('limit')) {
      return NextResponse.json(
        { error: 'API quota exceeded. Please try again later.' },
        { status: 429 }
      );
    }

    return NextResponse.json(
      { error: 'Failed to generate HTML/CSS. Please try again.' },
      { status: 500 }
    );
  }
}
