import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { BrandMark } from "@/components/brand/BrandMark";

const PRODUCT_LINKS = [
  { label: "Soluciones", href: "#soluciones" },
  { label: "Funcionalidades", href: "#funcionalidades" },
  { label: "Cómo funciona", href: "#como-funciona" },
  { label: "Vista del sistema", href: "#sistema" },
  { label: "Costos y rentabilidad", href: "#rentabilidad" },
];

const ACCESS_LINKS = [
  { label: "Iniciar sesión", to: "/login" },
  { label: "Crear cuenta", to: "/login?mode=register" },
];

export function LandingFooter() {
  return (
    <footer className="bc-footer">
      <div className="bc-container">
        <div className="bc-footer__top">
          <div className="bc-footer__brand">
            <Link to="/landing" className="bc-brand" aria-label="BuildControl, ir al inicio">
              <span className="bc-brand__mark">
                <BrandMark />
              </span>
              <span className="bc-brand__name">
                Build<span>Control</span>
              </span>
            </Link>
            <p>
              Control financiero, equipo y avance de obra en una sola plataforma.
              Hecho para obras que necesitan claridad.
            </p>
          </div>

          <nav className="bc-footer__col" aria-label="Producto">
            <span className="bc-footer__title">Producto</span>
            {PRODUCT_LINKS.map((item) => (
              <a key={item.href} href={item.href}>
                {item.label}
              </a>
            ))}
          </nav>

          <nav className="bc-footer__col" aria-label="Acceso">
            <span className="bc-footer__title">Acceso</span>
            {ACCESS_LINKS.map((item) => (
              <Link key={item.to} to={item.to}>
                {item.label}
              </Link>
            ))}
            <a href="#inicio" className="bc-footer__back">
              Volver arriba
              <ArrowUpRight aria-hidden="true" />
            </a>
          </nav>
        </div>

        <div className="bc-footer__bottom">
          <p>© {new Date().getFullYear()} BuildControl. Todos los derechos reservados.</p>
          <p className="bc-footer__credits">
            Fotografías:{" "}
            <a href="https://www.pexels.com/photo/901941/" target="_blank" rel="noreferrer">
              James Frid
            </a>
            {", "}
            <a href="https://www.pexels.com/photo/8961018/" target="_blank" rel="noreferrer">
              Mikael Blomkvist
            </a>{" "}
            y{" "}
            <a href="https://www.pexels.com/photo/38654069/" target="_blank" rel="noreferrer">
              Rodomir Chapygin
            </a>{" "}
            / Pexels.
          </p>
        </div>
      </div>
    </footer>
  );
}
