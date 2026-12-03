import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, Play, X } from 'lucide-react';
import { MARQUEE_VIDEOS, type MarqueeVideo } from '../data/portfolioData';

const ROW_1_BASE = MARQUEE_VIDEOS.filter((v) => v.row === 1);
const ROW_2_BASE = MARQUEE_VIDEOS.filter((v) => v.row === 2);

const ROW_1_ITEMS = [...ROW_1_BASE, ...ROW_1_BASE, ...ROW_1_BASE];
const ROW_2_ITEMS = [...ROW_2_BASE, ...ROW_2_BASE, ...ROW_2_BASE];

interface MarqueeVideoTileProps {
  video: MarqueeVideo;
  onSelect: (video: MarqueeVideo) => void;
}

const MarqueeVideoTile: React.FC<MarqueeVideoTileProps> = ({ video, onSelect }) => {
  const tileRef = useRef<HTMLButtonElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const node = tileRef.current;
    const vid = videoRef.current;
    if (!node || !vid) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          vid.play().catch(() => {
            // Autoplay fallback handled by poster image
          });
        } else {
          vid.pause();
        }
      },
      { rootMargin: '140px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const sizeClass =
    video.format === 'split'
      ? 'h-[240px] w-[270px] sm:h-[290px] sm:w-[326px] md:h-[340px] md:w-[382px]'
      : 'h-[240px] w-[142px] sm:h-[290px] sm:w-[170px] md:h-[340px] md:w-[200px]';

  return (
    <button
      ref={tileRef}
      type="button"
      onClick={() => onSelect(video)}
      aria-label={`Watch ${video.title} (${video.category})`}
      className={`group relative ${sizeClass} shrink-0 cursor-pointer overflow-hidden rounded-2xl bg-[#15171b] text-left focus-visible:outline-2 focus-visible:outline-[#BBCCD7]`}
    >
      <video
        ref={videoRef}
        src={video.src}
        poster={video.poster}
        muted
        loop
        playsInline
        preload="none"
        className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
      />

      {/* Hover Scrim & Caption */}
      <div className="pointer-events-none absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-black/80 via-black/15 to-transparent p-3.5 opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100 sm:p-4">
        <div className="flex justify-end">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-black/65 text-white backdrop-blur-sm">
            <Play className="h-4 w-4 fill-current translate-x-[1px]" />
          </span>
        </div>

        <div>
          <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-[#BBCCD7]/85">
            {video.category}
          </p>
          <p className="mt-0.5 text-sm font-semibold uppercase tracking-wide text-white leading-tight sm:text-base">
            {video.title}
          </p>
        </div>
      </div>
    </button>
  );
};

export const MarqueeSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const row1Ref = useRef<HTMLDivElement>(null);
  const row2Ref = useRef<HTMLDivElement>(null);
  const [activeVideo, setActiveVideo] = useState<MarqueeVideo | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    let rafId = 0;

    const updateTransforms = () => {
      const section = sectionRef.current;
      if (!section) return;

      const sectionTop = section.offsetTop;
      const offset = (window.scrollY - sectionTop + window.innerHeight) * 0.3;

      if (row1Ref.current) {
        row1Ref.current.style.transform = `translate3d(${offset - 200}px, 0, 0)`;
      }
      if (row2Ref.current) {
        row2Ref.current.style.transform = `translate3d(${-(offset - 200)}px, 0, 0)`;
      }
    };

    const handleScroll = () => {
      if (rafId) cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateTransforms);
    };

    updateTransforms();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  useEffect(() => {
    if (!activeVideo) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveVideo(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeVideo]);

  return (
    <section
      ref={sectionRef}
      aria-label="AI video production and Before/After reel"
      className="overflow-hidden bg-[#0C0C0C] pt-24 pb-10 sm:pt-32 md:pt-40"
    >
      <div className="flex flex-col gap-3">
        {/* Row 1: moves RIGHT on scroll */}
        <div
          ref={row1Ref}
          className="flex w-max -ml-[600px] gap-3"
          style={{ willChange: 'transform' }}
        >
          {ROW_1_ITEMS.map((video, index) => (
            <MarqueeVideoTile
              key={`r1-${video.id}-${index}`}
              video={video}
              onSelect={setActiveVideo}
            />
          ))}
        </div>

        {/* Row 2: moves LEFT on scroll */}
        <div
          ref={row2Ref}
          className="flex w-max -ml-[200px] gap-3"
          style={{ willChange: 'transform' }}
        >
          {ROW_2_ITEMS.map((video, index) => (
            <MarqueeVideoTile
              key={`r2-${video.id}-${index}`}
              video={video}
              onSelect={setActiveVideo}
            />
          ))}
        </div>
      </div>

      {/* Fullscreen Video Lightbox */}
      <AnimatePresence>
        {activeVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setActiveVideo(null)}
            role="dialog"
            aria-modal="true"
            aria-label={activeVideo.title}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-[28px] border border-[#D7E2EA]/20 bg-[#0C0C0C] shadow-2xl"
            >
              <div className="flex items-center justify-between gap-4 border-b border-[#D7E2EA]/10 px-5 py-4 sm:px-6">
                <div className="min-w-0">
                  <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#BBCCD7]/70">
                    {activeVideo.category}
                  </p>
                  <h3 className="truncate text-lg font-bold uppercase tracking-wide text-white sm:text-xl">
                    {activeVideo.title}
                  </h3>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <a
                    href={activeVideo.driveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#D7E2EA]/30 px-4 py-2 text-xs font-medium uppercase tracking-widest text-[#D7E2EA] whitespace-nowrap transition-colors hover:border-[#D7E2EA] hover:bg-[#D7E2EA]/10"
                  >
                    <span>Google Drive</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                  <button
                    type="button"
                    onClick={() => setActiveVideo(null)}
                    aria-label="Close video player"
                    className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#D7E2EA]/20 text-[#D7E2EA] transition-colors hover:bg-[#D7E2EA]/10"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-center bg-black p-3 sm:p-5">
                <video
                  key={activeVideo.id}
                  src={activeVideo.src}
                  poster={activeVideo.poster}
                  controls
                  autoPlay
                  loop
                  playsInline
                  className="max-h-[72vh] w-auto max-w-full rounded-xl object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
