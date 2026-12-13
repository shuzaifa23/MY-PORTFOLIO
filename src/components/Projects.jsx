import { useState } from 'react';
import { projects, socialLinks } from '../data/portfolioData';
import SkillIcon from './SkillIcon';

const GitHubIcon = () => (
  <svg className="w-5 h-5 transition-transform" fill="currentColor" viewBox="0 0 24 24">
    <path
      fillRule="evenodd"
      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
      clipRule="evenodd"
    />
  </svg>
);

const ProjectMarqueeCard = ({ project, onSelect }) => (
  <article
    onClick={() => onSelect(project)}
    className="w-[285px] sm:w-[350px] md:w-[390px] shrink-0 rounded-xl overflow-hidden bg-[#141414] border border-white/10 hover:border-white/25 transition-all duration-300 flex flex-col cursor-pointer group shadow-[0_20px_50px_rgba(0,0,0,0.45)]"
  >
    {/* Top Vibrant Gradient + Project Artwork Banner */}
    <div
      className={`h-[180px] sm:h-[205px] md:h-[220px] p-4 sm:p-5 flex flex-col justify-between bg-gradient-to-br ${project.gradient} relative overflow-hidden`}
    >
      {/* Project Artwork */}
      {project.image && (
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-90 group-hover:scale-105 group-hover:opacity-100 transition-all duration-700 pointer-events-none"
        />
      )}
      {/* Subtle color tint + legibility scrim */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${project.gradient} opacity-30 mix-blend-screen pointer-events-none`}
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-black/35 pointer-events-none" />

      {/* Top pills: Number // Category + Year */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        <span className="px-2.5 py-1 rounded bg-black/30 backdrop-blur-sm text-white text-[10px] font-mono font-bold tracking-widest uppercase">
          {project.number} // {project.category}
        </span>
        <span className="px-2.5 py-1 rounded bg-black/30 backdrop-blur-sm text-white text-[10px] font-mono font-bold tracking-widest uppercase">
          {project.year}
        </span>
      </div>

      {/* Bottom tech line with logos */}
      <div className="relative z-10 flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
        {project.techTags.slice(0, 4).map((tag) => (
          <span
            key={tag}
            className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded bg-black/30 backdrop-blur-sm text-white text-[10px] font-mono font-bold tracking-wider uppercase"
          >
            <SkillIcon name={tag} />
            <span>{tag}</span>
          </span>
        ))}
      </div>
    </div>

    {/* Dark Card Body */}
    <div className="p-6 flex flex-col justify-between flex-1 bg-[#141414]">
      <div>
        <h3 className="text-white text-base md:text-lg font-black uppercase tracking-tight mb-3 leading-snug group-hover:text-purple-300 transition-colors">
          {project.title}
        </h3>
        <p className="text-white/60 text-xs md:text-sm leading-relaxed font-medium line-clamp-4 mb-5">
          {project.description}
        </p>
      </div>

      {/* Footer Divider + Action */}
      <div className="pt-4 border-t border-white/10 flex items-center justify-between">
        <span className="text-[#D4E137] text-[11px] font-mono font-bold tracking-widest uppercase inline-flex items-center gap-1.5 group-hover:translate-x-1 transition-transform">
          VIEW PROJECT
          <span aria-hidden="true">↗</span>
        </span>
        <span className="text-white/35 text-[10px] font-mono uppercase tracking-wider">
          {project.techTags.length} Skills
        </span>
      </div>
    </div>
  </article>
);

const Projects = () => {
  const [isHovered, setIsHovered] = useState(false);
  const [isTapPaused, setIsTapPaused] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  const isPaused = isHovered || isTapPaused || Boolean(selectedProject);
  // Repeat 2x per half so the marquee fills ultra-wide displays seamlessly
  const halfTrack = [...projects, ...projects];
  const marqueeItems = [...halfTrack, ...halfTrack];

  return (
    <section
      id="projects"
      className="bg-[#080808] pt-24 pb-28 w-full relative overflow-hidden font-sans"
    >
      {/* Header Container */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 mb-10 md:mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <h2
          data-aos="fade-up"
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white uppercase tracking-tighter leading-none"
        >
          PROJECTS
        </h2>

        <button
          type="button"
          onClick={() => setIsTapPaused((prev) => !prev)}
          className="self-start md:self-auto text-left text-white/45 hover:text-white/80 text-[11px] font-mono font-bold tracking-[0.2em] uppercase transition-colors cursor-pointer"
        >
          {isPaused
            ? 'AUTO-SCROLL // PAUSED (TAP TO RESUME)'
            : 'AUTO-SCROLL // TAP OR HOVER TO PAUSE'}
        </button>
      </div>

      {/* Auto-Scrolling Horizontal Marquee */}
      <div
        className="relative w-full overflow-hidden py-2"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Left & Right edge fades */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-8 sm:w-16 bg-gradient-to-r from-[#080808] to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-8 sm:w-16 bg-gradient-to-l from-[#080808] to-transparent z-10" />

        <div
          className="flex gap-6 w-max animate-projects-marquee px-3"
          style={{ animationPlayState: isPaused ? 'paused' : 'running' }}
        >
          {marqueeItems.map((project, idx) => (
            <ProjectMarqueeCard
              key={`${project.id}-${idx}`}
              project={project}
              onSelect={setSelectedProject}
            />
          ))}
        </div>
      </div>

      {/* GitHub CTA */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 mt-14 flex justify-center">
        <a
          href={socialLinks.github}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-3 px-8 py-4 rounded-full border border-white/20 text-white font-bold text-base md:text-lg hover:bg-white hover:text-black hover:shadow-[0_0_30px_rgba(255,255,255,0.15)] transition-all duration-500 group"
        >
          <GitHubIcon />
          Explore All My Repositories
          <svg
            className="w-5 h-5 transform group-hover:translate-x-1 transition-transform"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth="2"
              d="M14 5l7 7m0 0l-7 7m7-7H3"
            />
          </svg>
        </a>
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-lg flex items-center justify-center p-4"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="bg-[#141414] border border-white/15 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className={`p-6 md:p-8 bg-gradient-to-br ${selectedProject.gradient} relative overflow-hidden`}
            >
              {selectedProject.image && (
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="absolute inset-0 w-full h-full object-cover object-center opacity-75 pointer-events-none"
                />
              )}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${selectedProject.gradient} opacity-60 mix-blend-multiply pointer-events-none`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-black/40 pointer-events-none" />
              <div className="relative z-10 flex items-center justify-between gap-3 mb-4">
                <span className="px-2.5 py-1 rounded bg-black/45 backdrop-blur-sm text-white text-[10px] font-mono font-bold tracking-widest uppercase">
                  {selectedProject.number} // {selectedProject.category}
                </span>
                <div className="flex items-center gap-2">
                  <span className="px-2.5 py-1 rounded bg-black/45 backdrop-blur-sm text-white text-[10px] font-mono font-bold tracking-widest uppercase">
                    {selectedProject.year}
                  </span>
                  <button
                    type="button"
                    onClick={() => setSelectedProject(null)}
                    aria-label="Close project details"
                    className="w-8 h-8 rounded-full bg-black/45 text-white hover:bg-black/70 flex items-center justify-center transition-colors cursor-pointer"
                  >
                    ✕
                  </button>
                </div>
              </div>
              <h3 className="relative z-10 text-white text-2xl md:text-3xl font-black tracking-tight">
                {selectedProject.title}
              </h3>
            </div>

            <div className="p-6 md:p-8">
              <p className="text-white/75 text-sm md:text-base leading-relaxed mb-6 font-medium">
                {selectedProject.description}
              </p>

              <h4 className="text-white/40 text-xs font-mono font-bold uppercase tracking-widest mb-3">
                Technologies Used
              </h4>
              <div className="flex flex-wrap gap-2 mb-8">
                {selectedProject.techTags.map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-bold text-white/85 bg-white/5 rounded-full border border-white/10"
                  >
                    <SkillIcon name={tag} />
                    <span>{tag}</span>
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-white/10">
                <a
                  href={selectedProject.links.github || selectedProject.links.githubProfile}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#D4E137] text-black text-sm font-black hover:bg-[#e1ed52] transition-colors"
                >
                  <GitHubIcon />
                  {selectedProject.links.github ? 'Open Repository ↗' : 'View GitHub Profile ↗'}
                </a>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="px-5 py-2.5 rounded-full bg-white/10 text-white text-sm font-bold hover:bg-white/20 transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;
