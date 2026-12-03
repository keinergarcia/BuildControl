import { Link } from "react-router-dom";
import { ArrowRight, LogIn } from "lucide-react";
import { BrandMark } from "@/components/brand/BrandMark";

export function CtaSection() {
  return (
    <section id="empezar" className="bc-cta" aria-labelledby="bc-cta-title">
      <div className="bc-cta__grid" aria-hidden="true" />
      <div className="bc-container bc-cta__inner">
        <div className="bc-cta__copy">
          <span className="bc-cta__mark" aria-hidden="true">
            <BrandMark />
          </span>
          <p className="bc-label bc-label--dark">
            <span className="bc-label__dot bc-label__dot--dark" />
            Empieza hoy
          </p>
          <h2 id="bc-cta-title">Empieza a controlar tu próxima obra.</h2>
          <p>
            Crea tu cuenta y centraliza presupuesto, gastos y equipo desde el
            primer día. La información de tu obra deja de vivir en cinco lugares
            distintos.
          </p>
        </div>
        <div className="bc-cta__actions">
          <Link to="/login?mode=register" className="bc-btn bc-btn--dark bc-btn--lg">
            Crear cuenta
            <ArrowRight aria-hidden="true" />
          </Link>
          <Link to="/login" className="bc-btn bc-btn--outline-dark bc-btn--lg">
            Iniciar sesión
            <LogIn aria-hidden="true" />
          </Link>
          <span className="bc-cta__note">
            ¿Ya tienes una obra en marcha? Entra y retómala donde la dejaste.
          </span>
        </div>
      </div>
      <span className="bc-cta__watermark" aria-hidden="true">
        BuildControl
      </span>
    </section>
  );
}
