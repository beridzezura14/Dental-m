"use client";

import { useEffect } from "react";

export default function SiteAnimations() {
  useEffect(() => {
    let cleanup = () => {};

    const runAnimations = async () => {
      const { default: gsap } = await import("gsap");
      const { ScrollTrigger } = await import("gsap/ScrollTrigger");

      gsap.registerPlugin(ScrollTrigger);

      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduceMotion) return;

      const ctx = gsap.context(() => {
        const smooth = "power3.out";

        gsap.set(".hero-copy h2, .hero-copy p, .hero-card", { autoAlpha: 0, y: 24 });
        gsap.set(".hero-photo", {
          autoAlpha: 0,
          scale: 1.04,
          x: 72,
          clipPath: "inset(0 0 0 100%)",
          transformOrigin: "right center",
        });
        gsap.set("header", { y: -16, autoAlpha: 0 });

        const heroTimeline = gsap.timeline({
          defaults: { ease: smooth },
          paused: true,
        });

        heroTimeline
          .to("header", { y: 0, autoAlpha: 1, duration: 0.55 })
          .to(".hero-photo", {
            autoAlpha: 0.9,
            scale: 1,
            x: 0,
            clipPath: "inset(0 0 0 0%)",
            duration: 1.25,
          }, "-=0.15")
          .to(".hero-copy h2", { y: 0, autoAlpha: 1, duration: 0.75 }, "-=0.72")
          .to(".hero-copy p", { y: 0, autoAlpha: 1, duration: 0.62 }, "-=0.44")
          .to(".hero-card", { y: 0, autoAlpha: 1, duration: 0.62 }, "-=0.28");

        const playHeroTimeline = () => {
          document.documentElement.classList.add("dentalm-loader-complete");
          if (heroTimeline.progress() === 0) {
            heroTimeline.play();
          }
        };

        if (document.querySelector("[data-site-loader]")) {
          window.addEventListener("dentalm:loader-complete", playHeroTimeline, { once: true });
        } else {
          playHeroTimeline();
        }

        gsap.utils.toArray<HTMLElement>("main section:not(:first-child)").forEach((section) => {
          const headingItems = Array.from(section.querySelectorAll("h2, h3")).slice(0, 3);
          const textItems = Array.from(section.querySelectorAll("p"))
            .filter((item) => !item.closest("button") && !item.closest("form"))
            .slice(0, 4);
          const imageItems = section.querySelectorAll("img");
          const aboutPhoto = section.id === "about" ? section.querySelector(".reveal-photo-bg") : null;
          const cardItems = section.querySelectorAll(".grid > .group, form, iframe");
          const countItems = Array.from(section.querySelectorAll<HTMLElement>("[data-count-to]"));

          if (headingItems.length) {
            gsap.fromTo(headingItems, {
              y: 28,
              autoAlpha: 0,
            }, {
              y: 0,
              autoAlpha: 1,
              duration: 0.65,
              stagger: 0.08,
              ease: smooth,
              scrollTrigger: {
                trigger: section,
                start: "top 82%",
                once: true,
              },
            });
          }

          if (textItems.length) {
            gsap.fromTo(textItems, {
              y: 18,
              autoAlpha: 0,
            }, {
              y: 0,
              autoAlpha: 1,
              duration: 0.58,
              stagger: 0.06,
              ease: smooth,
              scrollTrigger: {
                trigger: section,
                start: "top 78%",
                once: true,
              },
            });
          }

          if (imageItems.length) {
            gsap.fromTo(imageItems, {
              scale: 1.04,
              autoAlpha: 0,
            }, {
              scale: 1,
              autoAlpha: 1,
              duration: 0.8,
              stagger: 0.06,
              ease: smooth,
              scrollTrigger: {
                trigger: section,
                start: "top 76%",
                once: true,
              },
            });
          }

          if (aboutPhoto) {
            gsap.fromTo(aboutPhoto, {
              autoAlpha: 0,
              y: 42,
              scale: 1.04,
              clipPath: "inset(100% 0 0 0)",
              transformOrigin: "center bottom",
            }, {
              autoAlpha: 1,
              y: 0,
              scale: 1,
              clipPath: "inset(0% 0 0 0)",
              duration: 1,
              ease: smooth,
              scrollTrigger: {
                trigger: section,
                start: "top 72%",
                once: true,
              },
            });
          }

          if (cardItems.length) {
            gsap.fromTo(cardItems, {
              y: 24,
              autoAlpha: 0,
            }, {
              y: 0,
              autoAlpha: 1,
              duration: 0.62,
              stagger: 0.06,
              ease: smooth,
              scrollTrigger: {
                trigger: section,
                start: "top 74%",
                once: true,
              },
            });
          }

          if (countItems.length) {
            countItems.forEach((item, index) => {
              const target = Number(item.dataset.countTo ?? 0);
              const suffix = item.dataset.countSuffix ?? "";
              const shouldFormat = item.dataset.countFormat === "comma";
              const counter = { value: 0 };

              gsap.to(counter, {
                value: target,
                duration: 1.25,
                delay: index * 0.08,
                ease: "power2.out",
                scrollTrigger: {
                  trigger: item,
                  start: "top 86%",
                  once: true,
                },
                onUpdate: () => {
                  const rounded = Math.round(counter.value);
                  item.textContent = `${shouldFormat ? rounded.toLocaleString("en-US") : rounded}${suffix}`;
                },
                onComplete: () => {
                  item.textContent = `${shouldFormat ? target.toLocaleString("en-US") : target}${suffix}`;
                },
              });
            });
          }
        });
      });

      cleanup = () => {
        ctx.revert();
        ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
      };
    };

    runAnimations();

    return () => cleanup();
  }, []);

  return null;
}
