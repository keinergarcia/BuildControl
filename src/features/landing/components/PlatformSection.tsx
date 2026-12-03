import { ArrowRight, Check } from "lucide-react";

const BASE = import.meta.env.BASE_URL;

const PRINCIPLES = [
  "Presupuesto y gasto real, lado a lado.",
  "Trabajadores, pagos y asignaciones en orden.",
  "Historial y reportes listos para revisar.",
];

export function PlatformSection() {
  return (
    <section id="soluciones" className="bc-section bc-platform" aria-labelledby="bc-platform-title">
      <div className="bc-container bc-platform__grid">
        <div className="bc-platform__copy">
          <p className="bc-label">
            <span className="bc-label__dot" />
            La plataforma
          </p>
          <h2 id="bc-platform-title" className="bc-h2">
            Toda tu obra, en una sola lectura.
          </h2>
          <p className="bc-lede">
            BuildControl reúne presupuesto, gastos, ingresos, trabajadores y avance
            en un mismo lugar. Lo que antes vivía en cuadernos, chats y hojas de
            cálculo, ahora se consulta en segundos.
          </p>
          <ul className="bc-check-list">
            {PRINCIPLES.map((item) => (
              <li key={item}>
                <Check aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <a href="#funcionalidades" className="bc-text-link">
            Ver funcionalidades
            <ArrowRight aria-hidden="true" />
          </a>
        </div>

        <div className="bc-platform__media">
          <img
            src={`${BASE}landing/engineer-tablet-wide.webp`}
            srcSet={`${BASE}landing/engineer-tablet-wide-600.webp 600w, ${BASE}landing/engineer-tablet-wide.webp 1200w`}
            sizes="(max-width: 900px) 100vw, 46vw"
            width={1200}
            height={900}
            alt="Ingeniera con casco blanco y chaleco reflectivo revisando una tablet en una obra en construcción."
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
    </section>
  );
}
