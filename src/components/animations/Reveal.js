
"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Reveal({
  children,
  direction = "up",
  delay = 0,
  duration = 1,
  distance = 55,
  scale = 1,
  rotate = 0,
  ease = "power3.out",
  start = "top 88%",
  once = true,
  scrub = false,
  className = "",
}) {
  const container = useRef(null);

  useGSAP(
    () => {
      const element = container.current;

      if (!element) return;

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
            element,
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
              ease,
              scrollTrigger: {
                trigger: element,
                start,
                once,
                scrub: scrub || false,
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
        direction,
        delay,
        duration,
        distance,
        scale,
        rotate,
        ease,
        start,
        once,
        scrub,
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
