"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { useOrderModal } from "@/context/OrderModalContext";
import { useBulkEnquiry } from "@/context/BulkEnquiryContext";
import { ScrollRevealStagger, ScrollRevealItem } from "@/components/ScrollReveal";
import EmiCodBadges from "@/components/EmiCodBadges";
import EmiCalculatorModal from "@/components/EmiCalculatorModal";
import { STATS_ITEMS } from "./homecareData";

const TOTAL_SLIDES = 4;

interface ExtraHeroSlide {
  slideIndex: 2 | 3;
  imageSrc: string;
  imageAlt: string;
  mobileObjPos: string;
  kickerTop: string;
  kickerSub?: string;
  headingLines: [string, string, string];
  desktopDescription: string;
  mobileDescription: string;
}

const EXTRA_HERO_SLIDES: ExtraHeroSlide[] = [
  {
    slideIndex: 2,
    imageSrc: "/images/Hero%20section%20Images/AQUAFORCE%20Pressure%20Washer%20Patio%20Cleaning.png",
    imageAlt: "AquaForce 1400 PSI TECH Patio and Outdoor Cleaning",
    mobileObjPos: "object-[72%_center]",
    kickerTop: "AQUAFORCE 1400 PSI TECH",
    kickerSub: "POWERFUL. PORTABLE. VERSATILE.",
    headingLines: ["COMPLETE", "OUTDOOR CLEANING", "FOR YOUR HOME."],
    desktopDescription:
      "Remove dirt, dust and tough stains from driveways, patios, walls and more with AquaForce 1400 PSI TECH.",
    mobileDescription: "Cordless high-pressure cleaning for driveways, patios and walls.",
  },
  {
    slideIndex: 3,
    imageSrc: "/images/Hero%20section%20Images/Photorealistic%20Living%20Room%20Vacuum%20Cleaning.png",
    imageAlt: "PROMEC Home Care Living Room Vacuum Cleaning",
    mobileObjPos: "object-[68%_center]",
    kickerTop: "HOME CARE SOLUTION",
    headingLines: ["POWERFUL", "VACUUM CLEANING", "FOR A HEALTHIER HOME."],
    desktopDescription:
      "Effortlessly clean floors, carpets and everyday messes with a high-performance vacuum built for Indian homes.",
    mobileDescription: "High-performance vacuum cleaning for floors, carpets and everyday messes.",
  },
];

export function HomeHeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [mountedSlides, setMountedSlides] = useState<number[]>([0]);
  const { openModal } = useOrderModal();
  const { openBulkModal } = useBulkEnquiry();
  const [emiOpen, setEmiOpen] = useState(false);

  const ensureSlideMounted = (slideIdx: number) => {
    setMountedSlides((prev) => (prev.includes(slideIdx) ? prev : [...prev, slideIdx]));
  };

  useEffect(() => {
    const nextSlide = (currentSlide + 1) % TOTAL_SLIDES;
    const delay = currentSlide === 0 && mountedSlides.length === 1 ? 1500 : 150;
    const timer = setTimeout(() => {
      ensureSlideMounted(currentSlide);
      ensureSlideMounted(nextSlide);
    }, delay);
    return () => clearTimeout(timer);
  }, [currentSlide, mountedSlides.length]);

  const [touchStartX, setTouchStartX] = useState<number | null>(null);
  const [touchEndX, setTouchEndX] = useState<number | null>(null);
  const minSwipeDistance = 40;

  const handleTouchStart = (e: React.TouchEvent) => {
    setTouchEndX(null);
    setTouchStartX(e.targetTouches[0].clientX);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    setTouchEndX(e.targetTouches[0].clientX);
  };

  const handleTouchEnd = () => {
    if (!touchStartX || !touchEndX) return;
    const distance = touchStartX - touchEndX;
    if (distance > minSwipeDistance) {
      setCurrentSlide((prev) => (prev + 1) % TOTAL_SLIDES);
    } else if (distance < -minSwipeDistance) {
      setCurrentSlide((prev) => (prev - 1 + TOTAL_SLIDES) % TOTAL_SLIDES);
    }
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % TOTAL_SLIDES);
    }, 4500);
    return () => clearInterval(timer);
  }, [currentSlide]);

  return (
    <>
      <section
        id="home"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        className="relative h-[calc(100svh-42px)] sm:h-[calc(100svh-48px)] md:h-[calc(100dvh-52px)] lg:h-[calc(100vh-56px)] min-h-[500px] xs:min-h-[540px] sm:min-h-[580px] md:min-h-[620px] lg:min-h-[660px] max-h-[820px] 2xl:max-h-[880px] w-full flex items-center overflow-hidden bg-slate-950 select-none group touch-pan-y"
        data-node-id="2106:3"
      >
        {/* ========================================================= */}
        {/* SLIDE 1: Home Care Cordless Outdoor Cleaning Scene */}
        {/* ========================================================= */}
        <div
          className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
            currentSlide === 0
              ? "opacity-100 z-10 pointer-events-auto"
              : "opacity-0 z-0 pointer-events-none"
          }`}
        >
          {/* Background Image */}
          <div className="absolute inset-0 z-0" data-node-id="2106:4">
            <img
              alt="AquaForce 1400 cordless home cleaning"
              className="w-full h-full object-cover object-center"
              src="/homecare-assets/9b849c079b57fefb.png"
            />
            <div
              className="absolute inset-0 pointer-events-none"
              data-node-id="2106:5"
              style={{
                backgroundImage:
                  "linear-gradient(167deg, rgba(0, 0, 0, 0.8) 15%, rgba(0, 0, 0, 0.5) 38%, rgba(0, 0, 0, 0.2) 64%)",
              }}
            />
          </div>

          {/* Mobile Hero Content Overlay */}
          <div className="sm:hidden relative z-10 w-full h-full flex flex-col justify-end pointer-events-none">
            <div className="w-full bg-gradient-to-t from-slate-950/95 via-slate-950/45 to-transparent pt-6 pb-6 xs:pb-7 px-4 xs:px-5 pointer-events-auto">
            <div className="max-w-[85%]">
              <p className="text-white font-open-sans text-[10px] font-bold tracking-[0.2em] uppercase mb-1 drop-shadow-[0_2px_4px_rgba(0,0,0,1)]">
                CORDLESS. POWERFUL. PORTABLE.
              </p>

              <h1 className="font-montserrat text-[1.65rem] xs:text-[1.95rem] leading-[0.96] tracking-tight uppercase drop-shadow-[0_3px_12px_rgba(0,0,0,1)]">
                <span className="block font-montserrat font-black text-white">CLEAN YOUR</span>
                <span className="block font-montserrat font-bold text-white/95">HOME. YOUR WAY.</span>
              </h1>

              <p className="font-open-sans text-white font-medium text-[11.5px] xs:text-[12px] leading-snug mt-1.5 drop-shadow-[0_2px_6px_rgba(0,0,0,1)]">
                Powerful cordless cleaning for patios, balconies, driveways and garden furniture.
              </p>

              <div className="mt-2 flex items-center gap-2">
                <div className="flex items-baseline gap-1.5 font-open-sans">
                  <span className="text-white text-xl xs:text-2xl font-black tracking-tight drop-shadow-[0_2px_6px_rgba(0,0,0,1)]">
                    ₹43,993
                  </span>
                  <span className="text-white/75 line-through text-xs font-semibold drop-shadow-[0_2px_4px_rgba(0,0,0,1)]">
                    ₹59,450
                  </span>
                </div>
                <span className="inline-block bg-[#18c49e] font-open-sans text-slate-950 text-[9.5px] font-black px-2 py-0.5 rounded-xs uppercase tracking-wider shadow-md">
                  26% OFF
                </span>
              </div>
            </div>

            <div className="mt-2.5">
              <button
                type="button"
                onClick={() => setEmiOpen(true)}
                className="cursor-pointer text-left"
              >
                <EmiCodBadges />
              </button>
            </div>

            <div className="grid grid-cols-2 gap-2 mt-3 mb-4 w-full">
              <button
                type="button"
                onClick={openModal}
                className="w-full inline-flex items-center justify-center gap-1.5 bg-[#0066cc] active:bg-[#0052b3] text-white font-montserrat text-[11.5px] font-black tracking-wider uppercase py-2.5 rounded-[6px] shadow-lg shadow-blue-600/40 transition-all active:scale-[0.98] cursor-pointer"
              >
                <span>BUY NOW</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
              </button>
              <button
                type="button"
                onClick={() => openBulkModal({ category: "Home Care" })}
                className="w-full inline-flex items-center justify-center border border-white/70 bg-black/40 backdrop-blur-xs active:border-white text-white active:bg-white/15 font-open-sans text-[10px] xs:text-[11px] font-bold tracking-tight xs:tracking-normal uppercase py-2.5 px-1 rounded-[6px] transition-all active:scale-[0.98] drop-shadow text-center cursor-pointer whitespace-nowrap"
              >
                INQUIRE NOW
              </button>
            </div>
          </div>
        </div>

        {/* Desktop Hero Content (Matches amec-aquaforce-nextjs Hero sizing) */}
        <div
          className="hidden sm:flex relative z-10 w-full px-6 sm:px-12 lg:px-16 xl:px-20 pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28 h-full flex-col justify-center"
          data-node-id="2106:6"
        >
          <div className="w-full" data-node-id="2106:7">
            <p
              className="text-white/95 font-open-sans text-xs sm:text-sm font-bold tracking-[0.2em] uppercase mb-2.5 sm:mb-3 drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]"
              data-node-id="2106:9"
            >
              CORDLESS. POWERFUL. PORTABLE.
            </p>

            <h1
              className="font-montserrat text-5xl sm:text-6xl md:text-7xl lg:text-[84px] xl:text-[96px] leading-[0.95] tracking-tight uppercase drop-shadow-[0_4px_24px_rgba(0,0,0,0.95)]"
              data-node-id="2106:10"
            >
              <span className="block font-montserrat font-black text-white sm:whitespace-nowrap" data-node-id="2106:11">
                CLEAN YOUR
              </span>
              <span className="block font-montserrat font-bold text-white/90 sm:whitespace-nowrap" data-node-id="2106:12">
                HOME. YOUR WAY.
              </span>
            </h1>

            <p
              className="font-open-sans text-white mt-4 sm:mt-5 max-w-[480px] text-[14px] sm:text-[15.5px] leading-relaxed font-normal drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]"
              data-node-id="2106:13"
            >
              Powerful cordless cleaning for your home and outdoor spaces. Clean patios, balconies,
              driveways and garden furniture without the hassle of power cables.
            </p>

            {/* Pricing & Discount Badge */}
            <div
              id="hero-price-row"
              className="flex items-center gap-3 sm:gap-4 mt-5 sm:mt-7 font-open-sans"
              data-node-id="2106:15"
            >
              <span
                className="text-white/70 line-through text-sm sm:text-base font-semibold drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]"
                data-node-id="2106:16"
              >
                ₹59,450
              </span>
              <span
                className="text-white text-2xl sm:text-3xl font-black tracking-tight drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]"
                data-node-id="2106:17"
              >
                ₹43,993
              </span>
              <span
                className="bg-[#18c49e] text-slate-950 text-xs font-black px-3.5 py-1 rounded-full uppercase tracking-wider shadow"
                data-node-id="2106:18"
              >
                26% OFF
              </span>
            </div>

            {/* COD & EMI Badges */}
            <div className="mt-4 sm:mt-5 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => setEmiOpen(true)}
                className="cursor-pointer transition-transform hover:scale-[1.02]"
                title="View No-Cost EMI Plans"
              >
                <EmiCodBadges />
              </button>
            </div>

            {/* CTA Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 mt-6 sm:mt-8" data-node-id="2106:20">
              <button
                type="button"
                onClick={openModal}
                className="inline-flex items-center gap-2 bg-[#0066cc] hover:bg-[#0052b3] text-white font-montserrat text-xs sm:text-sm font-black tracking-wider uppercase px-6 sm:px-7 py-3.5 rounded-[4px] shadow-xl shadow-blue-600/30 transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                data-node-id="2106:21"
              >
                <span data-node-id="2106:22">BUY NOW</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
              <button
                type="button"
                onClick={() => openBulkModal({ category: "Home Care" })}
                className="inline-flex items-center border border-white/60 hover:border-white text-white hover:bg-white/15 bg-black/20 backdrop-blur-xs font-open-sans text-xs sm:text-sm font-black tracking-wider uppercase px-6 sm:px-7 py-3.5 rounded-[4px] transition-all active:scale-[0.98] drop-shadow cursor-pointer"
                data-node-id="2106:23"
              >
                <span data-node-id="2106:24">INQUIRE NOW</span>
              </button>
            </div>
          </div>
        </div>
        </div>

        {/* ========================================================= */}
        {/* SLIDE 2: Promotional Launch Offer Banner from amec-aquaforce-nextjs */}
        {/* ========================================================= */}
        <div
          className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
            currentSlide === 1
              ? "opacity-100 z-10 pointer-events-auto"
              : "opacity-0 z-0 pointer-events-none"
          }`}
        >
          {/* Mobile Background Image */}
          <div className="sm:hidden absolute inset-0 z-0">
            {(mountedSlides.includes(1) || currentSlide === 1) && (
              <Image
                src="/aquaforceforautocare/images/Hero%20section%20Images/2.1.webp?v=20261216-2"
                alt="Aquaforce 1400 Promotional Launch Offer 26% OFF"
                fill
                quality={82}
                sizes="100vw"
                className="object-cover object-center"
              />
            )}
          </div>

          {/* Desktop Background Image */}
          <div className="hidden sm:block absolute inset-0 z-0">
            {(mountedSlides.includes(1) || currentSlide === 1) && (
              <Image
                src="/aquaforceforautocare/images/Hero%20section%20Images/2.webp"
                alt="Aquaforce 1400 Promotional Launch Offer 26% OFF"
                fill
                quality={82}
                sizes="100vw"
                className="object-cover object-center"
              />
            )}
            <div className="absolute inset-y-0 left-0 w-full sm:w-[72%] lg:w-[60%] bg-gradient-to-r from-slate-950/90 via-slate-950/65 via-65% to-transparent pointer-events-none" />
            <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-slate-950/70 via-slate-950/20 to-transparent pointer-events-none" />
          </div>

          {/* Mobile Slide 2 Content Overlay */}
          <div className="sm:hidden relative z-10 w-full h-full flex flex-col justify-end pointer-events-none">
            <div className="w-full bg-gradient-to-t from-slate-950 via-slate-950/85 via-50% to-transparent pt-12 pb-7 px-4 xs:px-5 pointer-events-auto">
              <div className="inline-block bg-[#e53e3e] text-white font-inter text-[9.5px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-[3px] shadow-sm mb-1.5 w-fit">
                PROMOTIONAL LAUNCH OFFER
              </div>

              <p className="text-white font-inter font-semibold text-base xs:text-lg drop-shadow">
                Get AQUAFORCE 1400 at
              </p>

              <h2 className="font-inter text-4xl xs:text-5xl font-black tracking-tight leading-none my-1 bg-gradient-to-b from-white via-[#f0f6ff] to-[#cfe2fe] bg-clip-text text-transparent drop-shadow-md">
                26% OFF
              </h2>

              <div className="text-white font-inter text-xs font-bold flex items-center gap-2 mt-1 drop-shadow">
                <span className="font-inter text-white/70 font-normal">
                  MRP: <span className="font-inter line-through">₹59,450</span>
                </span>
                <span className="font-inter text-white font-extrabold ml-1">
                  Offer Price: ₹43,993
                </span>
              </div>

              <div className="mt-2.5">
                <button
                  type="button"
                  onClick={() => setEmiOpen(true)}
                  className="cursor-pointer text-left"
                >
                  <EmiCodBadges />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-2 mt-3 mb-4 w-full">
                <button
                  type="button"
                  onClick={openModal}
                  className="w-full inline-flex items-center justify-center gap-1.5 bg-[#0066cc] active:bg-[#0052b3] text-white font-montserrat text-[11.5px] font-black tracking-wider uppercase py-3 rounded-[6px] shadow-xl shadow-blue-600/30 transition-all active:scale-[0.98] cursor-pointer"
                >
                  <span>BUY NOW</span>
                  <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                </button>
                <button
                  type="button"
                  onClick={() => openBulkModal({ category: "Home Care" })}
                  className="w-full inline-flex items-center justify-center border border-white/70 bg-black/25 backdrop-blur-xs active:border-white text-white active:bg-white/15 font-open-sans text-[10px] xs:text-[11px] font-bold tracking-tight xs:tracking-normal uppercase py-3 px-1 rounded-[6px] transition-all active:scale-[0.98] drop-shadow text-center cursor-pointer whitespace-nowrap"
                >
                  INQUIRE NOW
                </button>
              </div>

              <p className="text-white/70 font-inter text-[10.5px] mt-1.5 text-center drop-shadow">
                Limited-period promotional offer.
              </p>
            </div>
          </div>

          {/* Desktop Slide 2 Content */}
          <div className="hidden sm:flex relative z-10 w-full px-6 sm:px-12 lg:px-16 xl:px-20 pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28 h-full flex-col justify-center">
            <div className="max-w-[560px] lg:max-w-[640px] xl:max-w-[700px]">
              <div className="inline-block bg-[#e53e3e] text-white font-inter text-xs sm:text-[13px] font-black uppercase tracking-wider px-3.5 py-1.5 rounded-[4px] shadow-lg mb-3.5 w-fit drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                PROMOTIONAL LAUNCH OFFER
              </div>

              <p className="text-white font-inter font-bold text-xl sm:text-2xl lg:text-[32px] leading-[1.2] drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)]">
                Get AQUAFORCE 1400 at
              </p>

              <h2 className="font-inter text-6xl sm:text-8xl lg:text-[104px] xl:text-[120px] font-black tracking-tight leading-none my-2 text-white drop-shadow-[0_4px_20px_rgba(0,0,0,0.95)]">
                26% OFF
              </h2>

              <div className="text-white font-inter text-base sm:text-lg font-bold flex items-center gap-2 mt-3 drop-shadow-[0_2px_8px_rgba(0,0,0,0.95)]">
                <span className="font-inter text-white/80 font-normal">
                  MRP: <span className="font-inter line-through">₹59,450</span>
                </span>
                <span className="font-inter text-white font-extrabold ml-1 text-lg sm:text-xl">
                  Offer Price: ₹43,993
                </span>
              </div>

              <div className="mt-4 sm:mt-5 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setEmiOpen(true)}
                  className="cursor-pointer transition-transform hover:scale-[1.02]"
                  title="View No-Cost EMI Plans"
                >
                  <EmiCodBadges />
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-3 sm:gap-4 mt-6 sm:mt-7">
                <button
                  type="button"
                  onClick={openModal}
                  className="inline-flex items-center gap-2 bg-[#0066cc] hover:bg-[#0052b3] text-white font-montserrat text-xs sm:text-sm font-black tracking-wider uppercase px-7 py-3.5 rounded-[4px] shadow-xl shadow-blue-600/30 transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                >
                  <span>BUY NOW</span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </button>
                <button
                  type="button"
                  onClick={() => openBulkModal({ category: "Home Care" })}
                  className="inline-flex items-center border border-white/60 hover:border-white text-white hover:bg-white/15 bg-black/20 backdrop-blur-xs font-open-sans text-xs sm:text-sm font-black tracking-wider uppercase px-6 sm:px-7 py-3.5 rounded-[4px] transition-all active:scale-[0.98] drop-shadow cursor-pointer"
                >
                  INQUIRE NOW
                </button>
              </div>

              <p className="text-white/85 font-inter text-xs mt-3 drop-shadow-[0_1px_4px_rgba(0,0,0,0.9)]">
                Limited-period promotional offer.
              </p>
            </div>
          </div>
        </div>

        {/* ========================================================= */}
        {/* SLIDES 3 & 4: Patio Pressure Washing & Living Room Vacuum */}
        {/* ========================================================= */}
        {EXTRA_HERO_SLIDES.map((slide) => (
          <div
            key={slide.slideIndex}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              currentSlide === slide.slideIndex
                ? "opacity-100 z-10 pointer-events-auto"
                : "opacity-0 z-0 pointer-events-none"
            }`}
          >
            {/* Mobile Background Image */}
            <div className="sm:hidden absolute inset-0 z-0">
              {(mountedSlides.includes(slide.slideIndex) || currentSlide === slide.slideIndex) && (
                <Image
                  src={slide.imageSrc}
                  alt={slide.imageAlt}
                  fill
                  quality={82}
                  sizes="100vw"
                  className={`object-cover ${slide.mobileObjPos}`}
                />
              )}
            </div>

            {/* Desktop Background Image */}
            <div className="hidden sm:block absolute inset-0 z-0">
              {(mountedSlides.includes(slide.slideIndex) || currentSlide === slide.slideIndex) && (
                <Image
                  src={slide.imageSrc}
                  alt={slide.imageAlt}
                  fill
                  quality={82}
                  sizes="100vw"
                  className="object-cover object-center"
                />
              )}
              <div className="absolute inset-y-0 left-0 w-full sm:w-[75%] lg:w-[62%] bg-gradient-to-r from-slate-950/90 via-slate-950/65 via-60% to-transparent pointer-events-none" />
              <div className="absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-slate-950/70 via-slate-950/20 to-transparent pointer-events-none" />
            </div>

            {/* Mobile Content Overlay */}
            <div className="sm:hidden relative z-10 w-full h-full flex flex-col justify-end pointer-events-none">
              <div className="w-full bg-gradient-to-t from-slate-950 via-slate-950/85 via-55% to-transparent pt-10 pb-7 px-4 xs:px-5 pointer-events-auto">
                {slide.kickerSub ? (
                  <>
                    <p className="text-white/90 font-open-sans text-[10px] font-semibold tracking-[0.08em] uppercase mb-1 drop-shadow-[0_2px_4px_rgba(0,0,0,1)]">
                      {slide.kickerTop}
                    </p>
                    <p className="text-white font-open-sans text-[12px] font-bold tracking-[0.05em] uppercase mb-1.5 drop-shadow-[0_2px_4px_rgba(0,0,0,1)]">
                      {slide.kickerSub}
                    </p>
                  </>
                ) : (
                  <p className="text-white font-open-sans text-[12px] font-bold tracking-[0.05em] uppercase mb-1.5 drop-shadow-[0_2px_4px_rgba(0,0,0,1)]">
                    {slide.kickerTop}
                  </p>
                )}

                <h2 className="font-montserrat text-[1.35rem] xs:text-[1.55rem] leading-[1.03] tracking-tight uppercase drop-shadow-[0_3px_12px_rgba(0,0,0,1)]">
                  <span className="block font-montserrat font-black text-white">
                    {slide.headingLines[0]}
                  </span>
                  <span className="block font-montserrat font-black text-white">
                    {slide.headingLines[1]}
                  </span>
                  <span className="block font-montserrat font-semibold text-white/80">
                    {slide.headingLines[2]}
                  </span>
                </h2>

                <p className="font-open-sans text-white/95 font-medium text-[11.5px] xs:text-[12px] leading-snug mt-1.5 drop-shadow-[0_2px_6px_rgba(0,0,0,1)]">
                  {slide.mobileDescription}
                </p>

                <div className="mt-2 flex items-center gap-2">
                  <div className="flex items-baseline gap-1.5 font-open-sans">
                    <span className="text-white text-xl xs:text-2xl font-black tracking-tight drop-shadow-[0_2px_6px_rgba(0,0,0,1)]">
                      ₹43,993
                    </span>
                    <span className="text-white/75 line-through text-xs font-semibold drop-shadow-[0_2px_4px_rgba(0,0,0,1)]">
                      ₹59,450
                    </span>
                  </div>
                  <span className="inline-block bg-[#18c49e] font-open-sans text-slate-950 text-[9.5px] font-black px-2 py-0.5 rounded-xs uppercase tracking-wider shadow-md">
                    26% OFF
                  </span>
                </div>

                <div className="mt-2.5">
                  <button
                    type="button"
                    onClick={() => setEmiOpen(true)}
                    className="cursor-pointer text-left"
                  >
                    <EmiCodBadges />
                  </button>
                </div>

                <div className="grid grid-cols-2 gap-2 mt-3 mb-4 w-full">
                  <button
                    type="button"
                    onClick={openModal}
                    className="w-full inline-flex items-center justify-center gap-1.5 bg-[#0066cc] active:bg-[#0052b3] text-white font-montserrat text-[11.5px] font-black tracking-wider uppercase py-2.5 rounded-[6px] shadow-lg shadow-blue-600/40 transition-all active:scale-[0.98] cursor-pointer"
                  >
                    <span>BUY NOW</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                  </button>
                  <button
                    type="button"
                    onClick={() => openBulkModal({ category: "Home Care" })}
                    className="w-full inline-flex items-center justify-center border border-white/70 bg-black/40 backdrop-blur-xs active:border-white text-white active:bg-white/15 font-open-sans text-[10px] xs:text-[11px] font-bold tracking-tight xs:tracking-normal uppercase py-2.5 px-1 rounded-[6px] transition-all active:scale-[0.98] drop-shadow text-center cursor-pointer whitespace-nowrap"
                  >
                    INQUIRE NOW
                  </button>
                </div>
              </div>
            </div>

            {/* Desktop Content Overlay */}
            <div className="hidden sm:flex relative z-10 w-full px-6 sm:px-12 lg:px-16 xl:px-20 pt-28 pb-16 sm:pt-36 sm:pb-24 lg:pt-40 lg:pb-28 h-full flex-col justify-center">
              <div className="w-full max-w-[740px]">
                {slide.kickerSub ? (
                  <>
                    <p className="text-white/90 font-open-sans text-xs sm:text-[13.5px] font-semibold tracking-[0.06em] uppercase mb-2 drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]">
                      {slide.kickerTop}
                    </p>
                    <p className="text-white font-open-sans text-[15px] sm:text-[18px] lg:text-[20px] font-bold tracking-[0.04em] uppercase mb-3 drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
                      {slide.kickerSub}
                    </p>
                  </>
                ) : (
                  <p className="text-white font-open-sans text-[15px] sm:text-[18px] lg:text-[20px] font-bold tracking-[0.04em] uppercase mb-3 drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
                    {slide.kickerTop}
                  </p>
                )}

                <h2 className="font-montserrat text-3xl sm:text-4xl md:text-[42px] lg:text-[48px] xl:text-[52px] leading-[1.03] tracking-[-0.015em] uppercase drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)]">
                  <span className="block font-montserrat font-black text-white lg:whitespace-nowrap">
                    {slide.headingLines[0]}
                  </span>
                  <span className="block font-montserrat font-black text-white lg:whitespace-nowrap">
                    {slide.headingLines[1]}
                  </span>
                  <span className="block font-montserrat font-semibold text-white/75 lg:whitespace-nowrap">
                    {slide.headingLines[2]}
                  </span>
                </h2>

                <p className="font-open-sans text-white/90 mt-3.5 sm:mt-4 max-w-[550px] text-[14.5px] sm:text-[16.5px] lg:text-[17.5px] leading-[1.48] font-normal drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
                  {slide.desktopDescription}
                </p>

                <div className="flex items-center gap-3 sm:gap-4 mt-5 sm:mt-6 font-open-sans">
                  <span className="text-white/70 line-through text-sm sm:text-base font-semibold drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
                    ₹59,450
                  </span>
                  <span className="text-white text-2xl sm:text-3xl font-black tracking-tight drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
                    ₹43,993
                  </span>
                  <span className="bg-[#18c49e] text-slate-950 text-xs font-black px-3.5 py-1 rounded-full uppercase tracking-wider shadow">
                    26% OFF
                  </span>
                </div>

                <div className="mt-4 sm:mt-5 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => setEmiOpen(true)}
                    className="cursor-pointer transition-transform hover:scale-[1.02]"
                    title="View No-Cost EMI Plans"
                  >
                    <EmiCodBadges />
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-3 sm:gap-4 mt-6 sm:mt-7">
                  <button
                    type="button"
                    onClick={openModal}
                    className="inline-flex items-center gap-2 bg-[#0066cc] hover:bg-[#0052b3] text-white font-montserrat text-xs sm:text-sm font-black tracking-wider uppercase px-6 sm:px-7 py-3.5 rounded-[4px] shadow-xl shadow-blue-600/30 transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
                  >
                    <span>BUY NOW</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </button>
                  <button
                    type="button"
                    onClick={() => openBulkModal({ category: "Home Care" })}
                    className="inline-flex items-center border border-white/60 hover:border-white text-white hover:bg-white/15 bg-black/20 backdrop-blur-xs font-open-sans text-xs sm:text-sm font-black tracking-wider uppercase px-6 sm:px-7 py-3.5 rounded-[4px] transition-all active:scale-[0.98] drop-shadow cursor-pointer"
                  >
                    INQUIRE NOW
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* ========================================================= */}
        {/* Carousel Controls: Navigation Indicators (4 Slides) */}
        {/* ========================================================= */}
        <div className="absolute bottom-1 sm:bottom-3 left-1/2 -translate-x-1/2 z-30 flex items-center gap-1 sm:gap-2">
          {[0, 1, 2, 3].map((idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setCurrentSlide(idx)}
              className="p-1.5 cursor-pointer focus:outline-none"
              aria-label={`Go to Slide ${idx + 1}`}
            >
              <div
                className={`h-1.5 sm:h-2 rounded-full transition-all duration-300 ${
                  currentSlide === idx
                    ? "w-7 sm:w-8 bg-white"
                    : "w-1.5 sm:w-2 bg-white/40 hover:bg-white/70"
                }`}
              />
            </button>
          ))}
        </div>
      </section>

      <EmiCalculatorModal
        isOpen={emiOpen}
        onClose={() => setEmiOpen(false)}
        price={43993}
        mrp={59450}
        onSelectEmiOption={() => openModal()}
      />
    </>
  );
}

export function HomeStatsStrip() {
  return (
    <section className="bg-[#f8f9fb] border-y border-slate-200/70 py-4 sm:py-7 lg:py-8 w-full">
      <div className="max-w-[1440px] mx-auto px-3 sm:px-8 lg:px-[80px]">
        <ScrollRevealStagger
          className="grid grid-cols-2 lg:grid-cols-4 items-center"
          staggerDelay={0.1}
          data-node-id="2106:118"
        >
          {STATS_ITEMS.map((stat, index) => (
            <ScrollRevealItem
              key={stat.id}
              className={`flex flex-col items-center justify-center text-center px-2.5 sm:px-4 py-3 sm:py-2 ${
                index === 0
                  ? "border-r border-b lg:border-b-0 border-slate-200/80"
                  : index === 1
                    ? "border-b lg:border-b-0 lg:border-r border-slate-200/80"
                    : index === 2
                      ? "border-r border-slate-200/80"
                      : ""
              }`}
            >
              <div className="h-10 sm:h-12 flex items-center justify-center mb-1">
                <img
                  src={stat.icon}
                  alt={stat.label}
                  className="w-8 h-8 sm:w-9 sm:h-9 object-contain"
                />
              </div>
              <span className="font-open-sans text-[9px] sm:text-[10px] font-bold tracking-[0.14em] uppercase text-[#9CA3AF] leading-tight">
                {stat.label}
              </span>
              <span className="font-montserrat text-xl sm:text-3xl lg:text-[32px] font-black text-[#111827] my-0.5 tracking-tight leading-tight">
                {stat.value}
              </span>
              <span className="font-open-sans text-[9px] sm:text-[10px] font-bold tracking-[0.14em] uppercase text-[#9CA3AF] leading-tight">
                {stat.sublabel}
              </span>
            </ScrollRevealItem>
          ))}
        </ScrollRevealStagger>
      </div>
    </section>
  );
}
