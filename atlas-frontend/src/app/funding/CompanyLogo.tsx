import React from 'react';

interface CompanyLogoProps {
  companyId?: string;
  companyName?: string;
  fallbackEmoji?: string;
  className?: string;
}

export default function CompanyLogo({ companyId, companyName, fallbackEmoji, className = "w-5 h-5 text-gray-800" }: CompanyLogoProps) {
  // Normalize key to find correct logo
  const key = (companyId || companyName || "").toLowerCase().trim().replace(/[\s\-_()]+/g, "");

  // Render original high-fidelity SVGs matching the brand designs
  switch (key) {
    case "openai":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className={className}>
          <path 
            d="M12 21.5C10.12 21.5 8.35 20.75 7.02 19.43L7.73 18.72C8.87 19.86 10.38 20.5 12 20.5C16.69 20.5 20.5 16.69 20.5 12C20.5 10.38 19.86 8.87 18.72 7.73L19.43 7.02C20.75 8.35 21.5 10.12 21.5 12C21.5 17.25 17.25 21.5 12 21.5Z" 
            fill="currentColor" 
            opacity="0.1" 
          />
          <path 
            d="M16.5 10c.8-.5 1.5-1.3 1.5-2.2 0-1.7-1.3-3-3-3-.7 0-1.4.3-1.8.8C12.7 5.1 11.9 4.8 11 4.8c-1.7 0-3 1.3-3 3 0 .7.3 1.4.8 1.8C8.3 10.1 8 10.9 8 11.8c0 1.7 1.3 3 3 3 .7 0 1.4-.3 1.8-.8.5.5 1.3.8 2.2.8 1.7 0 3-1.3 3-3 0-.7-.3-1.4-.8-1.8z" 
            stroke="currentColor" 
            strokeWidth="1" 
            fill="none" 
            opacity="0.2"
          />
          {/* OpenAI Signature Curved Hex Swirl Layout */}
          <path 
            d="M16.2 13.9c-.3-.2-.5-.1-.7.1-.6.7-1.5 1.2-2.5 1.2-1.3 0-2.4-.8-2.8-2l-.1-.3h4.6c.3 0 .6-.2.6-.5 0-.4-.3-.7-.6-.7h-4.7l.1-.3c.4-1.2 1.5-2 2.8-2 1 0 1.9.5 2.5 1.2.2.2.4.3.7.1.3-.2.3-.5.1-.7-.8-1-2.1-1.6-3.4-1.6-1.9 0-3.5 1.2-4.1 2.9l-.1.4H7.2c-.3 0-.5.2-.5.5s.2.5.5.5h4.4l.1.4c.6 1.7 2.2 2.9 4.1 2.9 1.3 0 2.6-.6 3.4-1.6.2-.2.2-.5-.1-.7z"
            fill="currentColor"
            stroke="none"
          />
          <circle cx="12" cy="12" r="1" fill="currentColor" />
        </svg>
      );

    case "anthropic":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1.68 15h-3.36l-.92 2.5H7.54l3.96-10.5h1l3.96 10.5h-1.86l-.92-2.5zm-1.68-4.57L10.87 15h2.26L12 12.43z" />
        </svg>
      );

    case "perplexity":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className={className}>
          <circle cx="12" cy="12" r="10" strokeWidth="1.5" stroke="currentColor" strokeDasharray="3 3" className="text-gray-200" />
          <path d="M12 4v16M4 12h16M6.34 6.34l11.32 11.32M6.34 18.36L17.66 7.04" strokeWidth="2" />
          <circle cx="12" cy="12" r="2.5" fill="currentColor" />
        </svg>
      );

    case "cursor":
    case "anysphere":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          {/* Futuristic crisp pointing cursor with bracket shadow accent */}
          <path d="M5.5 3c-.27 0-.5.18-.56.44-.06.26.06.53.28.67l14 9c.2.13.46.12.65-.03.19-.15.26-.4.18-.62l-4-11C15.97 2.18 15.68 2 15.38 2c-.17 0-.34.06-.48.17l-9 7c-.23.18-.28.5-.11.73s.5.28.73.11l8.36-6.51 3.2 8.8L5.5 3z" opacity="0.3" />
          <path d="M4 2v14.5l4-4 3 6 2.5-1.25-3-6 5.5-.25L4 2z" />
        </svg>
      );

    case "elevenlabs":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          {/* Beautifully balanced tilted eleven bars, resembling wave stripes */}
          <rect x="6.5" y="4" width="3.5" height="16" rx="1.75" transform="rotate(-15 8.25 12)" />
          <rect x="14" y="4" width="3.5" height="16" rx="1.75" transform="rotate(-15 15.75 12)" />
        </svg>
      );

    case "mistralai":
    case "mistral":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className}>
          <defs>
            <linearGradient id="mistral-grad-a" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FF5A5F" />
              <stop offset="100%" stopColor="#FF7E40" />
            </linearGradient>
            <linearGradient id="mistral-grad-b" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#E02D3E" />
              <stop offset="100%" stopColor="#FF5A5F" />
            </linearGradient>
          </defs>
          {/* Exact multi-facet geometric orange origami paper kite design */}
          <path d="M12 2L4 9l8 7 8-7-8-7z" fill="url(#mistral-grad-a)" />
          <path d="M12 16L4 9l8 13V16z" fill="url(#mistral-grad-b)" />
          <path d="M12 16l8-7-8 13V16z" fill="url(#mistral-grad-b)" opacity="0.8" />
        </svg>
      );

    case "xai":
    case "grok":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          {/* Official minimalist math-line modern "X" logo */}
          <path d="M18.254 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );

    case "cognition":
    case "cognitionlabs":
    case "devin":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className={className}>
          {/* Devin stylized console chevron command block */}
          <polyline points="4 17 10 11 4 5" className="text-blue-600" />
          <line x1="12" y1="19" x2="20" y2="19" className="text-teal-500" strokeWidth="3" />
        </svg>
      );

    case "glean":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className={className}>
          {/* Glean search sparkle ring */}
          <circle cx="12" cy="12" r="9" className="text-teal-100" strokeWidth="1.5" />
          <path d="M12 7c0 2.2-1.8 4-4 4 2.2 0 4 1.8 4 4 0-2.2 1.8-4 4-4-2.2 0-4-1.8-4-4z" fill="#0D9488" stroke="none" />
        </svg>
      );

    case "harvey":
    case "harveyai":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className={className}>
          <line x1="12" y1="3" x2="12" y2="21" className="text-amber-800" />
          <line x1="5" y1="7" x2="19" y2="7" strokeWidth="2.5" className="text-amber-600" />
          <path d="M5 7l-2 7h4l-2-7zm14 0l-2 7h4l-2-7z" fill="currentColor" className="text-amber-500" stroke="none" />
          <line x1="8" y1="21" x2="16" y2="21" strokeWidth="3" className="text-amber-900" />
        </svg>
      );

    case "physicalintelligence":
    case "physical":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          {/* Clean pi symbol on premium dark coin backdrop */}
          <rect width="24" height="24" rx="6" className="text-gray-950" />
          <path d="M7 8h10m-8 0v8m6-8v7c0 .5.5 1 1 1" stroke="white" strokeWidth="2" strokeLinecap="round" fill="none" />
        </svg>
      );

    case "synthesia":
      return (
        <svg viewBox="0 0 24 24" fill="none" className={className}>
          <defs>
            <linearGradient id="synth-grad-x" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#A855F7" />
              <stop offset="100%" stopColor="#EC4899" />
            </linearGradient>
          </defs>
          <circle cx="9" cy="12" r="6" fill="url(#synth-grad-x)" opacity="0.85" />
          <circle cx="15" cy="12" r="6" fill="url(#synth-grad-x)" opacity="0.6" style={{ mixBlendMode: 'multiply' }} />
        </svg>
      );

    case "scaleai":
    case "scale":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" className={className}>
          {/* Scale AI clean pointer and vector anchor dots */}
          <line x1="4" y1="12" x2="15" y2="12" className="text-gray-900" />
          <circle cx="18" cy="12" r="3" fill="currentColor" className="text-emerald-500" stroke="none" />
        </svg>
      );

    case "microsoft":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <rect x="2" y="2" width="9.5" height="9.5" fill="#F25022" />
          <rect x="12.5" y="2" width="9.5" height="9.5" fill="#7FBA00" />
          <rect x="2" y="12.5" width="9.5" height="9.5" fill="#01A6F0" />
          <rect x="12.5" y="12.5" width="9.5" height="9.5" fill="#FFB900" />
        </svg>
      );

    case "google":
    case "deepmind":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          {/* Google clean dynamic brand icon */}
          <path d="M21.35 11.1h-9.17v2.73h6.51c-.33 1.56-1.56 2.95-3.24 3.5v2.9h5.13c3-2.76 4.77-6.84 4.77-11.64c0-.73-.08-1.5-.22-2.1c-.2.01-.2.01-.2 0z" fill="#4285F4" />
          <path d="M12.18 21.43c2.75 0 5.06-.92 6.75-2.5l-5.13-2.9c-1.39.95-3.17 1.5-4.99 1.5c-3.84 0-7.09-2.59-8.25-6.08H.3v3c1.73 3.45 5.3 5.98 9.88 5.98z" fill="#34A853" />
          <path d="M3.93 11.45c-.29-.88-.45-1.82-.45-2.8s.16-1.92.45-2.8v-3H.3C.19 4.3.09 5.86.09 8.65c0 2.79.1 4.35.21 5.8l3.63-3z" fill="#FBBC05" />
          <path d="M12.18.25c2.4 0 4.54.83 6.24 2.45l4.64-4.64C20.25-4.14 16.58-5 12.18-5C7.6-5 4.03-2.47 2.3.98l3.63 3c1.16-3.49 4.41-6.08 8.25-6.08z" fill="#EA4335" />
        </svg>
      );

    case "amazon":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          <path d="M15.4 12c-1.3-.2-3.1-.3-4.4-.3-1.6 0-3.3.4-3.3 2.1 0 1.2.9 1.8 2.1 1.8 1.4 0 2.8-.7 3.5-1.7V17c-.7.6-2.1 1-3.4 1-2.4 0-4-1.3-4-3.7 0-2.6 2.1-3.4 4.8-3.4 1.1 0 2.2.1 3.2.3v-.8c0-1.2-.7-1.9-2.2-1.9-1.2 0-2.6.4-3.5 1L5 8c1.3-1 3.2-1.5 5.1-1.5 3.5 0 5.3 1.7 5.3 4.9V15c0 1 .5 1.5 1 1.5.3 0 .6-.1 1-.3l.7 1.3c-.6.6-1.5 1-2.5 1-1.6 0-2.1-1.2-2.1-2.5H15.4z" />
          <path d="M4 19.5c4 2.5 12 2.5 16 0 .5-.3 1-.7.5-1.2-.4-.4-1-.2-1.4 0-3.5 2-10.5 2-14 0-.4-.2-1-.4-1.4 0-.5.5 0 .9.3 1.2z" fill="#FF9900" />
        </svg>
      );

    case "meta":
    case "metaai":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className={className}>
          <defs>
            <linearGradient id="meta-grad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#0081FB" />
              <stop offset="100%" stopColor="#5B51D8" />
            </linearGradient>
          </defs>
          <path d="M7.5 14.5c2.5 0 4.5-2.5 4.5-5s-2-5-4.5-5S3 7 3 9.5s2 5 4.5 5zm9 0c2.5 0 4.5-2.5 4.5-5s-2-5-4.5-5-4.5 2.5-4.5 5 2 5 4.5 5z" stroke="url(#meta-grad)" />
        </svg>
      );

    case "huggingface":
    case "hf":
      return (
        <span className="text-xl shrink-0 select-none">🤗</span>
      );

    case "vercel":
      return (
        <svg viewBox="0 0 24 24" fill="currentColor" className={className}>
          {/* Hand-uploaded original Vercel black triangle logo */}
          <path d="M24 22.525H0L12 1.475L24 22.525Z" />
        </svg>
      );

    default:
      // Generic beautiful dynamic logo based on the first letter of startup name inside a clean gradient circle
      const letter = companyName ? companyName.charAt(0).toUpperCase() : (companyId ? companyId.charAt(0).toUpperCase() : "?");
      return (
        <div className={`flex items-center justify-center rounded-xl bg-gradient-to-tr from-rose-500/10 to-amber-500/5 border border-rose-500/10 shrink-0 font-display font-black text-rose-500 text-xs text-center select-none ${className}`}>
          {letter}
        </div>
      );
  }
}
