import { Activity, Package, ReceiptText, Users, Wallet } from "lucide-react";

const MONTHS = ["Ene", "Feb", "Mar", "Abr", "May", "Jun"];
const BUDGET = [62, 78, 54, 88, 71, 94];
const ACTUAL = [58, 82, 61, 96, 74, 88];

const EXPENSES = [
  { label: "Materiales", amount: "$48.200.000", pct: 48 },
  { label: "Mano de obra", amount: "$31.600.000", pct: 32 },
  { label: "Equipos", amount: "$12.400.000", pct: 12 },
  { label: "Otros", amount: "$6.200.000", pct: 8 },
];

const WORKERS = [
  { initials: "AT", name: "Ana Torres", role: "Maestra de obra", status: "Activo" },
  { initials: "CR", name: "Carlos Ríos", role: "Oficial de estructura", status: "Activo" },
  { initials: "LG", name: "Luis Gómez", role: "Ayudante", status: "Activo" },
  { initials: "MD", name: "Marta Díaz", role: "Acabados", status: "Asignada" },
];

const MATERIALS = [
  { name: "Cemento gris", qty: "420 bultos", status: "Recibido", tone: "ok" },
  { name: "Acero de refuerzo", qty: "12,5 t", status: "En tránsito", tone: "wait" },
  { name: "Bloque #5", qty: "8.400 und", status: "Recibido", tone: "ok" },
];

const STEPS = [
  { label: "Cimentación", detail: "Completado", state: "done" },
  { label: "Estructura", detail: "En curso · 68%", state: "current" },
  { label: "Acabados", detail: "Programado", state: "next" },
  { label: "Entrega", detail: "Programado", state: "next" },
];

export function FeaturesSection() {
  return (
    <section
      id="funcionalidades"
      className="bc-section bc-features"
      aria-labelledby="bc-features-title"
    >
      <div className="bc-container">
        <div className="bc-section-head">
          <p className="bc-label">
            <span className="bc-label__dot" />
            Funcionalidades
          </p>
          <h2 id="bc-features-title" className="bc-h2">
            Cinco frentes. Un solo control.
          </h2>
          <p className="bc-lede">
            Controla el dinero, la gente y el avance sin saltar entre herramientas.
            Cada registro alimenta la misma lectura de obra.
          </p>
        </div>

        <div className="bc-features__grid">
          <article className="bc-feature bc-feature--7">
            <div className="bc-feature__head">
              <Wallet className="bc-feature__icon" aria-hidden="true" />
              <h3>Control financiero</h3>
            </div>
            <p>
              Presupuesto, ingreso y gasto en la misma línea. Mira cuánto queda
              antes de que sea tarde y compara el avance financiero contra el
              cronograma.
            </p>
            <div className="bc-ui bc-budget-chart" aria-hidden="true">
              <div className="bc-ui__head">
                <span>Presupuesto vs. ejecutado</span>
                <span>Últimos 6 meses</span>
              </div>
              <div className="bc-budget-chart__plot">
                {MONTHS.map((month, index) => (
                  <div className="bc-budget-chart__group" key={month}>
                    <div className="bc-budget-chart__bars">
                      <span
                        className="bc-budget-chart__bar bc-budget-chart__bar--plan"
                        style={{ height: `${BUDGET[index]}%` }}
                      />
                      <span
                        className={`bc-budget-chart__bar bc-budget-chart__bar--actual${
                          ACTUAL[index] > BUDGET[index] ? " is-over" : ""
                        }`}
                        style={{ height: `${ACTUAL[index]}%` }}
                      />
                    </div>
                    <span className="bc-budget-chart__month">{month}</span>
                  </div>
                ))}
              </div>
              <div className="bc-ui__legend">
                <span>
                  <i className="bc-swatch bc-swatch--steel" />
                  Presupuesto
                </span>
                <span>
                  <i className="bc-swatch bc-swatch--lime" />
                  Ejecutado
                </span>
                <span className="bc-ui__note">Datos de ejemplo</span>
              </div>
            </div>
          </article>

          <article className="bc-feature bc-feature--5">
            <div className="bc-feature__head">
              <ReceiptText className="bc-feature__icon" aria-hidden="true" />
              <h3>Gastos</h3>
            </div>
            <p>
              Registra cada compra, clasifícala por rubro y detecta desviaciones
              antes de que se acumulen en el cierre.
            </p>
            <div className="bc-ui bc-expense-list" aria-hidden="true">
              <div className="bc-ui__head">
                <span>Gastos por rubro</span>
                <span>$98.400.000</span>
              </div>
              {EXPENSES.map((item) => (
                <div className="bc-expense-row" key={item.label}>
                  <div className="bc-expense-row__top">
                    <span>{item.label}</span>
                    <strong>{item.amount}</strong>
                  </div>
                  <div className="bc-expense-row__bar">
                    <span style={{ width: `${item.pct}%` }} />
                  </div>
                </div>
              ))}
              <span className="bc-ui__note">Datos de ejemplo</span>
            </div>
          </article>

          <article className="bc-feature bc-feature--5">
            <div className="bc-feature__head">
              <Users className="bc-feature__icon" aria-hidden="true" />
              <h3>Trabajadores</h3>
            </div>
            <p>
              Organiza al equipo, sus tarifas, asignaciones y pagos. Cada persona
              sabe qué le corresponde y cada pago queda registrado.
            </p>
            <div className="bc-ui bc-roster" aria-hidden="true">
              <div className="bc-ui__head">
                <span>Equipo en obra</span>
                <span>24 activos</span>
              </div>
              {WORKERS.map((worker) => (
                <div className="bc-roster-row" key={worker.name}>
                  <span className="bc-avatar">{worker.initials}</span>
                  <div className="bc-roster-row__copy">
                    <strong>{worker.name}</strong>
                    <span>{worker.role}</span>
                  </div>
                  <span className="bc-chip bc-chip--soft">{worker.status}</span>
                </div>
              ))}
              <span className="bc-ui__note">Datos de ejemplo</span>
            </div>
          </article>

          <article className="bc-feature bc-feature--7">
            <div className="bc-feature__head">
              <Package className="bc-feature__icon" aria-hidden="true" />
              <h3>Materiales</h3>
            </div>
            <p>
              Controla entradas, cantidades y estado de los materiales. Relaciona
              cada movimiento con su proveedor y su costo real.
            </p>
            <div className="bc-ui bc-materials" aria-hidden="true">
              <div className="bc-ui__head">
                <span>Movimientos recientes</span>
                <span>3 de 18</span>
              </div>
              <div className="bc-materials__row bc-materials__row--head">
                <span>Material</span>
                <span>Cantidad</span>
                <span>Estado</span>
              </div>
              {MATERIALS.map((item) => (
                <div className="bc-materials__row" key={item.name}>
                  <span>{item.name}</span>
                  <span>{item.qty}</span>
                  <span
                    className={`bc-chip ${
                      item.tone === "ok" ? "bc-chip--lime" : "bc-chip--amber"
                    }`}
                  >
                    {item.status}
                  </span>
                </div>
              ))}
              <span className="bc-ui__note">Datos de ejemplo</span>
            </div>
          </article>

          <article className="bc-feature bc-feature--12">
            <div className="bc-feature__split">
              <div className="bc-feature__copy">
                <div className="bc-feature__head">
                  <Activity className="bc-feature__icon" aria-hidden="true" />
                  <h3>Seguimiento de obra</h3>
                </div>
                <p>
                  Compara el avance real contra el cronograma, revisa la etapa en
                  curso y anticipa retrasos con el dato del día.
                </p>
              </div>
              <div className="bc-ui bc-timeline" aria-hidden="true">
                <div className="bc-timeline__head">
                  <div>
                    <span>Avance de obra</span>
                    <strong>68%</strong>
                  </div>
                  <span className="bc-chip bc-chip--lime">Estructura</span>
                </div>
                <div className="bc-timeline__bar">
                  <span style={{ width: "68%" }} />
                </div>
                <div className="bc-timeline__steps">
                  {STEPS.map((step) => (
                    <div
                      className={`bc-timeline__step bc-timeline__step--${step.state}`}
                      key={step.label}
                    >
                      <span className="bc-timeline__dot" />
                      <strong>{step.label}</strong>
                      <span>{step.detail}</span>
                    </div>
                  ))}
                </div>
                <span className="bc-ui__note">Datos de ejemplo</span>
              </div>
            </div>
          </article>
        </div>

        <p className="bc-features__footnote">
          Las cifras de estas vistas son datos de ejemplo, no resultados de una
          obra real.
        </p>
      </div>
    </section>
  );
}
