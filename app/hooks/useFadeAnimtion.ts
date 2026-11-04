"use client";

import React, { useEffect } from "react";

// Classes that mark something to reveal on scroll. They all get the same short fade-up now.
const SELECTOR = ".fade-in, .fade-up, .scale-in, .split-fade-in, .zoom-out";
const STAGGER_MS = 70;
const MAX_STAGGER_STEPS = 4;

/**
 * Fades sections up as they scroll into view.
 *
 * - Anything already on screen when the page loads is left alone, so nothing
 *   disappears and comes back (the old version hid the hero after it had painted).
 * - Only the outermost marked element animates; nested ones move with their parent,
 *   so a card and its badge no longer fade at different times.
 * - Items that come into view together reveal top to bottom with a short stagger.
 * - Uses IntersectionObserver, which reads positions live, so images and videos
 *   loading late can't knock the reveals out of order.
 */
export function useFadeAnimation(ref: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    const root = ref.current;
    if (!root || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const marked = Array.from(root.querySelectorAll<HTMLElement>(SELECTOR));
    if (root.matches(SELECTOR)) marked.unshift(root);
    const outermost = marked.filter(
      (el) => !marked.some((other) => other !== el && other.contains(el))
    );

    const fold = window.innerHeight * 0.9;
    const pending = outermost.filter((el) => el.getBoundingClientRect().top > fold);
    if (pending.length === 0) return;

    const timers: number[] = [];
    const finish = (el: HTMLElement) => {
      el.classList.remove("fx-pending", "fx-in");
      el.style.transitionDelay = "";
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const entering = entries
          .filter((entry) => entry.isIntersecting)
          .map((entry) => entry.target as HTMLElement)
          .sort((a, b) =>
            a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1
          );

        entering.forEach((el, i) => {
          observer.unobserve(el);
          const delay = Math.min(i, MAX_STAGGER_STEPS) * STAGGER_MS;
          el.style.transitionDelay = `${delay}ms`;
          el.classList.add("fx-in");
          // Hand the element back to its own hover transitions once the reveal is done.
          timers.push(window.setTimeout(() => finish(el), delay + 600));
        });
      },
      { rootMargin: "0px 0px -8% 0px" }
    );

    pending.forEach((el) => {
      el.classList.add("fx-pending");
      observer.observe(el);
    });

    return () => {
      observer.disconnect();
      timers.forEach((t) => window.clearTimeout(t));
      pending.forEach(finish);
    };
  }, [ref]);
}
