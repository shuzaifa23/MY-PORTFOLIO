import { educationList } from '../data/portfolioData';

const getCompletedYear = (duration) => {
  const parts = String(duration).split(/[–-]/);
  return parts[parts.length - 1].trim();
};

const TimelineNode = ({ year, isPrimary }) => (
  <div className="relative z-10 flex flex-col items-center shrink-0">
    <div
      className={`w-10 h-10 sm:w-14 sm:h-14 rounded-full flex items-center justify-center text-[10px] sm:text-xs font-mono font-black tracking-wider uppercase text-white border transition-all duration-300 ${
        isPrimary
          ? 'bg-gradient-to-br from-[#8B5CF6] to-[#6D28D9] border-purple-300/40 shadow-[0_0_28px_rgba(139,92,246,0.65)]'
          : 'bg-gradient-to-br from-[#7C3AED] to-[#5B21B6] border-purple-300/25 shadow-[0_0_20px_rgba(124,58,237,0.45)]'
      }`}
    >
      {year}
    </div>
  </div>
);

const EducationCard = ({ edu, index }) => {
  const isFirst = index === 0;
  const completedYear = getCompletedYear(edu.duration);

  return (
    <div data-aos="fade-up" data-aos-delay={index * 120} className="relative flex gap-3.5 sm:gap-6 md:gap-8 items-start">
      <TimelineNode year={completedYear} isPrimary={isFirst} />

      <div
        className={`flex-1 rounded-2xl p-6 md:p-8 bg-[#0d0c12]/90 backdrop-blur-md border transition-all duration-300 relative group ${
          isFirst
            ? 'border-[#7C3AED]/60 shadow-[0_0_40px_rgba(124,58,237,0.12)] hover:border-[#8B5CF6]'
            : 'border-white/12 hover:border-[#7C3AED]/50'
        }`}
      >
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="flex-1">
            <span className="text-purple-400 text-xs font-mono font-bold tracking-widest uppercase block mb-2">
              {edu.duration}
            </span>
            <h3 className="text-white text-xl md:text-2xl font-black uppercase tracking-tight mb-2 group-hover:text-purple-300 transition-colors">
              {edu.degree}
            </h3>
            <p className="text-white/90 text-base md:text-lg font-bold tracking-wide uppercase mb-2">
              🏫 {edu.institution}
            </p>
            <p className="text-white/55 text-xs sm:text-sm font-mono">
              📍 {edu.location}
            </p>
          </div>

          <div className="flex shrink-0 self-start md:self-center">
            <div className="bg-purple-600/20 border border-purple-500/30 rounded-2xl py-3.5 px-5 text-center shadow-[inset_0_2px_4px_rgba(0,0,0,0.2)]">
              <span className="text-white/50 text-[10px] font-mono font-bold uppercase tracking-widest block mb-1">
                Status
              </span>
              <span className="text-purple-300 text-sm font-black font-sans tracking-wide">
                {edu.gpa}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const Education = () => {
  return (
    <section
      id="education"
      className="bg-[#0a0a0a] pt-20 sm:pt-24 pb-28 sm:pb-32 px-4 sm:px-6 md:px-12 w-full relative overflow-hidden font-sans bg-[linear-gradient(to_right,#80808005_1px,transparent_1px),linear-gradient(to_bottom,#80808005_1px,transparent_1px)] bg-[size:80px_80px]"
    >
      {/* Subtle top separator gradient from Experience to Education */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-500/30 to-transparent pointer-events-none z-10" />

      {/* Decorative Blur Spheres */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-600/5 rounded-full blur-[150px] pointer-events-none z-0" />

      <div className="max-w-6xl mx-auto relative z-20">
        {/* Header */}
        <div
          data-aos="fade-up"
          className="mb-12 md:mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white uppercase tracking-tighter leading-none">
            EDUCATION
          </h2>
          <p className="text-white/55 text-sm md:text-base font-medium max-w-sm leading-relaxed">
            Academic qualifications and computer science foundations.
          </p>
        </div>

        {/* Education Timeline */}
        <div className="relative flex flex-col gap-8 sm:gap-10">
          <div
            aria-hidden="true"
            className="absolute left-5 sm:left-7 top-5 sm:top-7 bottom-5 sm:bottom-7 w-[2px] -translate-x-1/2 bg-gradient-to-b from-[#8B5CF6] via-[#7C3AED]/60 to-[#7C3AED]/10 pointer-events-none"
          />

          {educationList.map((edu, index) => (
            <EducationCard key={edu.institution} edu={edu} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
