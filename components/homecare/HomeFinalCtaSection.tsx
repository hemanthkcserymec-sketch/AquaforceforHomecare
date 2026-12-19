"use client";

import { useOrderModal } from "@/context/OrderModalContext";
import ScrollReveal from "@/components/ScrollReveal";

export function HomeFinalCtaSection() {
  const { openModal } = useOrderModal();

  return (
    <>
      {/* Mobile Layout — Figma Flow 2 (< md) */}
      <section className="md:hidden relative w-full bg-black overflow-hidden">
        {/* Top Indoor & Outdoor Split Action Photo Framing Both Subjects & Units */}
        <div className="relative w-full h-[330px] overflow-hidden">
          <img
            alt="PROMEC Home Care indoor and outdoor cleaning"
            src="/homecare-assets/64bfa1d332a691a8.png"
            className="w-full h-full object-cover object-right pointer-events-none"
          />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(0deg, rgb(0, 0, 0) 0%, rgba(0, 0, 0, 0.64) 13%, rgba(0, 0, 0, 0) 32%, rgba(0, 0, 0, 0) 100%)",
            }}
          />
        </div>

        {/* Lower Dark CTA Block Matching Figma 2108:1039 */}
        <ScrollReveal
          direction="up"
          margin="0px"
          className="relative z-10 max-w-[520px] mx-auto px-5 pt-2 pb-8 flex flex-col items-start text-left w-full"
        >
          <h2 className="font-montserrat font-bold text-white text-[28px] leading-[1.14] tracking-tight mb-2.5">
            A Cleaner Home,
            <br />
            Inside and Out.
          </h2>
          <p className="font-open-sans text-white/90 text-[15px] leading-[1.45] mb-4 max-w-[350px]">
            From floors and upholstery to driveways and balconies, make everyday cleaning easier with
            PROMEC Home Care.
          </p>
          <button
            type="button"
            onClick={openModal}
            className="w-full h-[44px] bg-white hover:bg-slate-100 active:scale-[0.98] text-[#094da1] font-montserrat font-bold text-[13px] tracking-wide uppercase px-5 rounded-[6px] shadow-lg transition-all cursor-pointer flex items-center justify-center"
          >
            BUY NOW
          </button>
          <p className="font-open-sans text-white/90 text-[11px] font-semibold tracking-[0.04em] uppercase mt-3">
            {"NO COST EMI   /   COD AVAILABLE"}
          </p>
        </ScrollReveal>
      </section>

      {/* Desktop Layout — Figma Desktop (>= md) */}
      <div className="hidden md:block w-full">
        <div className="hc-final-cta-wrap">
      <section className="hc-final-cta-section" data-node-id="2106:494">
        <img
          alt="PROMEC Home Care indoor and outdoor cleaning"
          className="hc-final-cta-bg"
          src="/homecare-assets/2e8fa1cf2048e165.png"
          data-node-id="2106:621"
        />
        <div className="hc-final-cta-scrim" data-node-id="2119:79" />

        <ScrollReveal direction="zoom" duration={0.65} className="hc-final-cta-card" data-node-id="2106:495">
          <div className="hc-final-cta-headline-block" data-node-id="2106:497">
            <h2 className="hc-final-cta-title" data-node-id="2106:498">
              A Cleaner Home,
              <br />
              Inside and Out.
            </h2>
            <p className="hc-final-cta-desc" data-node-id="2106:499">
              From floors and upholstery to driveways and balconies, make everyday cleaning easier
              with PROMEC Home Care.
            </p>
            <button
              type="button"
              className="hc-final-cta-btn"
              onClick={openModal}
              data-node-id="2106:500"
            >
              <span data-node-id="2106:501">BUY NOW</span>
              <div className="hc-final-cta-arrow" data-node-id="2106:502">
                <img alt="" src="/homecare-assets/0a4296ca7ed501d5.svg" />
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
