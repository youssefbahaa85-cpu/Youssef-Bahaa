import React, { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { ArrowUpRight, Mail, MessageCircle, FileText, ArrowUp } from 'lucide-react';
import { FadeIn } from '../components/FadeIn';
import { LiveProjectButton } from '../components/LiveProjectButton';
import { ContactButton } from '../components/ContactButton';
import { ResilientImage } from '../components/ResilientImage';
import {
  ARCHIVE_PROJECTS,
  FEATURED_PROJECTS,
  PROFILE,
  type FeaturedProject,
} from '../data/portfolioData';

interface StickyProjectCardProps {
  project: FeaturedProject;
  index: number;
  totalCards: number;
  progress: MotionValue<number>;
}

const StickyProjectCard: React.FC<StickyProjectCardProps> = ({
  project,
  index,
  totalCards,
  progress,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const targetScale = 1 - (totalCards - 1 - index) * 0.03;
  const rangeStart = index * (1 / totalCards);
  const scale = useTransform(progress, [rangeStart, 1], [1, targetScale]);

  return (
    <div className="sticky top-16 flex min-h-[85vh] items-start justify-center sm:top-24 md:top-28">
      <motion.article
        style={{
          scale: prefersReducedMotion ? 1 : scale,
          top: `${index * 28}px`,
          willChange: 'transform',
        }}
        className="relative w-full max-w-6xl rounded-[40px] border-2 border-[#D7E2EA] bg-[#0C0C0C] p-4 shadow-[0_24px_80px_rgba(0,0,0,0.65)] sm:rounded-[50px] sm:p-6 md:rounded-[60px] md:p-8"
      >
        {/* Top Row: Number, Category, Name & Live Project Button */}
        <div className="mb-5 flex flex-col justify-between gap-4 sm:mb-6 sm:flex-row sm:items-center md:mb-8">
          <div className="flex items-center gap-4 sm:gap-6 md:gap-8">
            <span
              className="shrink-0 font-black leading-none tracking-tight text-[#D7E2EA] tabular-nums"
              style={{ fontSize: 'clamp(2.5rem, 7vw, 108px)' }}
            >
              {project.number}
            </span>

            <div className="min-w-0">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#BBCCD7]/70 sm:text-sm">
                {project.category}
              </p>
              <h3
                className="font-bold uppercase leading-tight tracking-tight text-[#D7E2EA]"
                style={{ fontSize: 'clamp(1.25rem, 3vw, 2.5rem)' }}
              >
                {project.name}
              </h3>
              <p className="mt-1 hidden max-w-lg text-sm font-light leading-snug text-[#D7E2EA]/65 md:block">
                {project.description}
              </p>
            </div>
          </div>

          <LiveProjectButton href={project.liveUrl} className="self-start sm:self-center" />
        </div>

        {/* Bottom Row: 40% Stacked Left Column + 60% Tall Right Column */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:gap-5">
          {/* Left Column (~40% width: 5 of 12 cols) */}
          <div className="flex flex-col gap-4 md:col-span-5 md:gap-5">
            {/* Left Top Project Visual */}
            <div
              className="overflow-hidden rounded-[30px] bg-[#14161a] sm:rounded-[40px] md:rounded-[50px]"
              style={{ height: 'clamp(130px, 16vw, 230px)' }}
            >
              <ResilientImage
                src={project.col1TopImage}
                alt={`${project.name} primary campaign visual`}
                fallbackTitle={project.name}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>

            {/* Left Bottom Project Visual */}
            <div
              className="overflow-hidden rounded-[30px] bg-[#14161a] sm:rounded-[40px] md:rounded-[50px]"
              style={{ height: 'clamp(160px, 22vw, 310px)' }}
            >
              <ResilientImage
                src={project.col1BottomImage}
                alt={`${project.name} campaign deliverables`}
                fallbackTitle={project.name}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          {/* Right Column (~60% width: 7 of 12 cols) */}
          <div
            className={`h-[260px] overflow-hidden rounded-[30px] sm:h-[340px] sm:rounded-[40px] md:col-span-7 md:h-auto md:rounded-[50px] ${
              project.col2Fit === 'contain' ? 'bg-black p-2 sm:p-4' : 'bg-[#14161a]'
            }`}
          >
            <ResilientImage
              src={project.col2TallImage}
              alt={`${project.name} featured presentation visual`}
              fallbackTitle={project.name}
              loading="lazy"
              className={`h-full w-full ${
                project.col2Fit === 'contain' ? 'object-contain' : 'object-cover'
              }`}
            />
          </div>
        </div>
      </motion.article>
    </div>
  );
};

interface ProjectsSectionProps {
  onOpenContact: () => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onOpenContact }) => {
  const stackContainerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: stackContainerRef,
    offset: ['start start', 'end end'],
  });

  return (
    <section
      id="projects"
      className="relative z-10 -mt-10 rounded-t-[40px] bg-[#0C0C0C] px-5 pt-20 pb-16 sm:-mt-12 sm:rounded-t-[50px] sm:px-8 sm:pt-24 md:-mt-14 md:rounded-t-[60px] md:px-10 md:pt-32"
    >
      {/* Section Title */}
      <FadeIn delay={0} y={40}>
        <h2
          className="hero-heading mb-14 text-center font-black uppercase leading-none tracking-tight sm:mb-20 md:mb-24"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Project
        </h2>
      </FadeIn>

      {/* 3 Sticky-Stacking Project Cards */}
      <div ref={stackContainerRef} className="relative mx-auto flex max-w-6xl flex-col gap-10 pb-24 sm:gap-12 md:pb-32">
        {FEATURED_PROJECTS.map((project, index) => (
          <StickyProjectCard
            key={project.number}
            project={project}
            index={index}
            totalCards={FEATURED_PROJECTS.length}
            progress={scrollYProgress}
          />
        ))}
      </div>

      {/* Additional Case Studies Archive (Remaining 5 Real Projects from Youssef's Portfolio) */}
      <div className="mx-auto mt-10 max-w-6xl sm:mt-16">
        <FadeIn delay={0} y={24}>
          <div className="mb-8 flex flex-col justify-between gap-2 border-b border-[#D7E2EA]/15 pb-6 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#BBCCD7]/60">
                Full Case Study Archive
              </p>
              <h3 className="mt-1 text-2xl font-black uppercase tracking-tight text-[#D7E2EA] sm:text-4xl">
                More Selected Work
              </h3>
            </div>
            <p className="text-xs font-light uppercase tracking-widest text-[#D7E2EA]/55 sm:text-sm">
              Click any case study to open Google Drive deck
            </p>
          </div>
        </FadeIn>

        <div>
          {ARCHIVE_PROJECTS.map((item, idx) => (
            <FadeIn key={item.number} delay={idx * 0.06} y={20}>
              <a
                href={item.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between gap-5 border-b border-[#D7E2EA]/15 py-6 transition-colors duration-200 hover:border-[#D7E2EA]/40 sm:flex-row sm:items-center sm:py-8"
              >
                <div className="flex items-center gap-4 sm:gap-6">
                  <span className="text-2xl font-black tracking-tight text-[#BBCCD7]/55 tabular-nums sm:text-4xl">
                    {item.number}
                  </span>

                  <div
                    className={`flex h-16 w-24 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-[#D7E2EA]/15 sm:h-20 sm:w-32 ${
                      item.thumbnailFit === 'contain'
                        ? `${item.thumbnailBg || 'bg-[#14171c]'} p-2.5`
                        : 'bg-[#14171c]'
                    }`}
                  >
                    <ResilientImage
                      src={item.thumbnail}
                      alt={item.name}
                      fallbackTitle={item.name}
                      loading="lazy"
                      className={
                        item.thumbnailFit === 'contain'
                          ? 'max-h-full max-w-full object-contain'
                          : 'h-full w-full object-cover'
                      }
                    />
                  </div>

                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.18em] text-[#BBCCD7]/60">
                      {item.category}
                    </p>
                    <h4 className="text-lg font-bold uppercase tracking-wide text-[#D7E2EA] transition-colors group-hover:text-white sm:text-2xl">
                      {item.name}
                    </h4>
                    <p className="mt-0.5 max-w-xl text-sm font-light text-[#D7E2EA]/60">
                      {item.description}
                    </p>
                  </div>
                </div>

                <span className="inline-flex items-center gap-2 self-start rounded-full border border-[#D7E2EA]/35 px-5 py-2 text-xs font-medium uppercase tracking-widest text-[#D7E2EA] whitespace-nowrap shrink-0 transition-all duration-200 group-hover:border-[#D7E2EA] group-hover:bg-[#D7E2EA]/10 sm:self-center sm:text-sm">
                  <span>Open Deck</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </a>
            </FadeIn>
          ))}
        </div>
      </div>

      {/* Contact & Footer Section */}
      <footer id="contact" className="mx-auto mt-24 max-w-6xl border-t border-[#D7E2EA]/15 pt-16 sm:mt-32 sm:pt-24">
        <div className="flex flex-col items-center text-center">
          <FadeIn delay={0} y={30}>
            <p className="text-xs font-medium uppercase tracking-[0.25em] text-[#BBCCD7]/70 sm:text-sm">
              {PROFILE.location} · {PROFILE.phoneDisplay}
            </p>
            <h2
              className="hero-heading mt-3 font-black uppercase leading-none tracking-tight"
              style={{ fontSize: 'clamp(3rem, 11vw, 140px)' }}
            >
              Let&rsquo;s Talk
            </h2>
          </FadeIn>

          <FadeIn delay={0.15} y={20} className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <ContactButton onClick={onOpenContact} label="Contact Me" />
            <a
              href={PROFILE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#D7E2EA]/50 px-7 py-3 text-xs font-medium uppercase tracking-widest text-[#D7E2EA] whitespace-nowrap shrink-0 transition-colors duration-200 hover:border-[#D7E2EA] hover:bg-[#D7E2EA]/10 sm:px-9 sm:py-3.5 sm:text-sm"
            >
              <MessageCircle className="h-4 w-4" />
              <span>WhatsApp</span>
            </a>
          </FadeIn>

          {/* Direct Links Row */}
          <div className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs font-medium uppercase tracking-widest text-[#D7E2EA]/75 sm:text-sm">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-2 transition-colors hover:text-white"
            >
              <Mail className="h-4 w-4" />
              <span>{PROFILE.email}</span>
            </a>
            <a
              href={PROFILE.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 transition-colors hover:text-white"
            >
              <FileText className="h-4 w-4" />
              <span>Resume PDF</span>
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-white"
            >
              LinkedIn
            </a>
            <a
              href={PROFILE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-white"
            >
              Instagram
            </a>
            <a
              href={PROFILE.facebookUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-white"
            >
              Facebook
            </a>
          </div>
        </div>

        {/* Bottom Copyright & Back to Top */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-[#D7E2EA]/10 pt-8 text-xs font-light uppercase tracking-widest text-[#D7E2EA]/50 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} {PROFILE.fullName}. All rights reserved.</p>
          <a
            href="#hero"
            className="inline-flex items-center gap-1.5 text-[#D7E2EA]/75 transition-colors hover:text-white"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </footer>
    </section>
  );
};
