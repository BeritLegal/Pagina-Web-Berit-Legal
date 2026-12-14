
"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

import styles from "./CursorHalo.module.css";

gsap.registerPlugin(useGSAP);

export default function CursorHalo() {
  const cursorRef = useRef(null);
  const ringRef = useRef(null);
  const dotRef = useRef(null);

  useGSAP(
    () => {
      const cursor = cursorRef.current;
      const ring = ringRef.current;
      const dot = dotRef.current;

      if (!cursor || !ring || !dot) return;

      const media = gsap.matchMedia();

      media.add(
        "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
        () => {
          const moveDotX = gsap.quickTo(dot, "x", {
            duration: 0.01,
            ease: "none",
          });

          const moveDotY = gsap.quickTo(dot, "y", {
            duration: 0.01,
            ease: "none",
          });

          const moveRingX = gsap.quickTo(ring, "x", {
            duration: 0.22,
            ease: "power3.out",
          });

          const moveRingY = gsap.quickTo(ring, "y", {
            duration: 0.22,
            ease: "power3.out",
          });

          const scaleRing = gsap.quickTo(ring, "scale", {
            duration: 0.35,
            ease: "power3.out",
          });

          let visible = false;

          const handleMove = (event) => {
            const { clientX, clientY } = event;

            moveDotX(clientX);
            moveDotY(clientY);

            moveRingX(clientX);
            moveRingY(clientY);

            if (!visible) {
              visible = true;

              gsap.to(cursor, {
                autoAlpha: 1,
                duration: 0.2,
                overwrite: true,
              });
            }

            const interactive = event.target.closest(
              "a, button, [role='button'], input, textarea, select, label"
            );

            scaleRing(interactive ? 1.5 : 1);
          };

          const handleLeave = () => {
            visible = false;

            gsap.to(cursor, {
              autoAlpha: 0,
              duration: 0.2,
              overwrite: true,
            });
          };

          window.addEventListener("pointermove", handleMove);

          document.documentElement.addEventListener(
            "pointerleave",
            handleLeave
          );

          return () => {
            window.removeEventListener("pointermove", handleMove);

            document.documentElement.removeEventListener(
              "pointerleave",
              handleLeave
            );
          };
        }
      );

      return () => media.revert();
    },
    {
      scope: cursorRef,
    }
  );

  return (
    <div
      ref={cursorRef}
      className={styles.cursor}
      aria-hidden="true"
    >
      <span
        ref={ringRef}
        className={styles.ring}
      />

      <span
        ref={dotRef}
        className={styles.dot}
      />
    </div>
  );
}
