import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const STEPS = [
  {
    number: "01",
    title: "Crea la obra",
    description:
      "Define el presupuesto, los rubros y el equipo que va a ejecutarla.",
  },
  {
    number: "02",
    title: "Registra el día a día",
    description:
      "Carga gastos, ingresos, materiales y pagos desde cualquier dispositivo.",
  },
  {
    number: "03",
    title: "Revisa la rentabilidad",
    description:
      "Compara lo real contra lo presupuestado y decide antes de que el desvío crezca.",
  },
];

export function HowItWorksSection() {
  return (
    <section
      id="como-funciona"
      className="bc-section bc-section--tight bc-how"
      aria-labelledby="bc-how-title"
    >
      <div className="bc-container">
        <div className="bc-section-head bc-section-head--split">
          <div>
            <p className="bc-label">
              <span className="bc-label__dot" />
              Cómo funciona
            </p>
            <h2 id="bc-how-title" className="bc-h2">
              De la primera compra al cierre de obra.
            </h2>
          </div>
          <p className="bc-lede">
            Tres momentos para pasar del cuaderno a una lectura clara de la obra.
            Sin migraciones eternas ni procesos que nadie usa.
          </p>
        </div>

        <ol className="bc-how__steps">
          {STEPS.map((step) => (
            <li className="bc-how__step" key={step.number}>
              <span className="bc-how__number">{step.number}</span>
              <div>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </div>
            </li>
          ))}
        </ol>

        <Link to="/login?mode=register" className="bc-text-link bc-how__link">
          Gestionar mi obra
          <ArrowRight aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
