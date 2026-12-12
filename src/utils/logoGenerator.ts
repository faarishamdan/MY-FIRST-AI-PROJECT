import { GeneratedLogoItem } from '../types';

/**
 * Creates an interactive SVG GeneratedLogoItem with modern geometry and vector typography
 */
export function generateVectorLogo(
  rawBrandName: string,
  rawPrompt?: string,
  primaryColor = '#6366F1',
  secondaryColor = '#06B6D4'
): GeneratedLogoItem {
  const cleanBrand =
    rawBrandName
      .replace(
        /^(design|create|make|generate)\s+(a\s+)?(modern\s+)?(vector\s+)?logo\s*(and\s+brand\s+identity\s+concept\s*)?(for|of)?\s*/i,
        ''
      )
      .replace(/["']/g, '')
      .trim() || 'ACME';
  const displayBrand = cleanBrand.toUpperCase();

  const svgMarkup = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 320" width="100%" height="100%">
  <defs>
    <linearGradient id="logoGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${primaryColor}" />
      <stop offset="100%" stop-color="${secondaryColor}" />
    </linearGradient>
    <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
      <feGaussianBlur stdDeviation="8" result="blur" />
      <feComposite in="SourceGraphic" in2="blur" operator="over" />
    </filter>
  </defs>
  <rect width="400" height="320" rx="36" fill="#0A0D18" />
  <g transform="translate(200, 110)">
    <!-- Apex Outer Ring -->
    <circle cx="0" cy="0" r="54" stroke="url(#logoGrad)" stroke-width="8" fill="none" opacity="0.8" />
    <!-- Glowing Core Facets -->
    <path d="M0 -34 L30 18 L-30 18 Z" fill="url(#logoGrad)" filter="url(#glow)" opacity="0.9" />
    <path d="M0 34 L-30 -18 L30 -18 Z" fill="url(#logoGrad)" opacity="0.4" />
    <!-- Center Spark -->
    <circle cx="0" cy="0" r="8" fill="#FFFFFF" />
  </g>
  <!-- Wordmark -->
  <text x="200" y="215" font-family="system-ui, -apple-system, sans-serif" font-size="28" font-weight="800" letter-spacing="4" fill="#FFFFFF" text-anchor="middle">${displayBrand}</text>
  <text x="200" y="245" font-family="system-ui, -apple-system, sans-serif" font-size="11" font-weight="600" letter-spacing="6" fill="#818CF8" text-anchor="middle">INNOVATE THE FUTURE</text>
</svg>`;

  const dataUrl = `data:image/svg+xml;utf8,${encodeURIComponent(svgMarkup)}`;

  return {
    id: 'logo_' + Date.now(),
    url: dataUrl,
    brandName: displayBrand,
    tagline: 'INNOVATE THE FUTURE',
    prompt: rawPrompt || `${displayBrand} modern geometric vector emblem`,
    style: 'Modern Neo-Geometric',
    palette: 'electric-indigo-cyan',
    containerShape: 'rounded-box',
    layoutForm: 'stacked',
    fontFamily: 'sans',
    primaryColor,
    secondaryColor,
    timestamp: Date.now(),
    model: 'le-flou-vector-svg-v3',
  };
}
