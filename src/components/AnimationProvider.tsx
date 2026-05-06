import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const AnimationProvider = () => {
  useEffect(() => {
    // Hero animations
    gsap.set([".hero-line", ".hero-animate", ".dashboard-mockup"], { clearProps: "all" });
    const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });
    heroTl
      .fromTo(".hero-line", { y: 60, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.12, duration: 0.9 })
      .fromTo(".hero-animate", { y: 30, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.1, duration: 0.7 }, "-=0.4")
      .fromTo(".dashboard-mockup", { y: 80, opacity: 0, rotateX: 8 }, { y: 0, opacity: 1, rotateX: 0, duration: 1, ease: "power2.out" }, "-=0.3");

    // Section animations
    gsap.utils.toArray<HTMLElement>(".section-animate").forEach((el) => {
      gsap.from(el, {
        scrollTrigger: { trigger: el, start: "top 85%", toggleActions: "play none none none" },
        y: 40, opacity: 0, duration: 0.7, ease: "power2.out",
      });
    });

    // Stagger cards
    gsap.utils.toArray<HTMLElement>(".stagger-card").forEach((el, i) => {
      gsap.from(el, {
        scrollTrigger: { trigger: el, start: "top 88%" },
        y: 50, opacity: 0, scale: 0.95, duration: 0.6,
        delay: (i % 4) * 0.12,
        ease: "power2.out",
      });
    });

    // Chip tags spring bounce
    gsap.utils.toArray<HTMLElement>(".chip-tag").forEach((el, i) => {
      gsap.from(el, {
        scrollTrigger: { trigger: el, start: "top 90%" },
        scale: 0, opacity: 0, duration: 0.5,
        delay: i * 0.06,
        ease: "back.out(1.7)",
      });
    });

    // Console mockup parallax
    const consoleMockup = document.querySelector(".console-mockup");
    if (consoleMockup) {
      gsap.from(consoleMockup, {
        scrollTrigger: { trigger: consoleMockup, start: "top 85%", scrub: 1 },
        x: 100, opacity: 0,
      });
    }

    // Map mockup
    const mapMockup = document.querySelector(".map-mockup");
    if (mapMockup) {
      gsap.from(mapMockup, {
        scrollTrigger: { trigger: mapMockup, start: "top 85%", scrub: 1 },
        x: -80, opacity: 0, rotateY: 5,
      });
    }

    // Map zones sequential fade
    gsap.utils.toArray<HTMLElement>(".map-zone").forEach((el, i) => {
      gsap.from(el, {
        scrollTrigger: { trigger: el, start: "top 90%" },
        opacity: 0, scale: 0, duration: 0.4,
        delay: i * 0.1,
        ease: "back.out(1.7)",
      });
    });

    // Custom cursor
    const cursor = document.createElement("div");
    cursor.className = "custom-cursor";
    cursor.style.cssText = `
      width: 12px; height: 12px; border-radius: 50%;
      background: hsl(197, 76%, 52%);
      position: fixed; top: 0; left: 0;
      pointer-events: none; z-index: 9999;
      mix-blend-mode: screen; opacity: 0.7;
      transition: transform 0.15s ease-out;
    `;
    document.body.appendChild(cursor);

    const moveCursor = (e: MouseEvent) => {
      gsap.to(cursor, { x: e.clientX - 6, y: e.clientY - 6, duration: 0.2, ease: "power2.out" });
    };
    window.addEventListener("mousemove", moveCursor);

    return () => {
      window.removeEventListener("mousemove", moveCursor);
      cursor.remove();
      ScrollTrigger.getAll().forEach((t) => t.kill());
    };
  }, []);

  return null;
};

export default AnimationProvider;