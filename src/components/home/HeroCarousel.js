
"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";

import styles from "./HeroCarousel.module.css";

gsap.registerPlugin(useGSAP);


const slides = [
  {
    image:
      "https://images.squarespace-cdn.com/content/v1/5624f15fe4b013a54e968c6f/1450730183774-8OQCJ7CHTR8NIHSFHQLH/063519_003.jpg",
    position: "center 55%",
    eyebrow: "BERIT LEGAL S.A.S. · FIRMA DE ABOGADOS",
    title: "Excelencia jurídica para decisiones que construyen futuro.",
    description:
      "Somos una firma de abogados comprometida con brindar asesoría, acompañamiento y soluciones jurídicas con criterio, responsabilidad y visión estratégica.",
  },
  {
    image:
      "https://static.wixstatic.com/media/fcbb7e_ce72307dfea446108f3b43b6468a1b83~mv2.png/v1/fill/w_980%2Ch_551%2Cal_c%2Cq_90%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/fcbb7e_ce72307dfea446108f3b43b6468a1b83~mv2.png",
    position: "center 50%",
    eyebrow: "ASESORÍA · CONSULTORÍA · REPRESENTACIÓN",
    title: "Su tranquilidad jurídica comienza con una buena asesoría.",
    description:
      "Acompañamos a personas y empresas en la prevención, gestión y solución de sus asuntos legales, con atención profesional y estrategias adaptadas a cada necesidad.",
  },
  {
    image:
      "https://danielkreith.ie/__l5e/assets-v1/547d52c8-a782-4ffb-ab8c-fb18743f27d3/hero-courtroom.jpg",
    position: "center 55%",
    eyebrow: "SOLUCIONES JURÍDICAS PARA PERSONAS Y EMPRESAS",
    title: "Estrategia y respaldo legal en cada etapa.",
    description:
      "Desde la asesoría jurídica hasta la representación y recuperación de cartera, trabajamos para proteger sus intereses y acompañar sus decisiones.",
  },
];


export default function HeroCarousel() {
  const [activeSlide, setActiveSlide] = useState(0);

  const contentRef = useRef(null);
  const eyebrowRef = useRef(null);
  const titleRef = useRef(null);
  const descriptionRef = useRef(null);
  const actionsRef = useRef(null);
  const footerRef = useRef(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    if (prefersReducedMotion.matches) return;

    const interval = setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 6000);

    return () => clearInterval(interval);
  }, []);

  useGSAP(
    () => {
      const media = gsap.matchMedia();

      media.add("(prefers-reduced-motion: no-preference)", () => {
        const timeline = gsap.timeline({
          defaults: {
            ease: "power3.out",
          },
        });

        timeline
          .fromTo(
            eyebrowRef.current,
            { autoAlpha: 0, y: 15 },
            { autoAlpha: 1, y: 0, duration: 0.5 }
          )
          .fromTo(
            titleRef.current,
            { autoAlpha: 0, y: 35 },
            { autoAlpha: 1, y: 0, duration: 0.8 },
            "-=0.2"
          )
          .fromTo(
            descriptionRef.current,
            { autoAlpha: 0, y: 20 },
            { autoAlpha: 1, y: 0, duration: 0.65 },
            "-=0.35"
          )
          .fromTo(
            actionsRef.current?.children || [],
            { autoAlpha: 0, y: 15 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.55,
              stagger: 0.12,
            },
            "-=0.25"
          )
          .fromTo(
            footerRef.current,
            { autoAlpha: 0 },
            { autoAlpha: 1, duration: 0.6 },
            "-=0.15"
          );
      });

      return () => media.revert();
    },
    {
      dependencies: [activeSlide],
      scope: contentRef,
      revertOnUpdate: true,
    }
  );

  const previousSlide = () => {
    setActiveSlide(
      (current) => (current - 1 + slides.length) % slides.length
    );
  };

  const nextSlide = () => {
    setActiveSlide((current) => (current + 1) % slides.length);
  };

  const slide = slides[activeSlide];

  return (
    <section
      className={styles.hero}
      aria-label="Presentación de BERIT LEGAL"
    >
      {slides.map((item, index) => (
        <div
          key={item.image}
          className={`${styles.background} ${
            index === activeSlide ? styles.active : ""
          }`}
          style={{
            backgroundImage: `url("${item.image}")`,
            backgroundPosition: item.position,
          }}
          aria-hidden="true"
        />
      ))}

      <div className={styles.overlay} />

      <div
        ref={contentRef}
        className={`${styles.content} container`}
      >
        <span ref={eyebrowRef} className={styles.eyebrow}>
          {slide.eyebrow}
        </span>

        <h1 ref={titleRef}>
          {slide.title}
        </h1>

        <p ref={descriptionRef}>
          {slide.description}
        </p>

        <div ref={actionsRef} className={styles.actions}>
          <Link
            href="/servicios"
            className="btn btn-primary"
          >
            Nuestros servicios <ArrowUpRight size={17} />
          </Link>

          <Link
            href="/nuestra-firma"
            className="btn btn-outline"
          >
            Nuestra firma <ArrowRight size={16} />
          </Link>
        </div>

        <div ref={footerRef} className={styles.footer}>
          <span>BERIT LEGAL · BOGOTÁ D.C.</span>
          <span>COBERTURA NACIONAL · COLOMBIA</span>
        </div>
      </div>

      <div className={styles.controls}>
        <button
          type="button"
          onClick={previousSlide}
          aria-label="Imagen anterior"
        >
          <ChevronLeft size={20} />
        </button>

        <div className={styles.indicators}>
          {slides.map((item, index) => (
            <button
              key={item.image}
              type="button"
              className={
                index === activeSlide ? styles.activeIndicator : ""
              }
              onClick={() => setActiveSlide(index)}
              aria-label={`Mostrar imagen ${index + 1}`}
              aria-current={index === activeSlide ? "true" : undefined}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={nextSlide}
          aria-label="Imagen siguiente"
        >
          <ChevronRight size={20} />
        </button>
      </div>
    </section>
  );
}
