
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
    // Asesoría jurídica: profesionales revisando documentos.
    image:
      "https://images.pexels.com/photos/8847204/pexels-photo-8847204.jpeg?auto=compress&cs=tinysrgb&w=2000",
    position: "center 48%",
    eyebrow: "BERIT LEGAL S.A.S. · FIRMA DE ABOGADOS",
    title: "Excelencia jurídica para decisiones que construyen futuro",
    description:
      "Somos una firma de abogados comprometida con brindar asesoría, acompañamiento y soluciones jurídicas con criterio, responsabilidad y visión estratégica.",
  },
  {
    // Contratos: manos firmando un documento.
    image:
      "https://images.pexels.com/photos/8815849/pexels-photo-8815849.jpeg?auto=compress&cs=tinysrgb&w=2000",
    position: "center 50%",
    eyebrow: "ASESORÍA · CONSULTORÍA · REPRESENTACIÓN",
    title: "Su tranquilidad jurídica comienza con una buena asesoría",
    description:
      "Acompañamos a personas y empresas en la prevención, gestión y solución de sus asuntos legales, con atención profesional y estrategias adaptadas a cada necesidad.",
  },
  {
    // Justicia: escultura de la justicia y balanza.
    image:
      "https://images.pexels.com/photos/8112201/pexels-photo-8112201.jpeg?auto=compress&cs=tinysrgb&w=2000",
    position: "center 45%",
    eyebrow: "SOLUCIONES JURÍDICAS PARA PERSONAS Y EMPRESAS",
    title: "Estrategia y respaldo legal en cada etapa",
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

  // Cambio automático cada 9 segundos.
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    if (prefersReducedMotion.matches) return;

    const interval = setInterval(() => {
      setActiveSlide((current) => (current + 1) % slides.length);
    }, 9000);

    return () => clearInterval(interval);
  }, []);

  // Animaciones del contenido.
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
            { autoAlpha: 1, y: 0, duration: 0.6 }
          )
          .fromTo(
            titleRef.current,
            { autoAlpha: 0, y: 35 },
            { autoAlpha: 1, y: 0, duration: 0.95 },
            "-=0.2"
          )
          .fromTo(
            descriptionRef.current,
            { autoAlpha: 0, y: 20 },
            { autoAlpha: 1, y: 0, duration: 0.75 },
            "-=0.4"
          )
          .fromTo(
            actionsRef.current?.children || [],
            { autoAlpha: 0, y: 15 },
            {
              autoAlpha: 1,
              y: 0,
              duration: 0.6,
              stagger: 0.14,
            },
            "-=0.3"
          )
          .fromTo(
            footerRef.current,
            { autoAlpha: 0 },
            { autoAlpha: 1, duration: 0.7 },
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
