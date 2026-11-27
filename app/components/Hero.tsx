"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export default function Hero() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: {
          ease: "power3.out",
          duration: 1.1,
        },
      });

      tl.from(".hero-photo", {
        opacity: 0,
        scale: 1.08,
        x: 80,
        duration: 1.4,
      })
        .from(
          ".hero-title-line",
          {
            y: 90,
            opacity: 0,
            stagger: 0.12,
            duration: 1,
          },
          "-=0.9"
        )
        .from(
          ".hero-desc",
          {
            y: 30,
            opacity: 0,
          },
          "-=0.55"
        )
        .from(
          ".hero-card",
          {
            y: 50,
            opacity: 0,
            scale: 0.94,
          },
          "-=0.45"
        );

      gsap.to(".hero-card", {
        y: -10,
        duration: 2.4,
        ease: "sine.inOut",
        // repeat: -1,
        // yoyo: true,
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-[100dvh] lg:h-screen bg-gradient-to-tl from-black via-[#052c1e] to-black overflow-hidden"
    >
      <div className="absolute inset-0 z-20 pointer-events-none">
        <img
          src="/about.jpeg"
          alt="Dental M doctor treating a patient"
          className="hero-photo absolute inset-y-0 right-0 h-full w-full object-cover object-[58%_center] opacity-90 xl:w-[68vw] xl:object-center"
        />
        {/* <div className="absolute inset-0 hidden bg-gradient-to-r from-black via-[#052c1e]/92 via-45% to-transparent xl:block" /> */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/55 via-black/30 to-black/35 xl:via-transparent xl:to-black/15" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/55 to-transparent xl:hidden" />
      </div>

      <div className="absolute inset-0 p-8 md:p-16 z-30 pointer-events-none">
        <div className="hero-copy absolute left-8 right-8 md:right-auto md:left-16 top-1/2 -translate-y-1/2 ">
          <h2 className="section-heading text-white text-4xl md:text-5xl lg:text-6xl 2xl:text-7xl uppercase overflow-hidden">
            <span className="hero-title-line block">Smile with</span>
            <span className="hero-title-line block text-emerald-500">
              confidence
            </span>
          </h2>

          <p className="hero-desc text-white/70 mt-6 max-w-sm text-sm md:text-base leading-relaxed font-medium">
            Your oral health comes first.
            Discover personalized care and digital dentistry at Dental M.
          </p>
        </div>

        {/* <div className="absolute left-8 right-8 bottom-8 md:left-16 md:right-16 md:bottom-16 flex justify-between items-end">
          <div className="hero-card bg-white/5 backdrop-blur-2xl p-6 rounded-[2rem] border border-white/10 text-white min-w-[280px] shadow-2xl">
            <div className="flex items-center gap-2 mb-3">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></span>
              <p className="text-[10px] uppercase opacity-60 tracking-[0.3em] font-bold">
                Meet the team
              </p>
            </div>

            <p className="text-2xl font-black tracking-tight">
              Dr. Nino Kapanadze
            </p>

            <p className="text-xs opacity-80 mt-1 w-[250px] font-medium text-emerald-400">
              Specializes in cosmetic restorations and root canal treatment.
            </p>
          </div>
        </div> */}
      </div>
    </section>
  );
}
