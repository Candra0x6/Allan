import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { AIGeneratedContent, LandingPageFormData } from './types';

/**
 * Utility function to merge Tailwind CSS classes
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/**
 * Color manipulation utilities
 */
export const colorUtils = {
  /**
   * Convert hex color to RGB
   */
  hexToRgb(hex: string): { r: number; g: number; b: number } | null {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
      r: parseInt(result[1], 16),
      g: parseInt(result[2], 16),
      b: parseInt(result[3], 16)
    } : null;
  },

  /**
   * Convert RGB to hex
   */
  rgbToHex(r: number, g: number, b: number): string {
    return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1);
  },

  /**
   * Lighten a color by a percentage
   */
  lighten(hex: string, percent: number): string {
    const rgb = this.hexToRgb(hex);
    if (!rgb) return hex;

    const amount = Math.round(2.55 * percent);
    const r = Math.min(255, rgb.r + amount);
    const g = Math.min(255, rgb.g + amount);
    const b = Math.min(255, rgb.b + amount);

    return this.rgbToHex(r, g, b);
  },

  /**
   * Darken a color by a percentage
   */
  darken(hex: string, percent: number): string {
    const rgb = this.hexToRgb(hex);
    if (!rgb) return hex;

    const amount = Math.round(2.55 * percent);
    const r = Math.max(0, rgb.r - amount);
    const g = Math.max(0, rgb.g - amount);
    const b = Math.max(0, rgb.b - amount);

    return this.rgbToHex(r, g, b);
  },

  /**
   * Check if a color is light or dark
   */
  isLight(hex: string): boolean {
    const rgb = this.hexToRgb(hex);
    if (!rgb) return true;

    const brightness = (rgb.r * 299 + rgb.g * 587 + rgb.b * 114) / 1000;
    return brightness > 128;
  },

  /**
   * Get contrast color (black or white) for a given background color
   */
  getContrastColor(hex: string): string {
    return this.isLight(hex) ? '#000000' : '#ffffff';
  },

  /**
   * Calculate color contrast ratio
   */
  getContrastRatio(color1: string, color2: string): number {
    const getLuminance = (hex: string): number => {
      const rgb = this.hexToRgb(hex);
      if (!rgb) return 0;

      const [r, g, b] = [rgb.r, rgb.g, rgb.b].map(c => {
        c = c / 255;
        return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
      });

      return 0.2126 * r + 0.7152 * g + 0.0722 * b;
    };

    const lum1 = getLuminance(color1);
    const lum2 = getLuminance(color2);
    const brightest = Math.max(lum1, lum2);
    const darkest = Math.min(lum1, lum2);

    return (brightest + 0.05) / (darkest + 0.05);
  }
};

/**
 * Text processing utilities
 */
export const textUtils = {
  /**
   * Truncate text to a specified length
   */
  truncate(text: string, length: number): string {
    if (text.length <= length) return text;
    return text.slice(0, length).trim() + '...';
  },

  /**
   * Convert text to title case
   */
  toTitleCase(text: string): string {
    return text.replace(/\w\S*/g, (txt) => 
      txt.charAt(0).toUpperCase() + txt.substr(1).toLowerCase()
    );
  },

  /**
   * Convert text to slug (URL-friendly)
   */
  toSlug(text: string): string {
    return text
      .toLowerCase()
      .replace(/[^\w ]+/g, '')
      .replace(/ +/g, '-');
  },

  /**
   * Extract first name from full name
   */
  getFirstName(fullName: string): string {
    return fullName.split(' ')[0];
  },

  /**
   * Count words in text
   */
  wordCount(text: string): number {
    return text.trim().split(/\s+/).length;
  },

  /**
   * Estimate reading time in minutes
   */
  readingTime(text: string, wordsPerMinute: number = 200): number {
    const words = this.wordCount(text);
    return Math.ceil(words / wordsPerMinute);
  },

  /**
   * Remove HTML tags from text
   */
  stripHtml(html: string): string {
    return html.replace(/<[^>]*>/g, '');
  }
};

/**
 * Validation helper functions
 */
export const validationUtils = {
  /**
   * Check if email is valid
   */
  isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  },

  /**
   * Check if URL is valid
   */
  isValidUrl(url: string): boolean {
    try {
      new URL(url);
      return true;
    } catch {
      return false;
    }
  },

  /**
   * Check if hex color is valid
   */
  isValidHexColor(hex: string): boolean {
    return /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/.test(hex);
  },

  /**
   * Check if string is not empty after trimming
   */
  isNotEmpty(value: string): boolean {
    return value.trim().length > 0;
  },

  /**
   * Check if value is within range
   */
  isInRange(value: number, min: number, max: number): boolean {
    return value >= min && value <= max;
  }
};

/**
 * Export utilities
 */
export const exportUtils = {
  /**
   * Generate HTML from content
   */
  generateHTML(content: AIGeneratedContent, formData: LandingPageFormData): string {
    const cssVariables = `
      :root {
        --primary-color: ${content.styling.colorPalette.primary};
        --secondary-color: ${content.styling.colorPalette.secondary};
        --accent-color: ${content.styling.colorPalette.accent};
        --background-color: ${content.styling.colorPalette.background};
        --surface-color: ${content.styling.colorPalette.surface};
        --text-primary: ${content.styling.colorPalette.text.primary};
        --text-secondary: ${content.styling.colorPalette.text.secondary};
        --text-muted: ${content.styling.colorPalette.text.muted};
        --font-heading: ${content.styling.typography.fontFamily.heading};
        --font-body: ${content.styling.typography.fontFamily.body};
        --border-radius: ${content.styling.borderRadius};
      }
    `;

    const html = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>${content.copywriting.headline}</title>
    <style>
        ${cssVariables}
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body { font-family: var(--font-body); line-height: 1.6; color: var(--text-primary); }
        .container { max-width: 1200px; margin: 0 auto; padding: 0 20px; }
        /* Add more styles as needed */
    </style>
</head>
<body>
    <header style="background-color: var(--surface-color); padding: 1rem 0;">
        <div class="container">
            <h1 style="color: var(--primary-color); font-family: var(--font-heading);">
                ${content.copywriting.headline.split(' ')[0]}
            </h1>
        </div>
    </header>
    
    <main>
        <section style="background-color: var(--background-color); padding: 4rem 0; text-align: center;">
            <div class="container">
                <h1 style="font-size: 3rem; margin-bottom: 1rem; font-family: var(--font-heading);">
                    ${content.copywriting.headline}
                </h1>
                <p style="font-size: 1.25rem; margin-bottom: 2rem; color: var(--text-secondary);">
                    ${content.copywriting.subheadline}
                </p>
                <p style="margin-bottom: 3rem; color: var(--text-muted);">
                    ${content.copywriting.heroDescription}
                </p>
                <button style="background-color: var(--accent-color); color: white; padding: 1rem 2rem; border: none; border-radius: var(--border-radius); font-size: 1.125rem; cursor: pointer;">
                    ${content.copywriting.ctaText}
                </button>
            </div>
        </section>
    </main>
    
    <footer style="background-color: var(--surface-color); padding: 2rem 0; text-align: center;">
        <div class="container">
            <p style="color: var(--text-muted);">${content.copywriting.footerText}</p>
        </div>
    </footer>
</body>
</html>`;

    return html;
  },

  /**
   * Download content as file
   */
  downloadFile(content: string, filename: string, mimeType: string = 'text/plain'): void {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  },

  /**
   * Generate CSS from styling rules
   */
  generateCSS(content: AIGeneratedContent): string {
    return `
/* Generated CSS Variables */
:root {
  --primary-color: ${content.styling.colorPalette.primary};
  --secondary-color: ${content.styling.colorPalette.secondary};
  --accent-color: ${content.styling.colorPalette.accent};
  --background-color: ${content.styling.colorPalette.background};
  --surface-color: ${content.styling.colorPalette.surface};
  --text-primary: ${content.styling.colorPalette.text.primary};
  --text-secondary: ${content.styling.colorPalette.text.secondary};
  --text-muted: ${content.styling.colorPalette.text.muted};
  --font-heading: ${content.styling.typography.fontFamily.heading};
  --font-body: ${content.styling.typography.fontFamily.body};
  --border-radius: ${content.styling.borderRadius};
  --section-spacing: ${content.styling.spacing.sections};
  --component-spacing: ${content.styling.spacing.components};
  --element-spacing: ${content.styling.spacing.elements};
}

/* Base Styles */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: var(--font-body);
  line-height: 1.6;
  color: var(--text-primary);
  background-color: var(--background-color);
}

h1, h2, h3, h4, h5, h6 {
  font-family: var(--font-heading);
  line-height: 1.2;
}

.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 1rem;
}

.btn {
  background-color: var(--accent-color);
  color: white;
  padding: 0.75rem 1.5rem;
  border: none;
  border-radius: var(--border-radius);
  font-size: 1rem;
  cursor: pointer;
  transition: opacity 0.2s;
}

.btn:hover {
  opacity: 0.9;
}
`;
  }
};

/**
 * LocalStorage utilities
 */
export const storageUtils = {
  /**
   * Save data to localStorage with error handling
   */
  save<T>(key: string, data: T): boolean {
    try {
      localStorage.setItem(key, JSON.stringify(data));
      return true;
    } catch (error) {
      console.error('Failed to save to localStorage:', error);
      return false;
    }
  },

  /**
   * Load data from localStorage with error handling
   */
  load<T>(key: string): T | null {
    try {
      const item = localStorage.getItem(key);
      return item ? JSON.parse(item) : null;
    } catch (error) {
      console.error('Failed to load from localStorage:', error);
      return null;
    }
  },

  /**
   * Remove item from localStorage
   */
  remove(key: string): boolean {
    try {
      localStorage.removeItem(key);
      return true;
    } catch (error) {
      console.error('Failed to remove from localStorage:', error);
      return false;
    }
  },

  /**
   * Clear all localStorage data
   */
  clear(): boolean {
    try {
      localStorage.clear();
      return true;
    } catch (error) {
      console.error('Failed to clear localStorage:', error);
      return false;
    }
  },

  /**
   * Check if localStorage is available
   */
  isAvailable(): boolean {
    try {
      const test = '__localStorage_test__';
      localStorage.setItem(test, test);
      localStorage.removeItem(test);
      return true;
    } catch {
      return false;
    }
  }
};

/**
 * Responsive design utilities
 */
export const responsiveUtils = {
  /**
   * Get responsive classes based on screen size
   */
  getResponsiveClasses(base: string, sm?: string, md?: string, lg?: string, xl?: string): string {
    const classes = [base];
    if (sm) classes.push(`sm:${sm}`);
    if (md) classes.push(`md:${md}`);
    if (lg) classes.push(`lg:${lg}`);
    if (xl) classes.push(`xl:${xl}`);
    return classes.join(' ');
  },

  /**
   * Check if device is mobile
   */
  isMobile(): boolean {
    return window.innerWidth < 768;
  },

  /**
   * Check if device is tablet
   */
  isTablet(): boolean {
    return window.innerWidth >= 768 && window.innerWidth < 1024;
  },

  /**
   * Check if device is desktop
   */
  isDesktop(): boolean {
    return window.innerWidth >= 1024;
  },

  /**
   * Get current breakpoint
   */
  getCurrentBreakpoint(): 'mobile' | 'tablet' | 'desktop' {
    if (this.isMobile()) return 'mobile';
    if (this.isTablet()) return 'tablet';
    return 'desktop';
  }
};

/**
 * Performance optimization utilities
 */
export const performanceUtils = {
  /**
   * Debounce function calls
   */
  debounce<T extends (...args: any[]) => any>(
    func: T,
    wait: number
  ): (...args: Parameters<T>) => void {
    let timeout: NodeJS.Timeout;
    return (...args: Parameters<T>) => {
      clearTimeout(timeout);
      timeout = setTimeout(() => func(...args), wait);
    };
  },

  /**
   * Throttle function calls
   */
  throttle<T extends (...args: any[]) => any>(
    func: T,
    limit: number
  ): (...args: Parameters<T>) => void {
    let inThrottle: boolean;
    return (...args: Parameters<T>) => {
      if (!inThrottle) {
        func(...args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    };
  },

  /**
   * Lazy load images
   */
  lazyLoadImage(img: HTMLImageElement, src: string): void {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          img.src = src;
          observer.unobserve(img);
        }
      });
    });
    observer.observe(img);
  }
};

/**
 * Format utilities
 */
export const formatUtils = {
  /**
   * Format date to readable string
   */
  formatDate(date: Date): string {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    }).format(date);
  },

  /**
   * Format number with commas
   */
  formatNumber(num: number): string {
    return new Intl.NumberFormat('en-US').format(num);
  },

  /**
   * Format currency
   */
  formatCurrency(amount: number, currency: string = 'USD'): string {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency
    }).format(amount);
  },

  /**
   * Format file size
   */
  formatFileSize(bytes: number): string {
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    if (bytes === 0) return '0 Bytes';
    const i = Math.floor(Math.log(bytes) / Math.log(1024));
    return Math.round(bytes / Math.pow(1024, i) * 100) / 100 + ' ' + sizes[i];
  }
};

/**
 * Generate unique ID
 */
export function generateId(): string {
  return Math.random().toString(36).substr(2, 9);
}

/**
 * Sleep utility for async operations
 */
export function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * Copy text to clipboard
 */
export async function copyToClipboard(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch (error) {
    console.error('Failed to copy to clipboard:', error);
    return false;
  }
}
