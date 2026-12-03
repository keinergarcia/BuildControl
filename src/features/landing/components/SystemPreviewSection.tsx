import { useState } from "react";
import type { KeyboardEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  FileText,
  FolderKanban,
  LayoutDashboard,
  ReceiptText,
  Users,
  Wallet,
} from "lucide-react";
import { BrandMark } from "@/components/brand/BrandMark";

const TABS = [
  { id: "resumen", label: "Resumen" },
  { id: "gastos", label: "Gastos" },
  { id: "equipo", label: "Equipo" },
] as const;

type TabId = (typeof TABS)[number]["id"];

const SIDEBAR = [
  { label: "Resumen", icon: LayoutDashboard },
  { label: "Proyectos", icon: FolderKanban },
  { label: "Presupuestos", icon: Wallet },
  { label: "Gastos", icon: ReceiptText },
  { label: "Trabajadores", icon: Users },
  { label: "Reportes", icon: FileText },
];

const KPIS = [
  { label: "Presupuesto total", value: "$320.000.000", detail: "COP" },
  { label: "Gastos ejecutados", value: "$198.400.000", detail: "62% del presupuesto" },
  { label: "Utilidad proyectada", value: "$86.200.000", detail: "Margen 26,9%" },
  { label: "Avance de obra", value: "68%", detail: "12 días de holgura" },
];

const MONTHS = ["Ene", "Feb", "Mar", "Abr", "May", "Jun"];
const BUDGET = [62, 74, 58, 86, 72, 94];
const ACTUAL = [55, 78, 64, 92, 70, 88];

const RECENT_EXPENSES = [
  { concept: "Cemento gris", date: "12 jun", category: "Materiales", amount: "$4.200.000" },
  { concept: "Nómina semana 24", date: "10 jun", category: "Mano de obra", amount: "$8.600.000" },
  { concept: "Acero de refuerzo", date: "08 jun", category: "Materiales", amount: "$12.400.000" },
  { concept: "Alquiler mezcladora", date: "06 jun", category: "Equipos", amount: "$1.800.000" },
];

const CATEGORIES = [
  { label: "Materiales", amount: "$95.200.000", pct: 48 },
  { label: "Mano de obra", amount: "$61.500.000", pct: 31 },
  { label: "Equipos", amount: "$23.800.000", pct: 12 },
  { label: "Transporte", amount: "$9.900.000", pct: 5 },
  { label: "Otros", amount: "$8.000.000", pct: 4 },
];

const TEAM = [
  { initials: "AT", name: "Ana Torres", role: "Maestra de obra", status: "Activa", pay: "$4.800.000" },
  { initials: "CR", name: "Carlos Ríos", role: "Oficial de estructura", status: "Activo", pay: "$3.600.000" },
  { initials: "LG", name: "Luis Gómez", role: "Ayudante", status: "Activo", pay: "$2.400.000" },
  { initials: "MD", name: "Marta Díaz", role: "Acabados", status: "Asignada", pay: "$3.100.000" },
  { initials: "JP", name: "Jorge Pérez", role: "Electricista", status: "Activo", pay: "$3.900.000" },
];

function ResumenView() {
  return (
    <div className="bc-app__content bc-app__content--resumen">
      <section className="bc-app-panel bc-app-panel--chart">
        <div className="bc-app-panel__head">
          <span>Presupuesto vs. ejecutado</span>
          <span>Últimos 6 meses</span>
        </div>
        <div className="bc-app-chart">
          {MONTHS.map((month, index) => (
            <div className="bc-app-chart__group" key={month}>
              <div className="bc-app-chart__bars">
                <span
                  className="bc-app-chart__bar bc-app-chart__bar--plan"
                  style={{ height: `${BUDGET[index]}%` }}
                />
                <span
                  className={`bc-app-chart__bar bc-app-chart__bar--actual${
                    ACTUAL[index] > BUDGET[index] ? " is-over" : ""
                  }`}
                  style={{ height: `${ACTUAL[index]}%` }}
                />
              </div>
              <span className="bc-app-chart__month">{month}</span>
            </div>
          ))}
        </div>
        <div className="bc-app-panel__legend">
          <span>
            <i className="bc-swatch bc-swatch--steel" />
            Presupuesto
          </span>
          <span>
            <i className="bc-swatch bc-swatch--lime" />
            Ejecutado
          </span>
        </div>
      </section>

      <section className="bc-app-panel">
        <div className="bc-app-panel__head">
          <span>Últimos gastos</span>
          <span>Ver todos</span>
        </div>
        <div className="bc-app-list">
          {RECENT_EXPENSES.map((item) => (
            <div className="bc-app-list__row" key={item.concept}>
              <div>
                <strong>{item.concept}</strong>
                <span>{item.date} · {item.category}</span>
              </div>
              <strong className="bc-app-list__amount">{item.amount}</strong>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function GastosView() {
  return (
    <div className="bc-app__content bc-app__content--gastos">
      <section className="bc-app-panel">
        <div className="bc-app-panel__head">
          <span>Gastos por rubro</span>
          <span>$198.400.000</span>
        </div>
        <div className="bc-app-categories">
          {CATEGORIES.map((item) => (
            <div className="bc-app-category" key={item.label}>
              <div className="bc-app-category__top">
                <span>{item.label}</span>
                <strong>{item.amount}</strong>
              </div>
              <div className="bc-app-category__bar">
                <span style={{ width: `${item.pct}%` }} />
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="bc-app-panel">
        <div className="bc-app-panel__head">
          <span>Movimientos recientes</span>
          <span>Junio</span>
        </div>
        <div className="bc-app-table">
          <div className="bc-app-table__row bc-app-table__row--head">
            <span>Concepto</span>
            <span>Rubro</span>
            <span>Monto</span>
          </div>
          {RECENT_EXPENSES.map((item) => (
            <div className="bc-app-table__row" key={item.concept}>
              <span>{item.concept}</span>
              <span>{item.category}</span>
              <strong>{item.amount}</strong>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

function EquipoView() {
  return (
    <div className="bc-app__content bc-app__content--equipo">
      <section className="bc-app-panel">
        <div className="bc-app-panel__head">
          <span>Equipo en obra</span>
          <span>24 activos</span>
        </div>
        <div className="bc-app-team">
          {TEAM.map((person) => (
            <div className="bc-app-team__row" key={person.name}>
              <span className="bc-avatar">{person.initials}</span>
              <div>
                <strong>{person.name}</strong>
                <span>{person.role}</span>
              </div>
              <span className="bc-chip bc-chip--soft">{person.status}</span>
              <strong className="bc-app-team__pay">{person.pay}</strong>
            </div>
          ))}
        </div>
      </section>

      <section className="bc-app-panel">
        <div className="bc-app-panel__head">
          <span>Pagos de la semana</span>
          <span>Semana 24</span>
        </div>
        <div className="bc-app-pay">
          <span className="bc-app-pay__label">Total programado</span>
          <strong>$18.400.000</strong>
          <div className="bc-app-pay__bar">
            <span style={{ width: "82%" }} />
          </div>
          <div className="bc-app-pay__row">
            <span>Pagado</span>
            <strong>$15.100.000</strong>
          </div>
          <div className="bc-app-pay__row">
            <span>Pendiente</span>
            <strong className="is-amber">$3.300.000</strong>
          </div>
          <div className="bc-app-pay__row">
            <span>Trabajadores</span>
            <strong>15 de 18</strong>
          </div>
        </div>
      </section>
    </div>
  );
}

export function SystemPreviewSection() {
  const [active, setActive] = useState<TabId>("resumen");
  const reduceMotion = useReducedMotion();
  const activeLabel = TABS.find((tab) => tab.id === active)?.label ?? "Resumen";

  const handleTabKeyDown = (
    event: KeyboardEvent<HTMLButtonElement>,
    index: number
  ) => {
    let nextIndex = index;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % TABS.length;
    else if (event.key === "ArrowLeft") nextIndex = (index - 1 + TABS.length) % TABS.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = TABS.length - 1;
    else return;

    event.preventDefault();
    const nextTab = TABS[nextIndex];
    setActive(nextTab.id);
    document.getElementById(`bc-tab-${nextTab.id}`)?.focus();
  };

  return (
    <section
      id="sistema"
      className="bc-section bc-preview"
      aria-labelledby="bc-preview-title"
    >
      <div className="bc-container">
        <div className="bc-section-head bc-section-head--split">
          <div>
            <p className="bc-label">
              <span className="bc-label__dot" />
              Vista del sistema
            </p>
            <h2 id="bc-preview-title" className="bc-h2">
              El control se ve así.
            </h2>
          </div>
          <p className="bc-lede">
            Un panel para revisar la obra completa: presupuesto, gastos, equipo y
            avance. Cambia de vista y mira cómo se conecta cada dato.
          </p>
        </div>

        <div className="bc-preview__tabs" role="tablist" aria-label="Vistas del panel de BuildControl">
          {TABS.map((tab, index) => (
            <button
              key={tab.id}
              id={`bc-tab-${tab.id}`}
              type="button"
              role="tab"
              aria-selected={active === tab.id}
              aria-controls={`bc-panel-${tab.id}`}
              tabIndex={active === tab.id ? 0 : -1}
              className={`bc-preview__tab${active === tab.id ? " is-active" : ""}`}
              onClick={() => setActive(tab.id)}
              onKeyDown={(event) => handleTabKeyDown(event, index)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={active}
            id={`bc-panel-${active}`}
            role="tabpanel"
            aria-labelledby={`bc-tab-${active}`}
            className="bc-preview__panel"
            initial={reduceMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: reduceMotion ? 0 : 0.16, ease: "easeOut" }}
          >
            <div
              className="bc-app"
              role="img"
              aria-label={`Vista ilustrativa del panel de BuildControl, pestaña ${activeLabel}. Cifras de ejemplo.`}
            >
              <div className="bc-app__chrome">
                <div className="bc-app__chrome-brand">
                  <BrandMark className="bc-app__mark" />
                  <span>BuildControl</span>
                  <span className="bc-app__sep">/</span>
                  <span>Panel de obra</span>
                </div>
                <span className="bc-demo-tag">Datos de ejemplo</span>
              </div>

              <div className="bc-app__body">
                <aside className="bc-app__sidebar">
                  <div className="bc-app__sidebar-head">
                    <span className="bc-app__sidebar-label">Obra activa</span>
                    <strong>Residencial Los Almendros</strong>
                    <span className="bc-app__sidebar-meta">Etapa: Estructura</span>
                  </div>
                  <nav className="bc-app__nav">
                    {SIDEBAR.map((item) => {
                      const Icon = item.icon;
                      return (
                        <div
                          className={`bc-app__nav-item${
                            item.label === "Resumen" ? " is-active" : ""
                          }`}
                          key={item.label}
                        >
                          <Icon aria-hidden="true" />
                          <span>{item.label}</span>
                        </div>
                      );
                    })}
                  </nav>
                  <div className="bc-app__user">
                    <span className="bc-avatar">AC</span>
                    <div>
                      <strong>Ana Castro</strong>
                      <span>Administradora</span>
                    </div>
                  </div>
                </aside>

                <div className="bc-app__main">
                  <header className="bc-app__header">
                    <div>
                      <span className="bc-app__eyebrow">Obra activa</span>
                      <h3>Residencial Los Almendros</h3>
                      <p>Actualizado hoy, 08:42 · 24 trabajadores</p>
                    </div>
                    <span className="bc-chip bc-chip--lime">En ejecución</span>
                  </header>

                  <div className="bc-app__kpis">
                    {KPIS.map((kpi) => (
                      <div className="bc-app-kpi" key={kpi.label}>
                        <span>{kpi.label}</span>
                        <strong>{kpi.value}</strong>
                        <small>{kpi.detail}</small>
                      </div>
                    ))}
                  </div>

                  {active === "resumen" && <ResumenView />}
                  {active === "gastos" && <GastosView />}
                  {active === "equipo" && <EquipoView />}
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        <p className="bc-preview__note">
          Vista ilustrativa del panel. Las cifras son datos de ejemplo.
        </p>
      </div>
    </section>
  );
}
