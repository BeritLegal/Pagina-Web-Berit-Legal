
"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Stagger({
  children,
  className = "",
  selector = ".stagger-item",
  direction = "up",
  distance = 40,
  duration = 0.85,
  delay = 0,
  stagger = 0.16,
  scale = 0.94,
  rotate = 0,
  ease = "power3.out",
  start = "top 88%",
  once = true,
}) {
  const container = useRef(null);

  useGSAP(
    () => {
      const wrapper = container.current;

      if (!wrapper) return;

      const elements = wrapper.querySelectorAll(selector);

      if (!elements.length) return;

      const media = gsap.matchMedia();

      media.add(
        "(prefers-reduced-motion: no-preference)",
        () => {
          const directions = {
            up: { x: 0, y: distance },
            down: { x: 0, y: -distance },
            left: { x: distance, y: 0 },
            right: { x: -distance, y: 0 },
            none: { x: 0, y: 0 },
          };

          const position = directions[direction] || directions.up;

          gsap.fromTo(
            elements,
            {
              autoAlpha: 0,
              x: position.x,
              y: position.y,
              scale,
              rotate,
            },
            {
              autoAlpha: 1,
              x: 0,
              y: 0,
              scale: 1,
              rotate: 0,
              duration,
              delay,
              stagger,
              ease,
              scrollTrigger: {
                trigger: wrapper,
                start,
                once,
                toggleActions: once
                  ? "play none none none"
                  : "play none none reverse",
              },
            }
          );
        }
      );

      return () => media.revert();
    },
    {
      scope: container,
      dependencies: [
        selector,
        direction,
        distance,
        duration,
        delay,
        stagger,
        scale,
        rotate,
        ease,
        start,
        once,
      ],
      revertOnUpdate: true,
    }
  );

  return (
    <div ref={container} className={className}>
      {children}
    </div>
  );
}
