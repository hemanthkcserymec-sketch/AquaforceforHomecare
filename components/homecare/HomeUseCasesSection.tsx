"use client";

import { useRef, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import ScrollReveal from "@/components/ScrollReveal";
import { USE_CASE_TABS } from "./homecareData";

export function HomeUseCasesSection() {
  const [activeId, setActiveId] = useState<string>(USE_CASE_TABS[0].id);
  const [mobileIndex, setMobileIndex] = useState(0);
  const mobileCarouselRef = useRef<HTMLDivElement>(null);
  const activeTab = USE_CASE_TABS.find((tab) => tab.id === activeId) ?? USE_CASE_TABS[0];

  const handleMobileScroll = () => {
    const el = mobileCarouselRef.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    if (!card) return;
    const step = card.offsetWidth + 12;
    const idx = Math.round(el.scrollLeft / step);
    setMobileIndex(Math.max(0, Math.min(USE_CASE_TABS.length - 1, idx)));
  };

  const scrollToSlide = (idx: number) => {
    const el = mobileCarouselRef.current;
    if (!el) return;
    const card = el.firstElementChild as HTMLElement | null;
    if (!card) return;
    el.scrollTo({ left: idx * (card.offsetWidth + 12), behavior: "smooth" });
    setMobileIndex(idx);
  };

  return (
    <>
      {/* Mobile Layout — Figma Flow 2 (< md) */}
      <section className="md:hidden bg-white py-11 w-full overflow-hidden">
        <ScrollReveal
          direction="up"
          margin="0px"
          className="max-w-[520px] mx-auto px-5 flex flex-col items-start text-left"
        >
          <span className="font-open-sans text-[10.5px] font-bold tracking-[0.06em] uppercase text-[#005da6] mb-2">
            HOME CARE USE CASES
          </span>
          <h2 className="font-montserrat text-[24px] xs:text-[26px] font-bold leading-[1.16] tracking-tight text-[#0f1729] mb-2.5">
            One Machine. Multiple Ways to Clean.
          </h2>
          <p className="font-open-sans text-[13.5px] leading-[1.55] text-[#5b6676] mb-2.5">
            From everyday home cleaning to outdoor spaces, AquaForce® 1400 makes cleaning more
            convenient.
          </p>
          <p className="font-open-sans text-[11px] font-medium text-[#64748b] mb-4">
            Swipe to explore all six use cases →
          </p>
        </ScrollReveal>

        <div
          ref={mobileCarouselRef}
          onScroll={handleMobileScroll}
          className="flex gap-3 overflow-x-auto snap-x snap-mandatory scroll-smooth scroll-px-5 px-5 pb-3 no-scrollbar"
        >
          {USE_CASE_TABS.map((tab) => (
            <div
              key={tab.id}
              className="flex-none w-[84vw] max-w-[325px] snap-start bg-white rounded-[14px] border border-[#e5ebf0] shadow-[0_2px_12px_rgba(15,23,42,0.05)] overflow-hidden flex flex-col text-left"
            >
              <div className="w-full aspect-[16/10] overflow-hidden bg-slate-100 shrink-0">
                <img
                  alt={tab.label}
                  src={tab.image}
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="p-4 flex flex-col gap-1">
                <h3 className="font-montserrat font-bold text-[#0f1729] text-[15px] leading-snug">
                  {tab.label}
                </h3>
                <p className="font-open-sans text-[#5b6676] text-[12.5px] leading-relaxed">
                  {tab.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Carousel Dot Indicators */}
        <div className="flex items-center justify-center gap-1.5 mt-3">
          {USE_CASE_TABS.map((tab, idx) => (
            <button
              key={tab.id}
              type="button"
              aria-label={`View ${tab.label}`}
              onClick={() => scrollToSlide(idx)}
              className={`h-1.5 rounded-full transition-all cursor-pointer ${
                idx === mobileIndex ? "w-5 bg-[#005da6]" : "w-1.5 bg-slate-300"
              }`}
            />
          ))}
        </div>
      </section>

      {/* Desktop Layout — Figma Desktop (>= md) */}
      <div className="hidden md:block w-full">
        <div className="hc-use-cases-wrap">
      <section className="hc-use-cases-section" data-node-id="2108:680">
        <ScrollReveal direction="up" className="hc-use-cases-header" data-node-id="I2108:680;2108:135">
          <div className="hc-use-cases-header-top" data-node-id="I2108:680;2108:136">
            <div className="hc-kicker-pill" data-node-id="I2108:680;2108:137">
              <span className="hc-kicker-pill-text" data-node-id="I2108:680;2108:138">
                HOME CARE USE CASES
              </span>
            </div>
            <h2 className="hc-use-cases-title" data-node-id="I2108:680;2108:139">
              One Machine. Multiple Ways to Clean.
            </h2>
          </div>
          <p className="hc-use-cases-subtitle" data-node-id="I2108:680;2108:140">
            From everyday home cleaning to outdoor spaces, AquaForce® 1400 makes cleaning more
            convenient.
          </p>
        </ScrollReveal>

        <div className="hc-use-cases-bento" data-node-id="I2108:680;2108:141">
          <div className="hc-use-cases-featured" data-node-id="I2108:680;2134:79">
            <div className="hc-use-cases-image-col" data-node-id="I2108:680;2108:157">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeTab.id}
                  initial={{ opacity: 0, scale: 1.02 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                  alt={activeTab.label}
                  className={
                    activeTab.isCroppedHero
                      ? "hc-use-cases-active-img--cropped"
                      : "hc-use-cases-active-img"
                  }
                  src={activeTab.image}
                />
              </AnimatePresence>
            </div>
            <div className="hc-use-cases-desc-col" data-node-id="I2108:680;2108:160">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="hc-use-cases-desc-content"
                  data-node-id="I2108:680;2108:161"
                >
                  <p className="hc-use-cases-active-title" data-node-id="I2108:680;2134:80">
                    {activeTab.label}
                  </p>
                  <p className="hc-use-cases-active-desc" data-node-id="I2108:680;2108:162">
                    {activeTab.description}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="hc-use-cases-tabs-row" data-node-id="I2108:680;2108:142" role="tablist">
            {USE_CASE_TABS.map((tab) => {
              const isActive = tab.id === activeTab.id;
              const isCompactGap = tab.id === "home-garden-equipment";
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveId(tab.id)}
                  className={`hc-use-case-tab${isActive ? " hc-use-case-tab--active" : ""}${
                    isCompactGap ? " hc-use-case-tab--compact-gap" : ""
                  }`}
                >
                  <div className="hc-use-case-tab-thumb">
                    <img alt={tab.label} src={tab.image} />
                  </div>
                  <p className="hc-use-case-tab-label">{tab.label}</p>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </div>
      </div>
    </>
  );
}
