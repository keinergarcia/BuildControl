import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { ArrowRight, Menu, X } from "lucide-react";
import { BrandMark } from "@/components/brand/BrandMark";

const NAV_ITEMS = [
  { label: "Soluciones", href: "#soluciones" },
  { label: "Funcionalidades", href: "#funcionalidades" },
  { label: "Cómo funciona", href: "#como-funciona" },
];

export function LandingNav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const reduceMotion = useReducedMotion();
  const menuRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;

    const previous = document.activeElement as HTMLElement | null;
    const menu = menuRef.current;
    const focusables = menu?.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );
    focusables?.[0]?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }
      if (event.key !== "Tab" || !focusables || focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    document.addEventListener("keydown", onKeyDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      previous?.focus();
    };
  }, [open]);

  return (
    <header className={`bc-nav${scrolled ? " is-scrolled" : ""}`}>
      <div className="bc-container bc-nav__inner">
        <Link to="/landing" className="bc-brand" aria-label="BuildControl, ir al inicio">
          <span className="bc-brand__mark">
            <BrandMark />
          </span>
          <span className="bc-brand__name">
            Build<span>Control</span>
          </span>
        </Link>

        <nav className="bc-nav__links" aria-label="Navegación principal">
          {NAV_ITEMS.map((item) => (
            <a key={item.href} href={item.href} className="bc-nav__link">
              {item.label}
            </a>
          ))}
        </nav>

        <div className="bc-nav__actions">
          <Link to="/login" className="bc-nav__login">
            Iniciar sesión
          </Link>
          <Link to="/login?mode=register" className="bc-btn bc-btn--primary bc-btn--nav">
            Crear cuenta
            <ArrowRight aria-hidden="true" />
          </Link>
          <button
            ref={buttonRef}
            type="button"
            className="bc-nav__menu-button"
            aria-expanded={open}
            aria-controls="bc-mobile-menu"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setOpen((value) => !value)}
          >
            {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="bc-mobile-menu"
            ref={menuRef}
            className="bc-mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menú de navegación"
            initial={reduceMotion ? false : { opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: reduceMotion ? 0 : 0.22, ease: "easeOut" }}
          >
            <div className="bc-container bc-mobile-menu__inner">
              <p className="bc-label">
                <span className="bc-label__dot" />
                Navegación
              </p>
              <nav className="bc-mobile-menu__links" aria-label="Navegación móvil">
                {NAV_ITEMS.map((item) => (
                  <a
                    key={item.href}
                    href={item.href}
                    className="bc-mobile-menu__link"
                    onClick={() => setOpen(false)}
                  >
                    {item.label}
                    <ArrowRight aria-hidden="true" />
                  </a>
                ))}
              </nav>
              <div className="bc-mobile-menu__actions">
                <Link
                  to="/login"
                  className="bc-btn bc-btn--ghost bc-btn--full"
                  onClick={() => setOpen(false)}
                >
                  Iniciar sesión
                </Link>
                <Link
                  to="/login?mode=register"
                  className="bc-btn bc-btn--primary bc-btn--full"
                  onClick={() => setOpen(false)}
                >
                  Crear cuenta
                  <ArrowRight aria-hidden="true" />
                </Link>
              </div>
              <p className="bc-mobile-menu__note">
                Control financiero, equipo y avance de obra en una sola plataforma.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
