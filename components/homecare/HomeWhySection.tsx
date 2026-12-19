"use client";

import ScrollReveal from "@/components/ScrollReveal";

export function HomeWhySection() {
  return (
    <>
      {/* Mobile Layout — Figma Flow 2 (< md) */}
      <section className="md:hidden bg-white py-10 px-5 w-full overflow-hidden">
        <div className="max-w-[520px] mx-auto">
          <ScrollReveal direction="up" margin="0px" className="flex flex-col items-start text-left">
            <span className="font-open-sans text-[10.5px] font-bold tracking-[0.06em] uppercase text-[#005da6] mb-2">
              WHY AQUAFORCE® 1400?
            </span>
            <h2 className="font-montserrat text-[24px] xs:text-[26px] font-bold leading-[1.16] tracking-tight text-[#0f1729] mb-4">
              Cordless Cleaning.
              <br />
              Complete Convenience.
            </h2>
          </ScrollReveal>

          <ScrollReveal
            direction="zoom"
            delay={0.05}
            margin="0px"
            className="w-full aspect-[16/10] rounded-[12px] overflow-hidden mb-4"
          >
            <img
              alt="Patio cleaning with AquaForce 1400"
              src="/homecare-assets/9633e6430df80e68.png"
              className="w-full h-full object-cover object-center"
            />
          </ScrollReveal>

          <ScrollReveal
            direction="up"
            delay={0.1}
            margin="0px"
            className="flex flex-col gap-3 font-open-sans text-[13.5px] leading-[1.6] text-[#5b6676] text-left"
          >
            <p>
              Cleaning outdoor spaces can mean dragging cables and moving bulky equipment between
              balconies, patios and driveways.
            </p>
            <p>
              With AquaForce® 1400, the rechargeable battery and flexible water intake let you clean
              suitable outdoor surfaces without relying on a nearby power socket.
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Desktop Layout — Figma Desktop (>= md) */}
      <div className="hidden md:block w-full">
        <section className="hc-why-section" data-node-id="2106:150">
      <div className="hc-why-inner" data-node-id="2106:151">
        <ScrollReveal direction="zoom" delay={0.05} className="hc-why-collage" data-node-id="2106:160">
          <div className="hc-why-primary-img-wrap" data-node-id="2106:161">
            <img alt="Patio cleaning with AquaForce 1400" src="/homecare-assets/9633e6430df80e68.png" />
          </div>
          <div className="hc-why-inset-img-wrap" data-node-id="2106:162">
            <img alt="Indoor rug vacuuming with PROMEC Home Care" src="/homecare-assets/dc5d0e3fed2bdd80.png" />
          </div>
        </ScrollReveal>

        <ScrollReveal direction="left" delay={0.1} className="hc-why-copy" data-node-id="2106:152">
          <div className="hc-why-header" data-node-id="2106:153">
            <div className="hc-kicker-pill" data-node-id="2106:154">
              <span className="hc-kicker-pill-text" data-node-id="2106:155">
                WHY AQUAFORCE® 1400?
              </span>
            </div>

            <div className="hc-why-title" data-node-id="2106:156">
              <p>Cordless Cleaning.</p>
              <p>Complete Convenience.</p>
            </div>
          </div>

          <div className="hc-why-body" data-node-id="2106:157">
            <p data-node-id="2106:158">
              Cleaning outdoor spaces can mean dragging cables and moving bulky equipment between
              balconies, patios and driveways.
            </p>
            <p data-node-id="2106:159">
              With AquaForce® 1400, the rechargeable battery and flexible water intake let you clean
              suitable outdoor surfaces without relying on a nearby power socket.
            </p>
          </div>
        </ScrollReveal>
      </div>
    </section>
      </div>
    </>
  );
}
