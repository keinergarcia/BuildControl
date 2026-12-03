import { useState } from "react";
import { Link, Navigate, useNavigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { BrandMark } from "@/components/brand/BrandMark";
import {
  ArrowLeft,
  Loader2,
  MailCheck,
  TriangleAlert,
} from "lucide-react";
import { motion, useReducedMotion } from "motion/react";
import type { FormEvent } from "react";
import "@/features/auth/auth.css";

const BASE = import.meta.env.BASE_URL;

type FormMode = "login" | "register" | "forgot";

const COPY = {
  login: {
    eyebrow: "Acceso",
    title: "Iniciar sesión",
    description: "Entra para retomar el control de tus obras.",
    submit: "Entrar",
  },
  register: {
    eyebrow: "Nueva cuenta",
    title: "Crear cuenta",
    description:
      "Empieza a controlar presupuesto, gastos y equipo desde el primer día.",
    submit: "Crear cuenta",
  },
  forgot: {
    eyebrow: "Recuperación",
    title: "Recuperar contraseña",
    description: "Te enviaremos un enlace para restablecer tu contraseña.",
    submit: "Enviar enlace",
  },
} as const;

export function LoginPage() {
  const { user, signIn, signUp, requestPasswordReset } = useAuth();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const [mode, setMode] = useState<FormMode>(
    searchParams.get("mode") === "register" ? "register" : "login"
  );
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(false);
  const reduceMotion = useReducedMotion();

  if (user) {
    return <Navigate to="/" replace />;
  }

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");
    setNotice("");
    setLoading(true);

    if (mode === "forgot") {
      const result = await requestPasswordReset(email);
      setLoading(false);
      if (result.error) {
        setError(result.error);
        return;
      }
      setNotice(
        `Te enviamos un enlace de recuperación a ${email}. Revisa tu bandeja de entrada (y la carpeta de spam).`
      );
      return;
    }

    const result =
      mode === "register"
        ? await signUp(email, password, fullName)
        : await signIn(email, password);

    if (result.error) {
      setError(result.error);
      setLoading(false);
      return;
    }
    setLoading(false);

    if (
      mode === "register" &&
      "needsVerification" in result &&
      result.needsVerification
    ) {
      setNotice(
        `Te enviamos un enlace de confirmación a ${email}. Revisa tu bandeja de entrada (y la carpeta de spam) antes de iniciar sesión.`
      );
      setMode("login");
      return;
    }
    navigate("/", { replace: true });
  };

  const switchMode = (next: FormMode) => {
    setMode(next);
    setError("");
    setNotice("");
  };

  const copy = COPY[mode];

  return (
    <div className="bc-auth">
      <aside className="bc-auth__visual" aria-hidden="true">
        <img
          src={`${BASE}landing/structure-sunset.webp`}
          srcSet={`${BASE}landing/structure-sunset-800.webp 800w, ${BASE}landing/structure-sunset.webp 1600w, ${BASE}landing/structure-sunset-2400.webp 2400w`}
          sizes="52vw"
          width={1600}
          height={1000}
          alt=""
          loading="eager"
          fetchPriority="high"
          decoding="async"
        />
        <div className="bc-auth__visual-shade" />

        <div className="bc-auth__visual-top">
          <Link
            to="/landing"
            className="bc-auth__brand"
            aria-label="BuildControl, volver al inicio"
            tabIndex={-1}
          >
            <span className="bc-auth__mark">
              <BrandMark />
            </span>
            <span className="bc-auth__wordmark">
              Build<span>Control</span>
            </span>
          </Link>
        </div>

        <div className="bc-auth__visual-bottom">
          <p className="bc-auth__statement">
            <span className="bc-auth__statement-line">Cada peso.</span>
            <span className="bc-auth__statement-line">Cada trabajador.</span>
            <span className="bc-auth__statement-line">Cada día.</span>
            <span className="bc-auth__statement-line bc-auth__statement-line--accent">
              Bajo control.
            </span>
          </p>
          <p className="bc-auth__statement-sub">
            Presupuesto, gastos, equipo y avance de obra en una sola plataforma.
          </p>
          <p className="bc-auth__credit">
            Fotografía:{" "}
            <a
              href="https://www.pexels.com/photo/38654069/"
              target="_blank"
              rel="noreferrer"
              tabIndex={-1}
            >
              Rodomir Chapygin
            </a>{" "}
            / Pexels.
          </p>
        </div>
      </aside>

      <main className="bc-auth__main">
        <div className="bc-auth__grid" aria-hidden="true" />

        <div className="bc-auth__shell">
          <Link
            to="/landing"
            className="bc-auth__mobile-brand"
            aria-label="BuildControl, volver al inicio"
          >
            <span className="bc-auth__mark">
              <BrandMark />
            </span>
            <span className="bc-auth__wordmark">
              Build<span>Control</span>
            </span>
          </Link>

          <Link to="/landing" className="bc-auth__back">
            <ArrowLeft aria-hidden="true" />
            Volver al inicio
          </Link>

          <motion.div
            className="bc-auth__panel"
            initial={reduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.5, ease: "easeOut" }}
          >
            <div className="bc-auth__panel-head">
              <p className="bc-auth__eyebrow">
                <span className="bc-auth__dot" />
                {copy.eyebrow}
              </p>
              <h1>{copy.title}</h1>
              <p className="bc-auth__desc">{copy.description}</p>
            </div>

            <form
              onSubmit={handleSubmit}
              className="bc-auth__form"
              aria-busy={loading}
            >
              {mode === "register" && (
                <div className="bc-auth__field">
                  <label htmlFor="fullName" className="bc-auth__label">
                    Nombre completo
                  </label>
                  <input
                    id="fullName"
                    className="bc-auth__input"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Juan Pérez"
                    autoComplete="name"
                    required
                  />
                </div>
              )}

              <div className="bc-auth__field">
                <label htmlFor="email" className="bc-auth__label">
                  Email
                </label>
                <input
                  id="email"
                  className="bc-auth__input"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="tu@email.com"
                  autoComplete="email"
                  inputMode="email"
                  autoCapitalize="none"
                  spellCheck={false}
                  required
                />
              </div>

              {mode !== "forgot" && (
                <div className="bc-auth__field">
                  <div className="bc-auth__label-row">
                    <label htmlFor="password" className="bc-auth__label">
                      Contraseña
                    </label>
                    {mode === "login" && (
                      <button
                        type="button"
                        onClick={() => switchMode("forgot")}
                        className="bc-auth__forgot"
                      >
                        ¿Olvidaste tu contraseña?
                      </button>
                    )}
                  </div>
                  <input
                    id="password"
                    className="bc-auth__input"
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••"
                    autoComplete={
                      mode === "register" ? "new-password" : "current-password"
                    }
                    required
                  />
                </div>
              )}

              {error && (
                <div className="bc-auth__alert bc-auth__alert--error" role="alert">
                  <TriangleAlert aria-hidden="true" />
                  <p>{error}</p>
                </div>
              )}

              {notice && (
                <div className="bc-auth__alert bc-auth__alert--notice" role="status">
                  <MailCheck aria-hidden="true" />
                  <p>{notice}</p>
                </div>
              )}

              <button
                type="submit"
                className="bc-auth__submit"
                disabled={loading}
              >
                {loading && (
                  <Loader2 className="bc-auth__spinner" aria-hidden="true" />
                )}
                {loading ? "Cargando..." : copy.submit}
              </button>

              {mode === "forgot" ? (
                <button
                  type="button"
                  onClick={() => switchMode("login")}
                  className="bc-auth__switch"
                >
                  <ArrowLeft aria-hidden="true" />
                  Volver a iniciar sesión
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() =>
                    switchMode(mode === "register" ? "login" : "register")
                  }
                  className="bc-auth__switch"
                >
                  {mode === "register"
                    ? "¿Ya tienes cuenta? Inicia sesión"
                    : "¿No tienes cuenta? Regístrate"}
                </button>
              )}
            </form>
          </motion.div>

          <p className="bc-auth__foot">
            BuildControl · Control financiero de obras
          </p>
        </div>
      </main>
    </div>
  );
}
