import { useState } from 'react';
import { experienceList } from '../data/portfolioData';
import mimoPhoto from '../assets/experience/mimo-kiosk.jpg';
import cropNowPhoto from '../assets/experience/cropnow-team.jpg';
import SkillIcon from './SkillIcon';

const timelineBadges = [
  { year: '2026', duration: '8 MO' },
  { year: '2026', duration: '4 MO' },
];
const trackTags = [
  'FULL-STACK, BACKEND & IOT',
  'FULL-STACK, GEOSPATIAL & AI',
];
const experienceImages = {
  MIMO: {
    src: mimoPhoto,
    alt: 'Mohamed Huzaifa with MIMO 2.0 Smart Printing Kiosk',
    objectPos: 'object-[center_22%]',
    fit: 'cover',
    caption: 'MIMO 2.0 Smart Printing Kiosk',
  },
  CropNow: {
    src: cropNowPhoto,
    alt: 'Mohamed Huzaifa with the CropNow Engineering Team',
    objectPos: 'object-center',
    fit: 'contain',
    caption: 'CropNow Engineering Team',
  },
};

const TimelineNode = ({ badge, isPrimary }) => (
  <div className="relative z-10 flex flex-col items-center shrink-0">
    <div
      className={`w-10 h-10 sm:w-14 sm:h-14 rounded-full flex flex-col items-center justify-center leading-tight font-mono uppercase text-white border transition-all duration-300 ${
        isPrimary
          ? 'bg-gradient-to-br from-[#8B5CF6] to-[#6D28D9] border-purple-300/40 shadow-[0_0_28px_rgba(139,92,246,0.65)]'
          : 'bg-gradient-to-br from-[#7C3AED] to-[#5B21B6] border-purple-300/25 shadow-[0_0_20px_rgba(124,58,237,0.45)]'
      }`}
    >
      <span className="text-[9px] sm:text-[11px] font-black tracking-wider">{badge.year}</span>
      <span className="text-[7px] sm:text-[9px] font-bold tracking-widest text-purple-100/90">{badge.duration}</span>
    </div>
  </div>
);

const ExperienceTimelineCard = ({ exp, index, onPreviewImage }) => {
  const isFirst = index === 0;
  const badge = timelineBadges[index] || { year: '2026', duration: exp.duration };
  const trackTag = trackTags[index] || exp.location;
  const media = experienceImages[exp.organization];

  return (
    <div data-aos="fade-up" data-aos-delay={index * 100} className="relative flex gap-3.5 sm:gap-6 md:gap-8 items-start">
      <TimelineNode badge={badge} isPrimary={isFirst} />

      <div
        className={`relative overflow-hidden flex-1 rounded-2xl bg-[#0d0c12] border transition-all duration-300 group ${
          isFirst
            ? 'border-[#7C3AED]/60 shadow-[0_0_40px_rgba(124,58,237,0.12)] hover:border-[#8B5CF6]'
            : 'border-white/12 hover:border-[#7C3AED]/50'
        }`}
      >
        {/* Mobile Top Photo Banner (full image visible without cropping) */}
        {media && (
          <div className="relative w-full lg:hidden overflow-hidden bg-[#09080f]">
            <img
              src={media.src}
              alt={media.alt}
              loading="lazy"
              className={`w-full ${
                media.fit === 'contain'
                  ? 'h-auto object-contain'
                  : `h-64 sm:h-72 object-cover ${media.objectPos}`
              } group-hover:scale-[1.02] transition-transform duration-700`}
            />
            <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0d0c12] to-transparent pointer-events-none" />
          </div>
        )}

        {/* Desktop Right-Side Background Photo */}
        {media && media.fit === 'contain' ? (
          <div className="hidden lg:flex absolute inset-y-0 right-0 w-[49%] items-center justify-center p-5 pl-2 pointer-events-none">
            <div className="relative w-full overflow-hidden rounded-xl border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.6)]">
              <img
                src={media.src}
                alt={media.alt}
                loading="lazy"
                className="w-full h-auto object-contain opacity-95 group-hover:scale-[1.02] transition-transform duration-700"
              />
              <div className="absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-[#0d0c12]/80 to-transparent pointer-events-none" />
            </div>
          </div>
        ) : media ? (
          <div className="hidden lg:block absolute inset-y-0 right-0 w-[46%] overflow-hidden pointer-events-none">
            <img
              src={media.src}
              alt={media.alt}
              loading="lazy"
              className={`w-full h-full object-cover ${media.objectPos} opacity-95 group-hover:scale-[1.03] transition-transform duration-700`}
            />
            {/* Smooth left-edge feather into card background + subtle bottom edge */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#0d0c12] via-[#0d0c12]/55 via-25% to-transparent" />
            <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#0d0c12]/80 to-transparent" />
          </div>
        ) : null}

        {/* Foreground Content */}
        <div
          className={`relative z-10 p-6 md:p-8 ${
            media ? (media.fit === 'contain' ? 'lg:w-[53%]' : 'lg:w-[60%]') : 'w-full'
          }`}
        >
          {/* Badges Row */}
          <div className="flex flex-wrap items-center gap-2 mb-3">
            <span className="px-3 py-1 rounded-full border border-white/15 bg-white/[0.04] text-white/65 text-[10px] font-mono font-bold tracking-widest uppercase whitespace-nowrap">
              {trackTag}
            </span>
            {media && (
              <button
                type="button"
                onClick={() => onPreviewImage(media)}
                className="px-3 py-1 rounded-full border border-purple-400/35 bg-purple-500/20 hover:bg-purple-500/35 text-purple-200 text-[10px] font-mono font-bold tracking-widest uppercase transition-colors cursor-pointer whitespace-nowrap"
              >
                View Photo ↗
              </button>
            )}
          </div>

          {/* Role & Organization */}
          <div className="mb-5">
            <h3
              className={`text-xl md:text-2xl font-black uppercase tracking-tight leading-snug ${
                isFirst ? 'text-[#D4E137]' : 'text-white'
              }`}
            >
              {exp.role}
            </h3>
            <p className="text-xs md:text-sm font-mono mt-1 flex flex-wrap items-center gap-x-2 gap-y-1">
              <span className="text-[#A78BFA] font-bold">at {exp.organization}</span>
              <span className="text-white/30">•</span>
              <span className="text-white/65">{exp.duration}</span>
              <span className="text-white/30">•</span>
              <span className="text-white/55">{exp.location}</span>
            </p>
          </div>

          {/* Responsibilities Bullet List */}
          <ul className="space-y-2.5 mb-6">
            {exp.responsibilities.map((resp, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="w-1.5 h-1.5 rounded-full bg-[#8E6FCE] mt-2 shrink-0" />
                <p className="text-white/85 text-xs sm:text-sm leading-relaxed font-medium">
                  {resp}
                </p>
              </li>
            ))}
          </ul>

          {/* ENV Stack Row */}
          <div className="pt-4 border-t border-white/15 flex flex-wrap items-center gap-2">
            <span className="text-white/50 text-[11px] font-mono font-bold uppercase tracking-widest mr-1">
              ENV:
            </span>
            {exp.tech.map((t) => (
              <span
                key={t}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-mono font-semibold text-white/85 bg-white/[0.05] rounded-md border border-white/15 hover:border-[#8E6FCE]/70 hover:text-white transition-colors cursor-default"
              >
                <SkillIcon name={t} />
                <span>{t}</span>
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const Experience = () => {
  const [previewMedia, setPreviewMedia] = useState(null);

  return (
    <section
      id="experience"
      className="bg-[#07060b] pt-20 sm:pt-24 pb-28 sm:pb-32 px-4 sm:px-6 md:px-12 w-full relative overflow-hidden font-sans"
    >
      {/* Subtle ambient purple background glow */}
      <div className="absolute top-20 left-1/4 w-[480px] h-[480px] bg-[#7C3AED]/10 rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-20 right-1/4 w-[420px] h-[420px] bg-[#8E6FCE]/8 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-6xl mx-auto relative z-20">
        {/* Header */}
        <div
          data-aos="fade-up"
          className="mb-12 md:mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#D4E137]/15 border border-[#D4E137]/45 text-[#D4E137] text-[10px] sm:text-xs font-mono font-black tracking-widest uppercase mb-4 shadow-[0_0_24px_rgba(212,225,55,0.18)]">
              <span className="w-2 h-2 rounded-full bg-[#D4E137] animate-pulse shrink-0" />
              <span>1 Year Total Internship Experience · 8 Mo MIMO + 4 Mo CropNow</span>
            </div>
            <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white uppercase tracking-tighter leading-none">
              EXPERIENCE
            </h2>
          </div>
          <p className="text-white/60 text-sm md:text-base font-medium max-w-sm leading-relaxed">
            <strong className="text-white font-bold">1 year of internship experience</strong> across full-stack web apps, scalable backend APIs, AI systems, and hardware integration.
          </p>
        </div>

        {/* Timeline Wrapper */}
        <div className="relative flex flex-col gap-8 sm:gap-10">
          {/* Continuous Vertical Purple Rail */}
          <div
            aria-hidden="true"
            className="absolute left-5 sm:left-7 top-5 sm:top-7 bottom-5 sm:bottom-7 w-[2px] -translate-x-1/2 bg-gradient-to-b from-[#8B5CF6] via-[#7C3AED]/60 to-[#7C3AED]/10 pointer-events-none"
          />

          {experienceList.map((exp, index) => (
            <ExperienceTimelineCard
              key={exp.organization}
              exp={exp}
              index={index}
              onPreviewImage={setPreviewMedia}
            />
          ))}
        </div>
      </div>

      {/* Photo Lightbox Modal */}
      {previewMedia && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-lg flex items-center justify-center p-4"
          onClick={() => setPreviewMedia(null)}
        >
          <div
            className="bg-[#12101a] border border-white/15 rounded-2xl max-w-3xl w-full p-4 relative shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setPreviewMedia(null)}
              aria-label="Close image preview"
              className="absolute top-6 right-6 z-10 w-9 h-9 rounded-full bg-black/60 text-white hover:bg-black/90 flex items-center justify-center border border-white/15 transition-colors cursor-pointer"
            >
              ✕
            </button>
            <img
              src={previewMedia.src}
              alt={previewMedia.alt}
              className="w-full max-h-[78vh] object-contain rounded-xl bg-black/40"
            />
            <p className="text-white/80 text-xs font-mono font-bold uppercase tracking-widest text-center mt-3">
              {previewMedia.caption}
            </p>
          </div>
        </div>
      )}
    </section>
  );
};

export default Experience;
