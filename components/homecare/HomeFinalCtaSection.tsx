"use client";

import { useOrderModal } from "@/context/OrderModalContext";
import ScrollReveal from "@/components/ScrollReveal";

export function HomeFinalCtaSection() {
  const { openModal } = useOrderModal();

  return (
    <>
      {/* Mobile Layout — Figma Flow 2 (< md) */}
      <section className="md:hidden relative w-full bg-[#06090f] overflow-hidden">
        {/* Top Action Photo Framing Subject + Spray Before Fade */}
        <div className="relative w-full h-[290px] sm:h-[340px] overflow-hidden">
          <img
            alt="Home care lifestyle with AquaForce 1400"
            src="/homecare-assets/88eb11a4b3781643.png"
            className="w-full h-full object-cover object-[center_20%] pointer-events-none"
          />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(180deg, rgba(6, 9, 15, 0) 40%, rgba(6, 9, 15, 0.72) 78%, #06090f 100%)",
            }}
          />
        </div>

        {/* Lower Dark CTA Block Matching Flow 2 */}
        <ScrollReveal
          direction="up"
          margin="0px"
          className="relative z-10 max-w-[520px] mx-auto px-5 -mt-6 pb-10 flex flex-col items-start text-left w-full"
        >
          <h2 className="font-montserrat font-bold text-white text-[26px] xs:text-[28px] leading-[1.14] tracking-tight mb-2.5">
            Make Home Cleaning Easier.
          </h2>
          <p className="font-open-sans text-white/85 text-[13.5px] leading-[1.5] mb-5 max-w-[330px]">
            From balconies to driveways, enjoy cordless cleaning with AquaForce® 1400.
          </p>
          <button
            type="button"
            onClick={openModal}
            className="w-full bg-white hover:bg-slate-100 active:scale-[0.98] text-[#0052ff] font-montserrat font-bold text-[13px] tracking-wide uppercase py-3.5 px-5 rounded-[6px] shadow-lg transition-all cursor-pointer text-center"
          >
            BUY AQUAFORCE® 1400
          </button>
          <p className="font-open-sans text-white/80 text-[10px] font-semibold tracking-[0.06em] uppercase mt-3">
            {"NO COST EMI   /   COD AVAILABLE"}
          </p>
        </ScrollReveal>
      </section>

      {/* Desktop Layout — Figma Desktop (>= md) */}
      <div className="hidden md:block w-full">
        <div className="hc-final-cta-wrap">
      <section className="hc-final-cta-section" data-node-id="2106:494">
        <img
          alt="Home care lifestyle with AquaForce 1400"
          className="hc-final-cta-bg"
          src="/homecare-assets/04c0df4385f35b26.png"
          data-node-id="2106:621"
        />
        <div className="hc-final-cta-scrim" data-node-id="2119:79" />

        <ScrollReveal direction="zoom" duration={0.65} className="hc-final-cta-card" data-node-id="2106:495">
          <div className="hc-final-cta-headline-block" data-node-id="2106:497">
            <h2 className="hc-final-cta-title" data-node-id="2106:498">
              Make Home Cleaning Easier.
            </h2>
            <p className="hc-final-cta-desc" data-node-id="2106:499">
              From balconies to driveways, enjoy cordless cleaning with AquaForce® 1400.
            </p>
            <button
              type="button"
              className="hc-final-cta-btn"
              onClick={openModal}
              data-node-id="2106:500"
            >
              <span data-node-id="2106:501">BUY AQUAFORCE® 1400</span>
              <div className="hc-final-cta-arrow" data-node-id="2106:502">
                <img alt="" src="/homecare-assets/a92b4d40ec672010.svg" />
              </div>
            </button>
            <p className="hc-final-cta-emi" data-node-id="2106:648">
              {"NO COST EMI   /   COD AVAILABLE"}
            </p>
          </div>
        </ScrollReveal>
      </section>
    </div>
      </div>
    </>
  );
}
