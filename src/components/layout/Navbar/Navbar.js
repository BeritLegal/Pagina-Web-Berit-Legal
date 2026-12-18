
"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X, ChevronDown } from "lucide-react";
import styles from "./Navbar.module.css";

const navigation = [
  { label: "Inicio", href: "/" },
  { label: "Nuestra firma", href: "/nuestra-firma" },
  {
    label: "Servicios",
    href: "/servicios",
    submenu: [
      { label: "Cobro prejurídico", href: "/servicios/cobro-prejuridico" },
      { label: "Cobro jurídico", href: "/servicios/cobro-juridico" },
      { label: "Recuperación de cartera", href: "/servicios/recuperacion-cartera" },
      { label: "Negociación y acuerdos", href: "/servicios/negociacion-acuerdos" },
      { label: "Gestión empresarial", href: "/servicios/gestion-empresarial" },
      { label: "Cobro de cartera", href: "/servicios/cobro-cartera"},
      { label: "Cobro de facturas", href: "/servicios/cobro-facturas"},
      { label: "Cobro de pagarés", href: "/servicios/cobro-pagares"},
      { label: "Cobro de letras de cambio", href: "/servicios/cobro-letras-de-cambio"},
      { label: "Cobro de cánones de arrendamiento", href: "/servicios/cobro-canon-arrendamiento"},
      { label: "Embargo de bienes", href: "/servicios/embargo-bienes"},
    ],
  },
  { label: "Blog jurídico", href: "/blog" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link
          href="/"
          className={styles.logo}
          onClick={() => setMenuOpen(false)}
          aria-label="BERIT LEGAL - Inicio"
        >
          <Image
            src="/images/BeritLegal_logo_transparente.png"
            alt="BERIT LEGAL - Firma de abogados"
            width={460}
            height={420}
            priority
            className={styles.logoImage}
          />
        </Link>

        <button
          type="button"
          className={styles.menuToggle}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={menuOpen}
          aria-controls="main-navigation"
        >
          {menuOpen ? <X size={25} /> : <Menu size={25} />}
        </button>

        <nav
        id="main-navigation"
          className={`${styles.navigation} ${
            menuOpen ? styles.navigationOpen : ""
          }`}
        >
          {navigation.map((item) => (
            <div key={item.href} className={styles.navItem}>
              {item.submenu ? (
                <>
                  <button
                  type="button"
                    className={styles.navLink}
                    onClick={() => setServicesOpen(!servicesOpen)}
                    aria-expanded={servicesOpen}
                  >
                    {item.label}
                    <ChevronDown
                      size={14}
                      className={servicesOpen ? styles.chevronActive : ""}
                    />
                  </button>

                  <div
                    className={`${styles.dropdown} ${
                      servicesOpen ? styles.dropdownOpen : ""
                    }`}
                  >
                    {item.submenu.map((subitem) => (
                      <Link
                        key={subitem.href}
                        href={subitem.href}
                        className={styles.dropdownLink}
                        onClick={() => {
                          setMenuOpen(false);
                          setServicesOpen(false);
                        }}
                      >
                        {subitem.label}
                      </Link>
                    ))}
                  </div>
                </>
              ) : (
                <Link
                  href={item.href}
                  className={styles.navLink}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </Link>
              )}
            </div>
          ))}

          <Link
            href="/contacto"
            className={styles.contactButton}
            onClick={() => {
              setMenuOpen(false);
              setServicesOpen(false);
            }}
          >
            Contáctanos
          </Link>
        </nav>
      </div>
    </header>
  );
}
