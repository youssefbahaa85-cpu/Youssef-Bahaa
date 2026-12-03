import React from 'react';
import { FadeIn } from '../components/FadeIn';
import { EXPERIENCES, SERVICES } from '../data/portfolioData';

export const ServicesSection: React.FC = () => {
  return (
    <section
      id="services"
      className="relative bg-white px-5 pt-20 pb-28 text-[#0C0C0C] rounded-t-[40px] sm:rounded-t-[50px] sm:px-8 sm:pt-24 sm:pb-36 md:rounded-t-[60px] md:px-10 md:pt-32 md:pb-44"
    >
      <FadeIn delay={0} y={40}>
        <h2
          className="mb-16 text-center font-black uppercase leading-none tracking-tight text-[#0C0C0C] sm:mb-20 md:mb-28"
          style={{ fontSize: 'clamp(3rem, 12vw, 160px)' }}
        >
          Services
        </h2>
      </FadeIn>

      {/* Numbered Services List */}
      <div className="mx-auto max-w-5xl">
        {SERVICES.map((service, index) => (
          <FadeIn
            key={service.number}
            delay={index * 0.1}
            y={30}
            className="border-t border-[#0C0C0C]/15 last:border-b"
          >
            <div className="flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:gap-10 sm:py-10 md:gap-16 md:py-12">
              <span
                className="shrink-0 font-black leading-none tracking-tight text-[#0C0C0C] tabular-nums"
                style={{ fontSize: 'clamp(3rem, 10vw, 140px)' }}
              >
                {service.number}
              </span>

              <div className="flex flex-col gap-2 sm:gap-3">
                <h3
                  className="font-medium uppercase leading-tight tracking-wide text-[#0C0C0C]"
                  style={{ fontSize: 'clamp(1rem, 2.2vw, 2.1rem)' }}
                >
                  {service.name}
                </h3>
                <p
                  className="max-w-2xl font-light leading-relaxed text-[#0C0C0C]/60"
                  style={{ fontSize: 'clamp(0.85rem, 1.6vw, 1.25rem)' }}
                >
                  {service.description}
                </p>
                <p className="mt-1 text-xs font-medium uppercase tracking-widest text-[#0C0C0C]/45 sm:text-sm">
                  {service.highlights.join(' · ')}
                </p>
              </div>
            </div>
          </FadeIn>
        ))}
      </div>

      {/* Experience Track (Youssef Bahaa's Real Work History) */}
      <div className="mx-auto mt-20 max-w-5xl sm:mt-28">
        <FadeIn delay={0} y={24}>
          <div className="mb-8 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <h3 className="text-2xl font-black uppercase tracking-tight text-[#0C0C0C] sm:text-4xl">
              Work Experience
            </h3>
            <p className="text-xs font-medium uppercase tracking-widest text-[#0C0C0C]/50 sm:text-sm">
              Cairo, Egypt · Agency &amp; Client-Facing Track
            </p>
          </div>
        </FadeIn>

        <div className="border-t border-[#0C0C0C]/15">
          {EXPERIENCES.map((item, idx) => (
            <FadeIn
              key={item.company}
              delay={idx * 0.08}
              y={20}
              className="grid grid-cols-1 gap-2 border-b border-[#0C0C0C]/15 py-6 sm:grid-cols-12 sm:items-baseline sm:gap-6 sm:py-7"
            >
              <div className="sm:col-span-4">
                <p className="text-lg font-semibold uppercase tracking-wide text-[#0C0C0C] sm:text-xl">
                  {item.company}
                </p>
                <p className="text-xs font-medium uppercase tracking-widest text-[#0C0C0C]/45 tabular-nums">
                  {item.period}
                </p>
              </div>
              <div className="sm:col-span-3">
                <p className="text-sm font-medium uppercase tracking-wider text-[#0C0C0C]/80 sm:text-base">
                  {item.role}
                </p>
              </div>
              <div className="sm:col-span-5">
                <p className="text-sm font-light leading-relaxed text-[#0C0C0C]/65 sm:text-base">
                  {item.summary}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};
