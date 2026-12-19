"use client";

import ScrollReveal from "@/components/ScrollReveal";
import { COMPARISON_ROWS } from "./homecareData";

export function HomeComparisonSection() {
  return (
    <section id="comparison" className="pt-5 sm:pt-8 lg:pt-12 pb-6 sm:pb-10 lg:pb-14 bg-white w-full">
      {/* Top Header */}
      <ScrollReveal direction="up" margin="0px" className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
        {/* Eyebrow Pill Badge */}
        <div className="inline-flex items-center px-4 py-1 rounded-full border border-sky-600/50 font-open-sans text-[10px] sm:text-[11px] font-bold tracking-[0.16em] uppercase text-slate-900 bg-transparent mb-4">
          COMPARE PRESSURE WASHERS
        </div>

        {/* Heading & Subtitle */}
        <h2 className="text-3xl sm:text-4xl lg:text-[44px] font-medium font-montserrat text-[#0F1729] tracking-tight leading-tight">
          Why Choose AquaForce® 1400 for Home Care?
        </h2>
        <p className="text-slate-600 font-open-sans max-w-2xl mx-auto mt-3 text-sm sm:text-base leading-relaxed">
          Make outdoor cleaning more convenient with a cordless pressure washer designed for
          flexibility.
        </p>
      </ScrollReveal>

      {/* Comparison Table Card */}
      <ScrollReveal
        direction="up"
        delay={0.1}
        className="max-w-5xl mx-auto px-4 sm:px-6 mt-6 sm:mt-10 pb-2 sm:pb-4"
      >
        <div className="overflow-x-auto p-1 -m-1 sm:p-4 sm:-m-4 no-scrollbar">
          <div className="min-w-[470px] sm:min-w-[640px] bg-white rounded-2xl sm:rounded-[24px] border border-slate-200/90 shadow-[0_10px_30px_-5px_rgba(15,23,42,0.07),0_2px_6px_rgba(15,23,42,0.04)] overflow-hidden">
            {/* Table Header Row */}
            <div className="grid grid-cols-[130px_160px_180px] sm:grid-cols-12 border-b border-slate-100 items-stretch">
              <div className="sm:col-span-4 text-[10px] sm:text-xs font-black uppercase tracking-[0.16em] text-slate-400 py-3.5 sm:py-5 px-3 sm:px-8 flex items-center bg-white">
                FEATURE
              </div>
              <div className="sm:col-span-4 bg-[#fff5f5] text-[#ef4444] font-bold text-[10px] sm:text-[13px] tracking-wider uppercase py-3.5 sm:py-5 px-3.5 sm:px-6 flex items-center">
                CONVENTIONAL ELECTRIC WASHER
              </div>
              <div className="sm:col-span-4 bg-[#f0fdf4] text-[#16a34a] font-bold text-[10px] sm:text-[13px] tracking-wider uppercase py-3.5 sm:py-5 px-3.5 sm:px-6 flex items-center">
                AQUAFORCE® 1400
              </div>
            </div>

            {/* Table Data Rows */}
            {COMPARISON_ROWS.map((row, i) => (
              <div
                key={row.feature}
                className={`grid grid-cols-[130px_160px_180px] sm:grid-cols-12 items-stretch text-xs sm:text-sm ${
                  i !== COMPARISON_ROWS.length - 1 ? "border-b border-slate-100/90" : ""
                }`}
              >
                <div className="sm:col-span-4 font-bold text-slate-900 py-3 sm:py-4.5 px-3 sm:px-8 flex items-center bg-white text-[11.5px] sm:text-sm leading-tight">
                  {row.feature}
                </div>

                <div className="sm:col-span-4 bg-[#fff5f5] py-3 sm:py-4.5 px-3.5 sm:px-6 flex items-center text-slate-600 text-[11px] sm:text-[13px] leading-relaxed">
                  {row.conventional}
                </div>

                <div className="sm:col-span-4 bg-[#f0fdf4] py-3 sm:py-4.5 px-3.5 sm:px-6 flex items-center gap-2 sm:gap-2.5 text-slate-800 font-medium text-[11px] sm:text-[13px] leading-relaxed">
                  <span className="shrink-0 w-3.5 h-3.5 sm:w-4 sm:h-4 rounded-full bg-[#86efac]/70 text-[#15803d] flex items-center justify-center text-[9px] sm:text-[10px] font-black">
                    ✓
                  </span>
                  <span>{row.aquaforce}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </ScrollReveal>
    </section>
  );
}
