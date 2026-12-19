"use client";

import ScrollReveal, { ScrollRevealStagger, ScrollRevealItem } from "@/components/ScrollReveal";
import { VACUUM_FEATURE_ROWS } from "./homecareData";

const VACUUM_MOBILE_ITEMS = VACUUM_FEATURE_ROWS.flat();

export function HomeVacuumSection() {
  return (
    <>
      {/* Mobile Layout — Figma Flow 2 (< md) */}
      <section className="md:hidden bg-black w-full overflow-hidden">
        {/* Top Edge-to-Edge Living Room Photo Framing Entire Vacuum & Nozzle */}
        <div className="relative w-full aspect-[16/10.5] sm:aspect-[16/9] overflow-hidden">
          <img
            alt="Vacuum cleaning in contemporary home"
            src="/homecare-assets/76a03af41206c960.png"
            className="w-full h-full object-cover object-[74%_center]"
          />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(180deg, rgba(0, 0, 0, 0) 45%, rgba(0, 0, 0, 0.55) 75%, #000000 100%)",
            }}
          />
        </div>

        {/* Heading + 2x3 Icon Grid */}
        <div className="max-w-[520px] mx-auto px-5 pt-2 pb-12">
          <ScrollReveal direction="up" margin="0px" className="flex flex-col items-start text-left mb-8">
            <span className="inline-flex items-center px-3.5 py-1 rounded-full border border-white/25 font-open-sans text-[9.5px] font-bold tracking-[0.14em] uppercase text-white/90 mb-3.5">
              VACUUM CLEANING
            </span>
            <h2 className="font-montserrat font-medium text-white text-[23px] xs:text-[25px] leading-[1.2] tracking-tight">
              Vacuum Cleaning for Every Corner of Your Home
            </h2>
          </ScrollReveal>

          <ScrollRevealStagger
            className="grid grid-cols-2 gap-x-4 gap-y-8"
            staggerDelay={0.05}
            margin="0px"
          >
            {VACUUM_MOBILE_ITEMS.map((item) => (
              <ScrollRevealItem
                key={item.title}
                className="flex flex-col items-center text-center"
              >
                <div className="w-6 h-6 mb-2.5 flex items-center justify-center">
                  <img alt={item.title} src={item.icon} className="w-full h-full object-contain" />
                </div>
                <p className="font-open-sans text-[9px] font-semibold tracking-[0.09em] uppercase text-white/55 mb-1 leading-tight">
                  {item.kicker}
                </p>
                <p className="font-montserrat text-[13.5px] xs:text-[14.5px] font-medium text-white leading-tight">
                  {item.title}
                </p>
              </ScrollRevealItem>
            ))}
          </ScrollRevealStagger>
        </div>
      </section>

      {/* Desktop Layout — Figma Desktop (>= md) */}
      <div className="hidden md:block w-full">
        <div className="hc-vacuum-wrap">
      <section className="hc-vacuum-section" data-node-id="2178:38">
        <img
          alt="Vacuum cleaning in contemporary home"
          className="hc-vacuum-bg-img"
          src="/homecare-assets/3fbac40623d3bbc7.png"
          data-node-id="2178:39"
        />
        <div className="hc-vacuum-scrim" data-node-id="2178:40" />

        <div className="hc-vacuum-content" data-node-id="2178:41">
          <ScrollReveal direction="up" className="hc-vacuum-heading" data-node-id="2178:42">
            <div className="hc-vacuum-kicker" data-node-id="2178:43">
              <span data-node-id="2178:44">VACUUM CLEANING</span>
            </div>
            <h2 className="hc-vacuum-title" data-node-id="2178:45">
              Vacuum Cleaning for Every Corner of Your Home
            </h2>
          </ScrollReveal>

          <ScrollRevealStagger className="hc-vacuum-grid" staggerDelay={0.08} data-node-id="2178:46">
            {VACUUM_FEATURE_ROWS.map((row, rowIdx) => (
              <div key={rowIdx} className="hc-vacuum-row">
                {row.map((item) => (
                  <ScrollRevealItem key={item.title} className="hc-vacuum-card">
                    <div className="hc-vacuum-card-icon">
                      <img alt={item.title} src={item.icon} />
                    </div>
                    <p className="hc-vacuum-card-kicker">{item.kicker}</p>
                    <p className="hc-vacuum-card-title">{item.title}</p>
                  </ScrollRevealItem>
                ))}
              </div>
            ))}
          </ScrollRevealStagger>
        </div>
      </section>
    </div>
      </div>
    </>
  );
}
