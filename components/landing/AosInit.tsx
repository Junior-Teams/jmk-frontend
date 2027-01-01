"use client";

import { useLayoutEffect } from "react";

/**
 * Scroll reveal for `[data-aos]` elements (same attributes as AOS:
 * data-aos, data-aos-delay, data-aos-duration).
 *
 * Why not the AOS library: its CSS hides every `[data-aos]` as soon as the
 * stylesheet loads, so the page stays blank until the JS hydrates, and its
 * cached positions go stale when images or dynamic content change height.
 *
 * Here content is only hidden once `html.aos-ready` is set by this
 * component, so without JS (or before hydration) everything stays visible.
 * IntersectionObserver keeps working through layout shifts.
 */

const READY_CLASS = "aos-ready";
const ANIMATE_CLASS = "aos-animate";
const INSTANT_CLASS = "aos-instant";
const OBSERVED_ATTR = "data-aos-observed";
const SELECTOR = `[data-aos]:not([${OBSERVED_ATTR}])`;

function applyTiming(el: HTMLElement) {
  const { aosDelay, aosDuration } = el.dataset;
  if (aosDelay) el.style.setProperty("--aos-delay", `${Number(aosDelay)}ms`);
  if (aosDuration) {
    el.style.setProperty("--aos-duration", `${Number(aosDuration)}ms`);
  }
}

function isInViewport(el: HTMLElement) {
  const rect = el.getBoundingClientRect();
  return rect.top < window.innerHeight && rect.bottom > 0;
}

export default function AosInit() {
  // Layout effect: runs before the browser paints the hydrated page, so
  // elements already on screen never flash hidden.
  useLayoutEffect(() => {
    const root = document.documentElement;
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.add(ANIMATE_CLASS);
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0 }
    );

    const register = (initial: boolean) => {
      document.querySelectorAll<HTMLElement>(SELECTOR).forEach((el) => {
        el.setAttribute(OBSERVED_ATTR, "");
        applyTiming(el);

        // Already painted by SSR before hydration: keep it visible as is.
        if (initial && isInViewport(el)) {
          el.classList.add(ANIMATE_CLASS, INSTANT_CLASS);
          return;
        }
        observer.observe(el);
      });
    };

    register(true);
    root.classList.add(READY_CLASS);

    // Pick up sections rendered later (client navigation, conditional UI).
    let frame = 0;
    const mutationObserver = new MutationObserver(() => {
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        register(false);
      });
    });
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      cancelAnimationFrame(frame);
      mutationObserver.disconnect();
      observer.disconnect();
      root.classList.remove(READY_CLASS);
      document
        .querySelectorAll<HTMLElement>(`[${OBSERVED_ATTR}]`)
        .forEach((el) => {
          el.removeAttribute(OBSERVED_ATTR);
          el.classList.remove(ANIMATE_CLASS, INSTANT_CLASS);
        });
    };
  }, []);

  return null;
}
