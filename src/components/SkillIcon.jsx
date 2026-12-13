const iconMap = {
  Python: (
    <svg className="w-4 h-4 shrink-0" viewBox="0 0 128 128">
      <path fill="#3776AB" d="M63.4 2c-15.4.1-24.1 4.2-24.1 13.8v9.4h24.7v3.1H30c-7.2 0-13.5 4.3-15.4 12.5-2.3 9.4-2.4 15.3 0 25.1 1.8 7.3 5.9 12.5 13.1 12.5h8.5V67.2c0-8.2 7.1-15.3 15.4-15.3h24.7c6.9 0 12.3-5.7 12.3-12.5V15.8C88.6 9.1 83 4.1 76.3 3 72 2.3 67.6 2 63.4 2zm-13.4 7.6c2.6 0 4.6 2.1 4.6 4.7s-2.1 4.7-4.6 4.7-4.6-2.1-4.6-4.7 2.1-4.7 4.6-4.7z" />
      <path fill="#FFD43B" d="M91.7 28.4v11c0 8.5-7.2 15.7-15.4 15.7H51.6c-6.8 0-12.3 5.8-12.3 12.5v23.5c0 6.7 5.8 10.6 12.3 12.5 7.8 2.3 15.3 2.7 24.7 0 6.2-1.8 12.3-5.4 12.3-12.5v-9.4H63.9v-3.1h37c7.2 0 9.9-5 12.3-12.5 2.6-7.7 2.5-15.2 0-25.1-1.8-7.1-5.2-12.5-12.3-12.5h-9.2zM77.8 87.9c2.6 0 4.6 2.1 4.6 4.7s-2.1 4.7-4.6 4.7-4.6-2.1-4.6-4.7 2.1-4.7 4.6-4.7z" />
    </svg>
  ),
  Java: (
    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none">
      <path d="M9 3c1.5 1.5-1.5 2.8 0 4.2M13 2.5c1.5 1.5-1.5 2.8 0 4.2" stroke="#F89820" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M5 10h11v4a5 5 0 01-5 5h-1a5 5 0 01-5-5v-4z" fill="#5382A1" fillOpacity="0.25" stroke="#5382A1" strokeWidth="1.8" />
      <path d="M16 11h1.5a2 2 0 010 4H16" stroke="#5382A1" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M4 21h13" stroke="#F89820" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  ),
  JavaScript: (
    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
      <rect width="24" height="24" rx="4" fill="#F7DF1E" />
      <path d="M10.5 17.6c0 1.4-.8 2.1-2.1 2.1-.9 0-1.6-.4-2-1.1l1.2-.8c.2.4.4.7.8.7.4 0 .6-.2.6-.9v-5.1h1.5v5.1zm4.8 2.1c-1.5 0-2.5-.7-2.9-1.6l1.2-.8c.3.5.8.9 1.6.9.7 0 1.1-.3 1.1-.8 0-.6-.5-.8-1.3-1.1l-.5-.2c-1.3-.5-2.1-1.2-2.1-2.6 0-1.3 1-2.3 2.5-2.3 1.1 0 1.9.4 2.5 1.4l-1.2.8c-.3-.5-.7-.7-1.2-.7-.6 0-.9.3-.9.7 0 .5.3.7 1.1 1.1l.5.2c1.5.6 2.3 1.3 2.3 2.7 0 1.6-1.2 2.4-2.6 2.4z" fill="#000" />
    </svg>
  ),
  TypeScript: (
    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
      <rect width="24" height="24" rx="4" fill="#3178C6" />
      <path d="M10.2 13.1H8v6.4H6.3v-6.4H4.1v-1.4h6.1v1.4zm4.9 6.5c-1.3 0-2.3-.5-2.9-1.2l1-1.1c.5.5 1.1.8 1.9.8.8 0 1.2-.3 1.2-.8 0-.5-.4-.7-1.4-1.1-1.3-.5-2.2-1.1-2.2-2.4 0-1.4 1.1-2.3 2.7-2.3 1.1 0 2 .3 2.6.9l-.9 1.2c-.5-.4-1-.6-1.7-.6-.7 0-1.1.3-1.1.7 0 .5.4.7 1.4 1.1 1.3.5 2.2 1.1 2.2 2.5 0 1.5-1.1 2.3-2.8 2.3z" fill="#fff" />
    </svg>
  ),
  HTML: (
    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
      <path fill="#E34F26" d="M3 2l1.6 18L12 22l7.4-2L21 2H3z" />
      <path fill="#EF652A" d="M12 3.5v17l6-1.6L19.4 3.5H12z" />
      <path fill="#FFF" d="M7 7h10l-.3 2.2H9.4l.2 2.3h7l-.6 6-4 1.1-4-1.1-.3-2.9h2.2l.1 1.4 2 .5 2-.5.2-2.3H7.6L7 7z" />
    </svg>
  ),
  CSS: (
    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
      <path fill="#1572B6" d="M3 2l1.6 18L12 22l7.4-2L21 2H3z" />
      <path fill="#33A9DC" d="M12 3.5v17l6-1.6L19.4 3.5H12z" />
      <path fill="#FFF" d="M7 7h10l-.4 2.2H9.5l.2 2.2h6.8l-.6 6-3.9 1.1-3.9-1.1-.3-2.7h2.1l.2 1.3 1.9.5 1.9-.5.2-2.4H7.6L7 7z" />
    </svg>
  ),
  'Node.js': (
    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
      <path fill="#5FA04E" d="M12 2l8.7 5v10L12 22l-8.7-5V7L12 2z" />
      <path fill="#0a0a0a" fillOpacity="0.25" d="M12 2v20l8.7-5V7L12 2z" />
      <text x="12" y="14.5" fill="#fff" fontSize="6.5" fontWeight="900" fontFamily="sans-serif" textAnchor="middle">JS</text>
    </svg>
  ),
  'Express.js': (
    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="10.5" fill="#18181b" stroke="#ffffff" strokeOpacity="0.35" strokeWidth="1.2" />
      <text x="12" y="15" fill="#fff" fontSize="9.5" fontWeight="600" fontFamily="sans-serif" textAnchor="middle">ex</text>
    </svg>
  ),
  FastAPI: (
    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="10.5" fill="#05998B" />
      <path fill="#fff" d="M13 5L7.5 13h4l-.8 6L16.5 11h-4l.5-6z" />
    </svg>
  ),
  Flask: (
    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none">
      <path d="M9 3h6M10 3v5l-5 9.5A2 2 0 006.8 20.5h10.4a2 2 0 001.8-3L14 8V3" stroke="#E2E8F0" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M7 15h10" stroke="#A78BFA" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  ),
  'RESTful APIs': (
    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none">
      <path d="M7 8l-4 4 4 4M17 8l4 4-4 4M13.5 6l-3 12" stroke="#A78BFA" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  'React.js': (
    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="2" fill="#61DAFB" />
      <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#61DAFB" strokeWidth="1.4" />
      <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#61DAFB" strokeWidth="1.4" transform="rotate(60 12 12)" />
      <ellipse cx="12" cy="12" rx="10" ry="4" stroke="#61DAFB" strokeWidth="1.4" transform="rotate(120 12 12)" />
    </svg>
  ),
  Vite: (
    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
      <path fill="#646CFF" d="M21 5.2l-8.4 15.3c-.3.5-1 .5-1.3 0L3 5.2c-.3-.6.2-1.2.8-1.1l8.2 1.5 8.2-1.5c.6-.1 1.1.5.8 1.1z" />
      <path fill="#FFD62E" d="M16.5 3.2L10.3 4.4l-.8 7.5 2.4-.6-.7 3.6 1.8-.5-1 4.6 5.2-8.2-2.7.5 2-8.1z" />
    </svg>
  ),
  YOLO: (
    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none">
      <path d="M4 8V5a1 1 0 011-1h3M16 4h3a1 1 0 011 1v3M20 16v3a1 1 0 01-1 1h-3M8 20H5a1 1 0 01-1-1v-3" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
      <circle cx="12" cy="12" r="3" fill="#38BDF8" />
    </svg>
  ),
  OpenCV: (
    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="6.5" r="3.5" stroke="#FF3B30" strokeWidth="2.4" strokeDasharray="16 6" />
      <circle cx="7" cy="16" r="3.5" stroke="#34C759" strokeWidth="2.4" strokeDasharray="16 6" />
      <circle cx="17" cy="16" r="3.5" stroke="#007AFF" strokeWidth="2.4" strokeDasharray="16 6" />
    </svg>
  ),
  'Scikit-learn': (
    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none">
      <circle cx="9.5" cy="13.5" r="5.5" fill="#F7931E" fillOpacity="0.85" />
      <circle cx="15.5" cy="10.5" r="4.5" fill="#3499CD" fillOpacity="0.85" />
    </svg>
  ),
  LSTM: (
    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none">
      <circle cx="5" cy="12" r="2.2" fill="#C084FC" />
      <circle cx="12" cy="7" r="2.2" fill="#A855F7" />
      <circle cx="12" cy="17" r="2.2" fill="#A855F7" />
      <circle cx="19" cy="12" r="2.2" fill="#C084FC" />
      <path d="M7 11l3-3M7 13l3 3M14 8l3 3M14 16l3-3" stroke="#E9D5FF" strokeWidth="1.5" />
    </svg>
  ),
  'TF-IDF': (
    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none">
      <rect x="4" y="12" width="3" height="8" rx="1" fill="#F472B6" />
      <rect x="10.5" y="6" width="3" height="14" rx="1" fill="#C084FC" />
      <rect x="17" y="9" width="3" height="11" rx="1" fill="#60A5FA" />
    </svg>
  ),
  'Google Gemini API': (
    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
      <defs>
        <linearGradient id="gemini-grad" x1="0" y1="0" x2="24" y2="24" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#4285F4" />
          <stop offset="50%" stopColor="#9B72CB" />
          <stop offset="100%" stopColor="#D96570" />
        </linearGradient>
      </defs>
      <path fill="url(#gemini-grad)" d="M12 2c.6 5.2 4.8 9.4 10 10-5.2.6-9.4 4.8-10 10-.6-5.2-4.8-9.4-10-10 5.2-.6 9.4-4.8 10-10z" />
    </svg>
  ),
  MySQL: (
    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none">
      <path d="M4 17c2-5 5.5-9 10-10 2.5-.5 4.5.3 5.5 2-.5 1.8-2.2 2.4-4 2.4-2.2 0-4.2 1.6-5.5 4.6" stroke="#4479A1" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M14 7l2.5-2.5" stroke="#F29111" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
  'Oracle SQL': (
    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none">
      <rect x="2.5" y="7" width="19" height="10" rx="5" stroke="#F80000" strokeWidth="2.6" />
    </svg>
  ),
  PostgreSQL: (
    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none">
      <path d="M12 4c-4.4 0-7 2.6-7 6.5 0 2.8 1.4 4.8 3.5 5.6V20l3.5-1.5L15.5 20v-3.9c2.1-.8 3.5-2.8 3.5-5.6C19 6.6 16.4 4 12 4z" fill="#336791" fillOpacity="0.3" stroke="#5B9BD5" strokeWidth="1.8" />
      <circle cx="9.5" cy="9.5" r="1" fill="#fff" />
      <circle cx="14.5" cy="9.5" r="1" fill="#fff" />
    </svg>
  ),
  PostGIS: (
    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none">
      <circle cx="11" cy="13" r="7" stroke="#38BDF8" strokeWidth="1.7" />
      <path d="M4 13h14M11 6a10 10 0 010 14M11 6a10 10 0 000 14" stroke="#38BDF8" strokeWidth="1.2" />
      <path d="M17 3a3.5 3.5 0 013.5 3.5C20.5 9 17 12.5 17 12.5S13.5 9 13.5 6.5A3.5 3.5 0 0117 3z" fill="#34D399" />
    </svg>
  ),
  Firebase: (
    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
      <path fill="#FFA000" d="M5 18L7.5 3.5c.2-.8 1.2-.9 1.6-.2L11.5 8 5 18z" />
      <path fill="#F57C00" d="M5 18l9.8-9.8c.5-.5 1.4-.3 1.6.4L19 18l-7 4-7-4z" />
      <path fill="#FFCA28" d="M5 18l6.5-10 3.3 2.5L5 18z" />
    </svg>
  ),
  Supabase: (
    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
      <path fill="#3ECF8E" d="M13.5 21.3c-.6.8-1.9.3-1.9-.7V13H5.2c-.9 0-1.4-1.1-.8-1.8L12.5 2.7c.6-.8 1.9-.3 1.9.7V11h4.4c.9 0 1.4 1.1.8 1.8l-6.1 8.5z" />
    </svg>
  ),
  Git: (
    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
      <path fill="#F05032" d="M21.6 11.2l-8.8-8.8a1.2 1.2 0 00-1.7 0L9.2 4.3l2.3 2.3a1.4 1.4 0 011.8 1.8l2.2 2.2a1.4 1.4 0 11-.8.8L12.6 9.3v5.6a1.4 1.4 0 11-1.2 0V9.1a1.4 1.4 0 01-.7-1.8L8.4 5 2.4 11a1.2 1.2 0 000 1.7l8.8 8.8a1.2 1.2 0 001.7 0l8.7-8.7a1.2 1.2 0 000-1.6z" />
    </svg>
  ),
  GitHub: (
    <svg className="w-4 h-4 shrink-0" fill="#ffffff" viewBox="0 0 24 24">
      <path fillRule="evenodd" d="M12 2C6.48 2 2 6.48 2 12.02c0 4.42 2.87 8.17 6.84 9.5.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.64-1.34-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.03A9.56 9.56 0 0112 6.84c.85 0 1.71.12 2.5.34 1.91-1.3 2.75-1.03 2.75-1.03.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.85-2.34 4.7-4.57 4.94.36.31.68.92.68 1.86v2.75c0 .27.18.58.69.48A10.02 10.02 0 0022 12.02C22 6.48 17.52 2 12 2z" clipRule="evenodd" />
    </svg>
  ),
  'VS Code': (
    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
      <path fill="#007ACC" d="M17.5 2.3L9.3 10 4.5 6.4 2.5 7.5v9l2 1.1 4.8-3.6 8.2 7.7 4-1.9V4.2l-4-1.9zm0 4.9v9.6L12.2 12l5.3-4.8z" />
    </svg>
  ),
  Vercel: (
    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
      <path fill="#ffffff" d="M12 4L22 20H2L12 4z" />
    </svg>
  ),
  'Raspberry Pi': (
    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none">
      <path d="M9 5c1.5 0 2.5 1 3 2 .5-1 1.5-2 3-2" stroke="#75A928" strokeWidth="2" strokeLinecap="round" />
      <circle cx="12" cy="14" r="6" fill="#C51A4A" />
      <circle cx="10" cy="12.5" r="1.2" fill="#fff" fillOpacity="0.5" />
      <circle cx="14" cy="12.5" r="1.2" fill="#fff" fillOpacity="0.5" />
      <circle cx="12" cy="16" r="1.2" fill="#fff" fillOpacity="0.5" />
    </svg>
  ),
  CUPS: (
    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none">
      <path d="M7 8V4h10v4M6 17H4a1 1 0 01-1-1v-6a2 2 0 012-2h14a2 2 0 012 2v6a1 1 0 01-1 1h-2" stroke="#93C5FD" strokeWidth="1.8" strokeLinecap="round" />
      <rect x="7" y="14" width="10" height="6" rx="1" stroke="#E2E8F0" strokeWidth="1.8" />
    </svg>
  ),
  Linux: (
    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none">
      <rect x="3" y="4" width="18" height="16" rx="3" fill="#1E293B" stroke="#FACC15" strokeWidth="1.6" />
      <path d="M7 10l3 2.5L7 15M12 15h5" stroke="#FACC15" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  'Cashfree Payment Gateway': (
    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none">
      <rect x="2.5" y="5.5" width="19" height="13" rx="2.5" fill="#10B981" fillOpacity="0.2" stroke="#34D399" strokeWidth="1.8" />
      <path d="M2.5 10h19M6.5 14.5h4" stroke="#34D399" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  ),
  'Telegram API': (
    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
      <circle cx="12" cy="12" r="10" fill="#26A5E4" />
      <path fill="#fff" d="M16.9 7.6l-1.9 9c-.1.6-.5.8-1.1.5l-3-2.2-1.4 1.4c-.2.2-.3.3-.6.3l.2-3 5.5-5c.2-.2 0-.3-.4-.1l-6.8 4.3-2.9-.9c-.6-.2-.6-.6.1-.9l11.4-4.4c.5-.2 1 .1.9.9z" />
    </svg>
  ),
  'Static Code Analysis': (
    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none">
      <circle cx="10.5" cy="10.5" r="6" stroke="#A78BFA" strokeWidth="2" />
      <path d="M15 15l5 5M8.5 10.5l1.5 1.5 3-3" stroke="#34D399" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  'Kiosk-Binding Validation': (
    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none">
      <path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3z" fill="#8E6FCE" fillOpacity="0.25" stroke="#C084FC" strokeWidth="1.8" />
      <path d="M9.5 12l1.8 1.8 3.5-3.8" stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  'Hardware-Software Integration': (
    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none">
      <rect x="7" y="7" width="10" height="10" rx="2" stroke="#38BDF8" strokeWidth="1.8" />
      <path d="M10 3v4M14 3v4M10 17v4M14 17v4M3 10h4M3 14h4M17 10h4M17 14h4" stroke="#38BDF8" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  ),
  'Testing & Debugging': (
    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none">
      <path d="M9 12l2 2 4-4" stroke="#4ADE80" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="12" cy="12" r="9" stroke="#4ADE80" strokeWidth="1.8" />
    </svg>
  ),
  'SGD Classifier': (
    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none">
      <path d="M4 18l5-5 4 3 7-10" stroke="#F7931E" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="9" cy="13" r="1.5" fill="#3499CD" />
      <circle cx="13" cy="16" r="1.5" fill="#3499CD" />
      <circle cx="20" cy="6" r="1.5" fill="#F7931E" />
    </svg>
  ),
  'Ensemble Learning': (
    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="5.5" r="2.5" stroke="#C084FC" strokeWidth="1.8" />
      <circle cx="6" cy="17.5" r="2.5" stroke="#60A5FA" strokeWidth="1.8" />
      <circle cx="18" cy="17.5" r="2.5" stroke="#34D399" strokeWidth="1.8" />
      <path d="M10.5 7.8L7.2 15.2M13.5 7.8l3.3 7.4M8.5 17.5h7" stroke="#E2E8F0" strokeOpacity="0.6" strokeWidth="1.4" />
    </svg>
  ),
  'Static Analysis': (
    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none">
      <circle cx="10.5" cy="10.5" r="6" stroke="#A78BFA" strokeWidth="2" />
      <path d="M15 15l5 5M8.5 10.5l1.5 1.5 3-3" stroke="#34D399" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  'Real-Time Detection': (
    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="8" stroke="#38BDF8" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="3" fill="#EF4444" />
      <path d="M12 2v3M12 19v3M2 12h3M19 12h3" stroke="#38BDF8" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  ),
  'SOS Systems': (
    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none">
      <path d="M12 3l8 14H4L12 3z" fill="#EF4444" fillOpacity="0.2" stroke="#F87171" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M12 9v4M12 15.5v.5" stroke="#FCA5A5" strokeWidth="2" strokeLinecap="round" />
    </svg>
  ),
  'Offline Applications': (
    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none">
      <rect x="4" y="5" width="16" height="12" rx="2" stroke="#34D399" strokeWidth="1.8" />
      <path d="M8 10l2.5 2L8 14M12.5 14H16M3 20h18" stroke="#34D399" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  'Automated Logging': (
    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none">
      <rect x="5" y="3" width="14" height="18" rx="2" stroke="#60A5FA" strokeWidth="1.8" />
      <path d="M8.5 8h7M8.5 12h7M8.5 16h4.5" stroke="#93C5FD" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  ),
  'Safety Technology': (
    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none">
      <path d="M12 3l7 3v5c0 4.5-3 8.2-7 10-4-1.8-7-5.5-7-10V6l7-3z" fill="#8E6FCE" fillOpacity="0.25" stroke="#C084FC" strokeWidth="1.8" />
      <path d="M9.5 12l1.8 1.8 3.5-3.8" stroke="#4ADE80" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  Cashfree: (
    <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none">
      <rect x="2.5" y="5.5" width="19" height="13" rx="2.5" fill="#10B981" fillOpacity="0.2" stroke="#34D399" strokeWidth="1.8" />
      <path d="M2.5 10h19M6.5 14.5h4" stroke="#34D399" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  ),
};

const FallbackIcon = () => (
  <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none">
    <circle cx="12" cy="12" r="8" stroke="#A78BFA" strokeWidth="2" />
    <circle cx="12" cy="12" r="2.5" fill="#A78BFA" />
  </svg>
);

const SkillIcon = ({ name }) => iconMap[name] || <FallbackIcon />;

export default SkillIcon;
