import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  try {
    const { html, css } = await request.json();
    
    if (!html || !css) {
      return NextResponse.json(
        { error: 'Missing HTML or CSS content' },
        { status: 400 }
      );
    }

    // Combine HTML and CSS into a complete document
    const completeHTML = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Landing Page Preview</title>
    <style>
        ${css}
    </style>
</head>
${html.includes('<body') ? html.substring(html.indexOf('<body')) : `<body>${html}</body>`}
</html>`;

    return new NextResponse(completeHTML, {
      headers: {
        'Content-Type': 'text/html',
        'Cache-Control': 'no-cache, no-store, must-revalidate',
        'Pragma': 'no-cache',
        'Expires': '0'
      }
    });

  } catch (error: any) {
    console.error('Error generating preview:', error);
    return NextResponse.json(
      { error: 'Failed to generate preview' },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const html = searchParams.get('html');
  const css = searchParams.get('css');
  
  if (!html || !css) {
    return new NextResponse('Missing HTML or CSS parameters', { status: 400 });
  }

  try {
    // Decode the URL-encoded content
    const decodedHTML = decodeURIComponent(html);
    const decodedCSS = decodeURIComponent(css);

    // Combine HTML and CSS into a complete document
    const completeHTML = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Landing Page Preview</title>
    <style>
        ${decodedCSS}
    </style>
</head>
${decodedHTML.includes('<body') ? decodedHTML.substring(decodedHTML.indexOf('<body')) : `<body>${decodedHTML}</body>`}
</html>`;

    return new NextResponse(completeHTML, {
      headers: {
        'Content-Type': 'text/html',
        'Cache-Control': 'no-cache, no-store, must-revalidate',
        'Pragma': 'no-cache',
        'Expires': '0'
      }
    });

  } catch (error: any) {
    console.error('Error generating preview:', error);
    return new NextResponse('Failed to generate preview', { status: 500 });
  }
}
