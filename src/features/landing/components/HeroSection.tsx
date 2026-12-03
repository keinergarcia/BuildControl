import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import {
  ArrowDown,
  ArrowRight,
  ClipboardCheck,
  Users,
  Wallet,
} from "lucide-react";

const BASE = import.meta.env.BASE_URL;
const RING_CIRCUMFERENCE = 2 * Math.PI * 30;

const CAPABILITIES = [
  { icon: Wallet, label: "Control financiero" },
  { icon: Users, label: "Gestión de trabajadores" },
  { icon: ClipboardCheck, label: "Seguimiento de obra" },
];

const MOBILE_DATA = [
  { label: "Avance de obra", value: "68%" },
  { label: "Presupuesto", value: "$85.000.000" },
  { label: "Trabajadores", value: "24 activos" },
];

export function HeroSection() {
  const reduceMotion = useReducedMotion();

  return (
    <section id="inicio" className="bc-hero" aria-labelledby="bc-hero-title">
      <div className="bc-hero__media">
        <motion.img
          src={`${BASE}landing/hero-engineers.webp`}
          srcSet={`${BASE}landing/hero-engineers-800.webp 800w, ${BASE}landing/hero-engineers.webp 1600w, ${BASE}landing/hero-engineers-2400.webp 2400w`}
          sizes="(max-width: 900px) 100vw, 58vw"
          width={1600}
          height={2000}
          alt="Dos ingenieros con cascos blancos y chaleco reflectivo supervisando una obra junto a una malla de construcción."
          fetchPriority="high"
          decoding="async"
          initial={reduceMotion ? false : { opacity: 0, scale: 1.04 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: reduceMotion ? 0 : 1.1, ease: "easeOut" }}
        />
        <div className="bc-hero__shade" aria-hidden="true" />
      </div>

      <div className="bc-container bc-hero__inner">
        <motion.div
          className="bc-hero__content"
          initial={reduceMotion ? false : "hidden"}
          animate="show"
          variants={{
            hidden: {},
            show: {
              transition: {
                staggerChildren: reduceMotion ? 0 : 0.08,
                delayChildren: reduceMotion ? 0 : 0.12,
              },
            },
          }}
        >
          <motion.p
            className="bc-label bc-hero__eyebrow"
            variants={{
              hidden: { opacity: 0, y: 14 },
              show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: "easeOut" } },
            }}
          >
            <span className="bc-label__dot" />
            Software de control de obra
          </motion.p>

          <motion.h1
            id="bc-hero-title"
            className="bc-hero__title"
            variants={{
              hidden: { opacity: 0, y: 24 },
              show: { opacity: 1, y: 0, transition: { duration: 0.75, ease: "easeOut" } },
            }}
          >
            <span>Construye con control.</span>
            <span className="bc-hero__title-accent">Invierte con</span>
            <span className="bc-hero__title-accent">inteligencia.</span>
          </motion.h1>

          <motion.p
            className="bc-hero__lead"
            variants={{
              hidden: { opacity: 0, y: 20 },
              show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: "easeOut" } },
            }}
          >
            Controla cada gasto, administra tu equipo y conoce la rentabilidad real
            de tus proyectos. Toda la gestión de tu obra, en una plataforma.
          </motion.p>

          <motion.p
            className="bc-hero__creed"
            variants={{
              hidden: { opacity: 0, y: 16 },
              show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
            }}
          >
            Cada peso. Cada trabajador. Cada día. Bajo control.
          </motion.p>

          <motion.div
            className="bc-hero__actions"
            variants={{
              hidden: { opacity: 0, y: 16 },
              show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
            }}
          >
            <Link to="/login?mode=register" className="bc-btn bc-btn--primary bc-btn--lg">
              Gestionar mi obra
              <ArrowRight aria-hidden="true" />
            </Link>
            <a href="#soluciones" className="bc-btn bc-btn--ghost bc-btn--lg">
              Conocer BuildControl
              <ArrowDown aria-hidden="true" />
            </a>
          </motion.div>

          <motion.div
            className="bc-hero__mobile-data"
            aria-hidden="true"
            variants={{
              hidden: { opacity: 0, y: 16 },
              show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
            }}
          >
            {MOBILE_DATA.map((item) => (
              <div key={item.label} className="bc-hero__mobile-cell">
                <span>{item.label}</span>
                <strong>{item.value}</strong>
              </div>
            ))}
            <span className="bc-hero__mobile-note">Datos de ejemplo</span>
          </motion.div>

          <motion.ul
            className="bc-hero__capabilities"
            variants={{
              hidden: { opacity: 0 },
              show: { opacity: 1, transition: { duration: 0.7, delay: 0.15 } },
            }}
          >
            {CAPABILITIES.map((item) => (
              <li key={item.label}>
                <item.icon aria-hidden="true" />
                <span>{item.label}</span>
              </li>
            ))}
          </motion.ul>
        </motion.div>

        <div className="bc-hero__visual">
          <p className="sr-only">
            Vista ilustrativa del panel de BuildControl: avance de obra 68%,
            presupuesto de 85 millones de pesos y 24 trabajadores activos. Datos
            de ejemplo.
          </p>

          <motion.div
            className="bc-float-card bc-float-card--progress"
            aria-hidden="true"
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.65, delay: reduceMotion ? 0 : 0.55, ease: "easeOut" }}
          >
            <div className="bc-float-card__head">
              <span>Avance de obra</span>
              <span className="bc-demo-tag">Datos de ejemplo</span>
            </div>
            <div className="bc-float-card__ring-row">
              <div className="bc-ring">
                <svg viewBox="0 0 80 80" aria-hidden="true">
                  <circle className="bc-ring__track" cx="40" cy="40" r="30" />
                  <motion.circle
                    className="bc-ring__value"
                    cx="40"
                    cy="40"
                    r="30"
                    strokeDasharray={RING_CIRCUMFERENCE}
                    initial={
                      reduceMotion
                        ? false
                        : { strokeDashoffset: RING_CIRCUMFERENCE }
                    }
                    animate={{
                      strokeDashoffset: RING_CIRCUMFERENCE * (1 - 0.68),
                    }}
                    transition={{
                      duration: reduceMotion ? 0 : 1.1,
                      delay: reduceMotion ? 0 : 0.8,
                      ease: "easeOut",
                    }}
                  />
                </svg>
                <strong>68%</strong>
              </div>
              <div className="bc-float-card__ring-copy">
                <span>Programado</span>
                <strong>72%</strong>
                <small>4 puntos por debajo</small>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="bc-float-card bc-float-card--budget"
            aria-hidden="true"
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.65, delay: reduceMotion ? 0 : 0.7, ease: "easeOut" }}
          >
            <div className="bc-float-card__head">
              <span>Presupuesto</span>
              <span className="bc-float-card__amount">$85.000.000</span>
            </div>
            <div className="bc-bar">
              <motion.span
                initial={reduceMotion ? false : { scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: reduceMotion ? 0 : 0.9, delay: reduceMotion ? 0 : 0.9, ease: "easeOut" }}
                style={{ width: "62%" }}
              />
            </div>
            <div className="bc-float-card__foot">
              <span>Ejecutado</span>
              <strong>62%</strong>
            </div>
          </motion.div>

          <motion.div
            className="bc-float-chip"
            aria-hidden="true"
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.6, delay: reduceMotion ? 0 : 0.85, ease: "easeOut" }}
          >
            <span className="bc-float-chip__avatars">
              <span>AT</span>
              <span>CR</span>
              <span>LG</span>
            </span>
            <span>
              <strong>24</strong> trabajadores activos
            </span>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
