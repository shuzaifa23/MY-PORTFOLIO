import { useRef, useState } from 'react';
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from 'framer-motion';
import { certificates } from '../data/portfolioData';

const IssuerLogo = ({ index, isLight }) => {
  if (index === 0) {
    return (
      <svg className="w-6 h-6 shrink-0" viewBox="0 0 24 24">
        <rect x="2" y="2" width="9" height="9" fill="#F25022" />
        <rect x="13" y="2" width="9" height="9" fill="#7FBA00" />
        <rect x="2" y="13" width="9" height="9" fill="#00A4EF" />
        <rect x="13" y="13" width="9" height="9" fill="#FFB900" />
      </svg>
    );
  }
  if (index === 1) {
    return (
      <svg className="w-6 h-6 shrink-0" viewBox="0 0 24 24" fill="none">
        <path
          d="M7 18h10a4 4 0 00.9-7.9A5.5 5.5 0 007.2 8.7 4 4 0 007 18z"
          fill="#C084FC"
          fillOpacity="0.25"
          stroke="#E9D5FF"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path d="M12 11v4m0 0l-1.5-1.5M12 15l1.5-1.5" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg className="w-6 h-6 shrink-0" viewBox="0 0 24 24" fill="none">
      <circle cx="12" cy="12" r="9.5" stroke={isLight ? '#0056D2' : '#60A5FA'} strokeWidth="2" />
      <path
        d="M15.2 9.2a4.2 4.2 0 100 5.6"
        stroke={isLight ? '#0056D2' : '#60A5FA'}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
};

const CertificateSeal = ({ accentColor }) => (
  <svg className="w-11 h-11 shrink-0" viewBox="0 0 48 48" fill="none">
    <path
      d="M18 30l-3 14 9-4 9 4-3-14"
      stroke={accentColor}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill={accentColor}
      fillOpacity="0.15"
    />
    <circle cx="24" cy="20" r="12" fill={accentColor} fillOpacity="0.18" stroke={accentColor} strokeWidth="2" />
    <circle cx="24" cy="20" r="8.5" stroke={accentColor} strokeWidth="1.2" strokeDasharray="2 2" />
    <path d="M20.5 20l2.3 2.3 4.7-4.8" stroke={accentColor} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

const cardThemes = [
  {
    shortTitle: 'AZURE AI',
    sideLines: ['MICROSOFT', 'AI & ML', 'CLOUD'],
    certType: 'MICROSOFT CERTIFIED',
    focus: 'AI · ML · AZURE CLOUD',
    bg: 'bg-[#0d0c12]',
    text: 'text-white',
    muted: 'text-white/75',
    subtle: 'text-white/45',
    frameBorder: 'border-white/15',
    divider: 'border-white/15',
    pill: 'bg-white/10 text-purple-200 border-white/15',
    sealColor: '#D4E137',
    cta: 'text-[#D4E137]',
    footerBg: 'bg-white/[0.03]',
    isLight: false,
  },
  {
    shortTitle: 'DEVOPS',
    sideLines: ['MEVI TECH', 'CI/CD', 'DEPLOY'],
    certType: 'BOOTCAMP CREDENTIAL',
    focus: 'DEVOPS · CI/CD · CLOUD',
    bg: 'bg-[#4C1D95]',
    text: 'text-white',
    muted: 'text-purple-100/85',
    subtle: 'text-purple-200/65',
    frameBorder: 'border-purple-200/20',
    divider: 'border-white/20',
    pill: 'bg-black/25 text-purple-100 border-white/20',
    sealColor: '#E9D5FF',
    cta: 'text-white',
    footerBg: 'bg-black/20',
    isLight: false,
  },
  {
    shortTitle: 'ANGULARJS',
    sideLines: ['COURSERA', 'FRONTEND', 'PORTFOLIO'],
    certType: 'PROJECT CERTIFICATE',
    focus: 'ANGULARJS · WEB SPA',
    bg: 'bg-[#F8F7FC]',
    text: 'text-[#0d0c12]',
    muted: 'text-zinc-600',
    subtle: 'text-zinc-400',
    frameBorder: 'border-[#6D28D9]/20',
    divider: 'border-zinc-200',
    pill: 'bg-[#8E6FCE]/15 text-[#5B21B6] border-[#8E6FCE]/30',
    sealColor: '#6D28D9',
    cta: 'text-[#6D28D9]',
    footerBg: 'bg-[#EDE9FE]/55',
    isLight: true,
  },
];

const WheelCertificateCard = ({ cert, index, theme, activePos, activeIndex, onFocusCard, onOpenModal }) => {
  const num = String(index + 1).padStart(2, '0');
  const isCentered = activeIndex === index;

  // Compute 3D cylindrical wheel position relative to activePos (responsive y step for mobile)
  const y = useTransform(activePos, (pos) => {
    const step = typeof window !== 'undefined' && window.innerWidth < 640 ? 155 : 195;
    return (index - pos) * step;
  });
  const rotateX = useTransform(activePos, (pos) => {
    const offset = index - pos;
    return Math.max(-52, Math.min(52, offset * 34));
  });
  const scale = useTransform(activePos, (pos) => {
    const dist = Math.abs(index - pos);
    return Math.max(0.72, 1 - dist * 0.14);
  });
  const opacity = useTransform(activePos, (pos) => {
    const dist = Math.abs(index - pos);
    return Math.max(0.45, 1 - dist * 0.25);
  });

  const zIndexClass = isCentered ? 'z-30' : Math.abs(index - activeIndex) === 1 ? 'z-20' : 'z-10';

  return (
    <motion.article
      style={{
        y,
        rotateX,
        scale,
        opacity,
        transformPerspective: 1100,
      }}
      onClick={() => (isCentered ? onOpenModal(cert) : onFocusCard(index))}
      className={`${zIndexClass} absolute inset-x-0 mx-auto w-full max-w-[560px] ${theme.bg} ${theme.text} rounded-2xl p-3 sm:p-4 shadow-[0_30px_70px_rgba(0,0,0,0.48)] cursor-pointer group`}
    >
      {/* Inner Ornamental Certificate Border Frame */}
      <div className={`relative border ${theme.frameBorder} rounded-xl overflow-hidden`}>
        <span className={`absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 ${theme.frameBorder} pointer-events-none`} />
        <span className={`absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 ${theme.frameBorder} pointer-events-none`} />
        <span className={`absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 ${theme.frameBorder} pointer-events-none`} />
        <span className={`absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 ${theme.frameBorder} pointer-events-none`} />

        {/* Top Bar */}
        <div className="px-5 sm:px-6 pt-4 pb-3 flex items-center justify-between gap-3 border-b border-dashed border-current/15">
          <div className="flex items-center gap-2.5">
            <IssuerLogo index={index} isLight={theme.isLight} />
            <div>
              <span className={`text-[9px] font-mono font-bold tracking-[0.2em] uppercase block ${theme.subtle}`}>
                CERT-{num} · {cert.issuer}
              </span>
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider">
                CERTIFICATE OF COMPLETION
              </span>
            </div>
          </div>
          <span className={`px-2.5 py-1 rounded-full border text-[9px] font-mono font-bold tracking-widest uppercase ${theme.pill}`}>
            {theme.certType}
          </span>
        </div>

        {/* Main Certificate Body */}
        <div className="px-5 sm:px-6 py-5 flex items-center justify-between gap-5">
          <div className="flex-1 min-w-0">
            <p className={`text-[9px] font-mono font-bold tracking-[0.2em] uppercase mb-1.5 ${theme.subtle}`}>
              AWARDED TO MOHAMED HUZAIFA S
            </p>
            <h3 className={`text-lg sm:text-xl md:text-2xl font-black uppercase tracking-tight leading-snug mb-2.5 ${theme.text}`}>
              {cert.name}
            </h3>
            <p className={`text-xs leading-relaxed font-medium line-clamp-3 ${theme.muted}`}>
              {cert.desc}
            </p>
          </div>

          <div className="hidden sm:flex flex-col items-center justify-center gap-2 shrink-0 pl-5 border-l border-dashed border-current/15">
            <span className={`text-4xl font-black tracking-tighter leading-none select-none opacity-20 ${theme.text}`}>
              {num}
            </span>
            <CertificateSeal accentColor={theme.sealColor} />
          </div>
        </div>

        {/* Certificate Footer */}
        <div className={`px-5 sm:px-6 py-3 border-t ${theme.divider} ${theme.footerBg} flex items-center justify-between gap-3`}>
          <span className={`text-[9px] font-mono uppercase tracking-widest ${theme.subtle}`}>
            {theme.focus}
          </span>
          <span className={`text-[10px] font-mono font-black tracking-widest uppercase inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform ${theme.cta}`}>
            {isCentered ? 'VIEW CERTIFICATE ↗' : 'BRING TO CENTER ↕'}
          </span>
        </div>
      </div>
    </motion.article>
  );
};

const Certificates = () => {
  const sectionRef = useRef(null);
  const [activeCert, setActiveCert] = useState(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const totalCerts = certificates.featured.length;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    restDelta: 0.001,
  });

  // Roll through certificates 0 -> 1 -> 2 as user scrolls down through the section
  const activePos = useTransform(smoothProgress, [0.08, 0.92], [0, totalCerts - 1]);

  useMotionValueEvent(activePos, 'change', (latest) => {
    const rounded = Math.max(0, Math.min(totalCerts - 1, Math.round(latest)));
    if (rounded !== activeIndex) {
      setActiveIndex(rounded);
    }
  });

  // Smoothly scroll viewport to bring a clicked card into center
  const scrollToCard = (targetIdx) => {
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const sectionTop = window.scrollY + rect.top;
    const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
    const ratio = totalCerts > 1 ? 0.08 + (targetIdx / (totalCerts - 1)) * 0.84 : 0.5;
    window.scrollTo({ top: sectionTop + scrollable * ratio, behavior: 'smooth' });
  };

  const activeTheme = cardThemes[activeIndex] || cardThemes[0];
  const activeNum = String(activeIndex + 1).padStart(2, '0');

  return (
    <section
      ref={sectionRef}
      id="certificates"
      className="bg-[#8E6FCE] relative w-full font-sans overflow-x-clip"
      style={{ height: '240vh' }}
    >
      {/* Torn paper divider at top */}
      <div className="absolute top-0 left-0 w-full pointer-events-none z-20 transform -translate-y-[1px] rotate-180">
        <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="w-full h-12 md:h-20 fill-[#0a0a0a]">
          <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V120H0V95.8C59.71,118.08,130.83,119.62,189.5,99.8,242.79,81.82,282.88,63.6,321.39,56.44Z"></path>
        </svg>
      </div>

      {/* Sticky 3D Wheel Stage */}
      <div className="sticky top-0 h-screen w-full flex flex-col justify-center px-4 sm:px-6 md:px-12 pt-16 pb-20 lg:pb-10">
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-[200px_1fr_200px] items-center gap-8">
          {/* Left Editorial Rail */}
          <div className="hidden lg:flex flex-col justify-between h-[460px] py-4 select-none">
            <div className="space-y-1 text-[10px] font-mono font-bold tracking-[0.25em] uppercase text-black/65">
              <div className="w-6 h-px bg-black/50 mb-3" />
              <p>VERIFIED</p>
              <p>CLOUD AI</p>
              <p>DEVOPS</p>
              <p>WEB SPA</p>
            </div>

            <div>
              <span className="text-6xl font-black tracking-tighter text-black leading-none block">
                {activeNum}
              </span>
              <div className="w-8 h-[2px] bg-black my-3" />
              <h2 className="text-3xl font-black uppercase tracking-tighter text-black leading-none mb-4">
                {activeTheme.shortTitle}
              </h2>
              <div className="space-y-0.5 text-[10px] font-mono font-bold tracking-[0.22em] uppercase text-purple-950/80">
                {activeTheme.sideLines.map((line) => (
                  <p key={line}>{line}</p>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2">
              {certificates.featured.map((c, idx) => (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => scrollToCard(idx)}
                  aria-label={`Focus certificate ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    activeIndex === idx ? 'w-8 bg-black' : 'w-2.5 bg-black/30 hover:bg-black/60'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Mobile/Tablet Compact Title */}
          <div className="flex lg:hidden items-end justify-between gap-4 mb-2">
            <div>
              <span className="text-[10px] font-mono font-bold tracking-[0.2em] uppercase text-purple-950/80 block">
                CERT-{activeNum} // SCROLL TO MOVE
              </span>
              <h2 className="text-3xl sm:text-4xl font-black uppercase tracking-tighter text-black leading-none">
                CERTIFICATIONS
              </h2>
            </div>
            <div className="flex items-center gap-1.5">
              {certificates.featured.map((c, idx) => (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => scrollToCard(idx)}
                  aria-label={`Focus certificate ${idx + 1}`}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    activeIndex === idx ? 'w-6 bg-black' : 'w-2 bg-black/30'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Center 3D Perspective Certificate Wheel */}
          <div className="relative h-[370px] sm:h-[450px] md:h-[470px] flex items-center justify-center">
            <div className="relative w-full h-[240px] sm:h-[280px] md:h-[290px] flex items-center justify-center">
              {certificates.featured.map((cert, index) => (
                <WheelCertificateCard
                  key={cert.name}
                  cert={cert}
                  index={index}
                  theme={cardThemes[index] || cardThemes[0]}
                  activePos={activePos}
                  activeIndex={activeIndex}
                  onFocusCard={scrollToCard}
                  onOpenModal={setActiveCert}
                />
              ))}
            </div>
          </div>

          {/* Right Editorial Rail */}
          <div className="hidden lg:flex flex-col justify-between items-end text-right h-[460px] py-4 select-none">
            <div className="text-[10px] font-mono font-bold tracking-[0.25em] uppercase text-black/75">
              <p>EST.</p>
              <p>2026</p>
              <div className="w-6 h-px bg-black/50 mt-3 ml-auto" />
            </div>

            <div className="flex items-center gap-4">
              <div className="space-y-1 text-[10px] font-mono font-bold tracking-[0.25em] uppercase text-purple-950/85">
                <p>SCROLL</p>
                <p>DOWN</p>
                <p>TO</p>
                <p>EXPLORE</p>
              </div>
              <div className="w-px h-24 bg-black/30" />
            </div>

            <div className="space-y-0.5 text-[10px] font-mono font-bold tracking-[0.22em] uppercase text-black/70">
              <p>SKILLS</p>
              <p>VERIFIED</p>
              <p>CREDENTIALS</p>
              <p>STAY</p>
            </div>
          </div>
        </div>
      </div>

      {/* Lightbox / Modal Certificate Component */}
      {activeCert && (
        <div
          className="fixed inset-0 z-[100] bg-black/95 flex justify-center items-center p-4 backdrop-blur-lg animate-fadeIn"
          onClick={() => setActiveCert(null)}
        >
          <div
            className="bg-zinc-900 border border-white/10 max-w-4xl w-full max-h-[90vh] overflow-y-auto rounded-3xl p-6 md:p-8 relative flex flex-col items-center shadow-[0_30px_60px_rgba(0,0,0,0.8)]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="absolute top-4 right-4 text-white/50 hover:text-white bg-white/5 hover:bg-white/10 p-2 rounded-full border border-white/10 hover:rotate-90 transition-all duration-300 z-50"
              onClick={() => setActiveCert(null)}
              aria-label="Close modal"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div className="text-center mb-4 mt-2 max-w-2xl">
              <h3 className="text-white text-2xl font-black tracking-tight">{activeCert.name}</h3>
              <p className="text-purple-400 text-xs font-mono font-bold uppercase tracking-widest mt-1">
                Issued by {activeCert.issuer}
              </p>
            </div>

            {activeCert.link ? (
              <div className="w-full aspect-[4/3] max-h-[480px] bg-zinc-950 rounded-2xl overflow-hidden border border-white/10 shadow-inner relative">
                <iframe
                  src={activeCert.link}
                  className="w-full h-full border-0"
                  title={`${activeCert.name} PDF Preview`}
                />
              </div>
            ) : (
              <div className="w-full aspect-[4/3] max-h-[480px] bg-zinc-950 rounded-2xl border border-white/10 shadow-inner relative flex flex-col justify-center items-center p-8 text-center">
                <span className="text-7xl mb-6 select-none animate-pulse">
                  {activeCert.icon}
                </span>
                <h4 className="text-white text-xl md:text-2xl font-black mb-3">
                  {activeCert.name}
                </h4>
                <p className="text-purple-300 text-xs font-mono font-bold tracking-widest uppercase mb-4">
                  Verified Academic Credential
                </p>
                <p className="text-white/60 text-sm max-w-md leading-relaxed mb-6 font-medium">
                  {activeCert.desc}
                </p>
                <div className="bg-purple-950/40 border border-purple-500/20 px-5 py-2.5 rounded-xl text-purple-300 text-xs font-mono font-bold tracking-wide">
                  ℹ️ Verification details: Listed on Resume
                </div>
              </div>
            )}

            <div className="flex flex-wrap gap-4 mt-6 justify-center">
              {activeCert.verifyLink && (
                <a
                  href={activeCert.verifyLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-6 py-3 rounded-full bg-[#8E6FCE] text-white font-bold hover:bg-purple-600 transition-all duration-300 hover:shadow-[0_0_20px_rgba(142,111,206,0.4)]"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                  </svg>
                  Verify Credential Online
                </a>
              )}

              {activeCert.link && (
                <a
                  href={activeCert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-6 py-3 rounded-full bg-white/10 text-white font-bold hover:bg-white/20 border border-white/15 transition-all duration-300"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                  Open Full PDF
                </a>
              )}

              <button
                onClick={() => setActiveCert(null)}
                className="px-6 py-3 rounded-full bg-white/5 hover:bg-white/10 text-white/80 hover:text-white font-bold border border-white/10 transition-all"
              >
                Close Preview
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Certificates;
