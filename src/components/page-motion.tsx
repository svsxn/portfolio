"use client";

import { useEffect } from "react";

export function PageMotion() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const { target, isIntersecting } of entries) {
          if (target.hasAttribute("data-loop")) {
            target.toggleAttribute("data-paused", !isIntersecting);
          } else if (isIntersecting) {
            target.setAttribute("data-enter", "visible");
            observer.unobserve(target);
          }
        }
      },
      { rootMargin: "0px 0px -88px" },
    );

    // Keep the first paint and restored scroll positions visible during hydration.
    const pending = Array.from(
      document.querySelectorAll("[data-reveal]"),
    ).filter(
      (element) => element.getBoundingClientRect().top >= window.innerHeight,
    );
    for (const element of pending) {
      element.setAttribute("data-enter", "pending");
      observer.observe(element);
    }
    const loops = document.querySelectorAll("[data-loop]");
    for (const element of loops) observer.observe(element);

    return () => {
      observer.disconnect();
      for (const element of loops) element.removeAttribute("data-paused");
      for (const element of pending) element.removeAttribute("data-enter");
    };
  }, []);

  return null;
}
