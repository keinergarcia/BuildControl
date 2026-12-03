import { ArrowRight, Check } from "lucide-react";

const BASE = import.meta.env.BASE_URL;

const POINTS = [
  "Presupuesto vs. real por rubro.",
  "Alertas de sobregiro antes del cierre.",
  "Reportes en PDF para revisar con el cliente.",
];

const COST_BREAKDOWN = [
  { label: "Materiales", pct: 38, tone: "lime" },
  { label: "Mano de obra", pct: 31, tone: "steel" },
  { label: "Equipos", pct: 18, tone: "amber" },
  { label: "Otros", pct: 13, tone: "muted" },
];

export function ProfitabilitySection() {
  return (
    <section
      id="rentabilidad"
      className="bc-section bc-profit"
      aria-labelledby="bc-profit-title"
    >
      <div className="bc-container bc-profit__grid">
        <div className="bc-profit__media">
          <img
            src={`${BASE}landing/structure-sunset.webp`}
            srcSet={`${BASE}landing/structure-sunset-800.webp 800w, ${BASE}landing/structure-sunset.webp 1600w`}
            sizes="(max-width: 900px) 100vw, 46vw"
            width={1600}
            height={1000}
            alt="Estructura de concreto de un edificio en construcción iluminada por el sol de la tarde."
            loading="lazy"
            decoding="async"
          />
          <span className="bc-photo-tag" aria-hidden="true">
            Estructura en ejecución
          </span>
        </div>

        <div className="bc-profit__content">
          <p className="bc-label">
            <span className="bc-label__dot" />
            Costos y rentabilidad
          </p>
          <h2 id="bc-profit-title" className="bc-h2">
            La rentabilidad no se descubre al final. Se controla todos los días.
          </h2>
          <p className="bc-lede">
            Compara lo presupuestado con lo ejecutado, revisa el margen por obra y
            detecta desviaciones antes de que se conviertan en pérdidas.
          </p>
          <ul className="bc-check-list">
            {POINTS.map((item) => (
              <li key={item}>
                <Check aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="bc-data-card bc-profit__panel" aria-hidden="true">
            <div className="bc-data-card__head">
              <span>Rentabilidad de la obra</span>
              <span className="bc-chip bc-chip--lime">Proyectada</span>
            </div>
            <div className="bc-profit__margin">
              <span>Margen</span>
              <strong>34,7%</strong>
            </div>
            <div className="bc-profit__rows">
              <div>
                <span>Ingresos</span>
                <strong>$120.000.000</strong>
              </div>
              <div>
                <span>Costos</span>
                <strong>$78.400.000</strong>
              </div>
              <div>
                <span>Utilidad</span>
                <strong className="is-lime">$41.600.000</strong>
              </div>
            </div>
            <div className="bc-profit__bar" aria-hidden="true">
              {COST_BREAKDOWN.map((item) => (
                <span
                  key={item.label}
                  className={`bc-profit__segment bc-profit__segment--${item.tone}`}
                  style={{ width: `${item.pct}%` }}
                />
              ))}
            </div>
            <div className="bc-profit__legend">
              {COST_BREAKDOWN.map((item) => (
                <span key={item.label}>
                  <i className={`bc-swatch bc-swatch--${item.tone}`} />
                  {item.label} {item.pct}%
                </span>
              ))}
            </div>
            <div className="bc-profit__alert">
              <span>Materiales</span>
              <strong>+12% vs. presupuesto</strong>
            </div>
            <small className="bc-demo-note">Datos de ejemplo</small>
          </div>

          <a href="#sistema" className="bc-text-link">
            Ver la vista del sistema
            <ArrowRight aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
