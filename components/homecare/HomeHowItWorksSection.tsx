"use client";

import ScrollReveal, { ScrollRevealStagger, ScrollRevealItem } from "@/components/ScrollReveal";
import { HOW_IT_WORKS_STEPS } from "./homecareData";

export function HomeHowItWorksSection() {
  return (
    <section
      id="how-it-works"
      className="relative w-full min-h-[700px] xs:min-h-[780px] sm:min-h-[880px] lg:min-h-[1000px] flex flex-col justify-between pt-10 xs:pt-12 sm:pt-16 pb-6 xs:pb-8 sm:pb-10 lg:pb-12 bg-black overflow-hidden"
    >
      {/* Mobile Cinematic Background Image */}
      <div className="sm:hidden absolute inset-0 z-0">
        <img
          src="/homecare-assets/b8c32ad4a7e1fc27.png"
          alt="AquaForce 4 Steps to A Cleaner Home"
          className="w-full h-full object-cover object-[center_20%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/50" />
      </div>

      {/* Desktop Cinematic Background Image */}
      <div className="hidden sm:block absolute inset-0 z-0">
        <img
          src="/homecare-assets/b8c32ad4a7e1fc27.png"
          alt="AquaForce 4 Steps to A Cleaner Home"
          className="w-full h-full object-cover object-[center_30%]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-black/50" />
      </div>

      {/* Top Heading */}
      <ScrollReveal direction="down" className="relative z-10 max-w-4xl mx-auto px-4 text-center">
        <h2 className="text-white">
          <span className="block font-open-sans text-xs xs:text-sm sm:text-lg lg:text-xl font-bold tracking-[0.22em] uppercase text-white/90 mb-1 drop-shadow">
            4 STEPS TO
          </span>
          <span className="block font-montserrat-alternates text-3xl xs:text-4xl sm:text-5xl lg:text-[67.23px] font-medium text-white tracking-normal drop-shadow-md leading-tight">
            A Cleaner Home
          </span>
        </h2>
      </ScrollReveal>

      {/* Bottom 4-Step Image Cards — horizontal scroll on mobile, full-width 4-col grid on desktop */}
      <ScrollReveal
        direction="up"
        delay={0.1}
        className="relative z-10 w-full sm:px-4 lg:px-6 mt-auto"
      >
        {/* Mobile: horizontal scroll */}
        <div className="sm:hidden flex gap-3 overflow-x-auto snap-x snap-mandatory scroll-smooth pl-4 pr-4 pb-2 no-scrollbar">
          {HOW_IT_WORKS_STEPS.map((step) => (
            <div key={step.title} className="flex-none w-[45%] snap-start flex flex-col">
              <div className="relative aspect-[4/3] w-full rounded-xl overflow-hidden border border-white/10 shadow-lg">
                <img
                  src={step.image}
                  alt={step.title}
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="mt-2.5">
                <h3 className="font-montserrat text-sm xs:text-base font-bold text-white leading-snug">
                  {step.title}
                </h3>
                <p className="font-open-sans text-[11px] xs:text-xs text-white/75 leading-snug mt-0.5">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop: full-width 4-col grid */}
        <ScrollRevealStagger
          className="hidden sm:grid sm:grid-cols-4 gap-4 lg:gap-6 w-full"
          staggerDelay={0.08}
        >
          {HOW_IT_WORKS_STEPS.map((step) => (
            <ScrollRevealItem key={step.title} className="flex flex-col">
              <div className="relative aspect-[16/10] w-full rounded-xl overflow-hidden border border-white/10 shadow-lg">
                <img
                  src={step.image}
                  alt={step.title}
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="mt-3">
                <h3 className="font-open-sans text-base lg:text-[20px] font-bold text-white leading-snug">
                  {step.title}
                </h3>
                <p className="font-open-sans text-[13px] lg:text-sm text-white/70 leading-relaxed mt-1">
                  {step.description}
                </p>
              </div>
            </ScrollRevealItem>
          ))}
        </ScrollRevealStagger>
      </ScrollReveal>
    </section>
  );
}
