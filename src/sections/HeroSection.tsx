import React from 'react';
import { FadeIn } from '../components/FadeIn';
import { Magnet } from '../components/Magnet';
import { ContactButton } from '../components/ContactButton';
import { ResilientImage } from '../components/ResilientImage';
import { PROFILE } from '../data/portfolioData';

interface HeroSectionProps {
  onOpenContact: () => void;
}

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
];

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenContact }) => {
  return (
    <section
      id="hero"
      className="relative flex h-screen min-h-[640px] flex-col justify-between bg-[#0C0C0C]"
      style={{ overflowX: 'clip' }}
    >
      {/* Top Navigation + Monumental Display Heading */}
      <div className="relative z-20 flex flex-col">
        <FadeIn as="nav" delay={0} y={-20} className="w-full px-6 pt-6 md:px-10 md:pt-8">
          <div className="flex w-full items-center justify-between gap-4">
            {NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-sm font-medium uppercase tracking-wider text-[#D7E2EA] whitespace-nowrap shrink-0 transition-opacity duration-200 hover:opacity-70 md:text-lg lg:text-[1.4rem]"
              >
                {item.label}
              </a>
            ))}
          </div>
        </FadeIn>

        <div className="overflow-hidden px-3 sm:px-5 md:px-8">
          <FadeIn delay={0.15} y={40}>
            <h1 className="hero-heading mt-6 w-full text-center font-black uppercase leading-none tracking-tight whitespace-nowrap text-[11.2vw] sm:mt-4 sm:text-[11.5vw] md:-mt-5 md:text-[11.8vw] lg:text-[12vw]">
              Hi, i&rsquo;m {PROFILE.firstName}
            </h1>
          </FadeIn>
        </div>
      </div>

      {/* Centered Magnetic Portrait */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 z-10 w-[250px] -translate-x-1/2 -translate-y-1/2 sm:top-auto sm:bottom-0 sm:w-[320px] sm:translate-y-0 md:w-[390px] lg:w-[440px]">
        <FadeIn delay={0.6} y={30}>
          <Magnet
            padding={150}
            strength={3}
            activeTransition="transform 0.3s ease-out"
            inactiveTransition="transform 0.6s ease-in-out"
            className="pointer-events-auto"
          >
            <div className="relative">
              <ResilientImage
                src={PROFILE.heroPortrait}
                alt={PROFILE.fullName}
                fallbackTitle={PROFILE.fullName}
                className="block h-auto max-h-[70vh] w-full select-none object-contain object-bottom drop-shadow-[0_24px_48px_rgba(0,0,0,0.75)]"
                draggable={false}
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#0C0C0C] via-[#0C0C0C]/45 to-transparent"
              />
            </div>
          </Magnet>
        </FadeIn>
      </div>

      {/* Bottom Descriptor & Primary Action */}
      <div className="relative z-20 flex items-end justify-between gap-4 px-6 pb-7 sm:pb-8 md:px-10 md:pb-10">
        <FadeIn delay={0.35} y={20}>
          <p
            className="max-w-[180px] font-light uppercase leading-snug tracking-wide text-[#D7E2EA] sm:max-w-[250px] md:max-w-[310px]"
            style={{ fontSize: 'clamp(0.75rem, 1.4vw, 1.4rem)' }}
          >
            {PROFILE.tagline}
          </p>
        </FadeIn>

        <FadeIn delay={0.5} y={20}>
          <ContactButton onClick={onOpenContact} />
        </FadeIn>
      </div>
    </section>
  );
};
