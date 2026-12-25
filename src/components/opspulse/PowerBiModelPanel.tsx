"use client";

import { useState } from "react";
import { Icon } from "@/components/Icons";

interface DaxMeasure {
  id: string;
  name: string;
  tag: string;
  code: string;
}

const DAX_MEASURES: DaxMeasure[] = [
  {
    id: "sla-pct",
    name: "% Cumplimiento SLA",
    tag: "KPI SLA",
    code: `% Cumplimiento SLA =
DIVIDE(
    CALCULATE( COUNTROWS( Fact_OrdenesTrabajo ), Fact_OrdenesTrabajo[cumple_sla] = 1 ),
    COUNTROWS( Fact_OrdenesTrabajo ),
    0
)`,
  },
  {
    id: "backlog-activo",
    name: "Backlog Activo & Crítico",
    tag: "BACKLOG",
    code: `Backlog Activo =
CALCULATE(
    COUNTROWS( Fact_OrdenesTrabajo ),
    Fact_OrdenesTrabajo[estado] = "Backlog"
)

Backlog Crítico =
CALCULATE( [Backlog Activo], Fact_OrdenesTrabajo[prioridad] = "Crítica" )`,
  },
  {
    id: "eficiencia-hh",
    name: "Eficiencia de Horas Hombre (HH)",
    tag: "CAPACIDAD",
    code: `Eficiencia HH % =
VAR _Plan = SUM( Fact_OrdenesTrabajo[hh_planificadas] )
VAR _Real = SUM( Fact_OrdenesTrabajo[hh_reales] )
RETURN
    DIVIDE( _Plan, _Real, 0 )`,
  },
  {
    id: "pareto-acumulado",
    name: "Pareto 80/20 (% Acumulado Causas Raíz)",
    tag: "PARETO DAX",
    code: `Pareto Causas % =
VAR _Actual = [Total Desvíos]
VAR _Total = CALCULATE( [Total Desvíos], ALLSELECTED( Dim_CausaRaiz[causa_raiz] ) )
VAR _Acum =
    SUMX(
        FILTER(
            ALLSELECTED( Dim_CausaRaiz[causa_raiz] ),
            [Total Desvíos] >= _Actual
        ),
        [Total Desvíos]
    )
RETURN
    DIVIDE( _Acum, _Total, 0 )`,
  },
];

export function PowerBiModelPanel() {
  const [open, setOpen] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (measure: DaxMeasure) => {
    try {
      await navigator.clipboard.writeText(measure.code);
      setCopiedId(measure.id);
      setTimeout(() => setCopiedId((curr) => (curr === measure.id ? null : curr)), 2000);
    } catch {
      // Ignore clipboard errors in restricted contexts
    }
  };

  return (
    <section className="min-w-0 rounded-md bg-surface-container-low border border-outline-variant overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="w-full px-gutter-lg py-gutter-md flex items-center justify-between gap-gutter-md bg-surface-container hover:bg-surface-container-high transition-colors duration-state-change ease-state-change text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
      >
        <div className="flex items-center gap-gutter-sm min-w-0">
          <Icon name="database" className="w-5 h-5 text-secondary" />
          <div className="flex flex-col min-w-0">
            <span className="font-headline text-title-md text-on-surface">
              Modelo Estrella &amp; Medidas DAX (Power BI / TMDL)
            </span>
            <span className="font-body text-body-sm text-on-surface-variant">
              Arquitectura dimensional lista para conectar este mismo dataset a
              Power BI Service con medidas DAX de producción.
            </span>
          </div>
        </div>

        <span className="px-3 py-1 rounded-sm bg-surface-container-lowest border border-outline-variant font-label text-label-md text-secondary shrink-0">
          {open ? "Ocultar DAX" : "Ver Modelo & DAX"}
        </span>
      </button>

      {open && (
        <div className="p-gutter-lg border-t border-outline-variant flex flex-col gap-gutter-lg">
          {/* Diagrama visual del Modelo Estrella */}
          <div className="flex flex-col gap-gutter-sm">
            <span className="font-label text-label-sm text-secondary">
              ESQUEMA DIMENSIONAL (STAR SCHEMA · CARDINALIDAD 1:*)
            </span>
            <div className="rounded bg-surface-container-lowest border border-outline-variant p-gutter-md overflow-x-auto">
              <svg
                viewBox="0 0 820 230"
                className="w-full min-w-[620px] h-auto"
                role="img"
                aria-label="Diagrama de Modelo Estrella Power BI: Fact_OrdenesTrabajo conectado a Dim_Fecha, Dim_Area, Dim_Especialidad y Dim_CausaRaiz"
              >
                {/* Lines 1:* */}
                <path
                  d="M196 58 H292 V98 H312 M196 172 H292 V132 H312 M508 98 H528 V58 H624 M508 132 H528 V172 H624"
                  stroke="#424754"
                  strokeWidth="2"
                  fill="none"
                />
                <circle cx="312" cy="98" r="4" fill="#4EDEA3" />
                <circle cx="312" cy="132" r="4" fill="#4EDEA3" />
                <circle cx="508" cy="98" r="4" fill="#4EDEA3" />
                <circle cx="508" cy="132" r="4" fill="#4EDEA3" />

                {/* Dim_Fecha */}
                <rect
                  x="16"
                  y="20"
                  width="180"
                  height="76"
                  rx="8"
                  fill="#131B2E"
                  stroke="#4D8EFF"
                />
                <text
                  x="28"
                  y="42"
                  fill="#ADC6FF"
                  fontFamily="monospace"
                  fontSize="11"
                  fontWeight="700"
                >
                  Dim_Fecha (1)
                </text>
                <text
                  x="28"
                  y="62"
                  fill="#C2C6D6"
                  fontFamily="monospace"
                  fontSize="10.5"
                >
                  fecha_key · año · mes
                </text>
                <text
                  x="28"
                  y="80"
                  fill="#8C909F"
                  fontFamily="monospace"
                  fontSize="10.5"
                >
                  semana_gestion · trimestre
                </text>

                {/* Dim_Area */}
                <rect
                  x="16"
                  y="134"
                  width="180"
                  height="76"
                  rx="8"
                  fill="#131B2E"
                  stroke="#4D8EFF"
                />
                <text
                  x="28"
                  y="156"
                  fill="#ADC6FF"
                  fontFamily="monospace"
                  fontSize="11"
                  fontWeight="700"
                >
                  Dim_Area (1)
                </text>
                <text
                  x="28"
                  y="176"
                  fill="#C2C6D6"
                  fontFamily="monospace"
                  fontSize="10.5"
                >
                  area_key · area
                </text>
                <text
                  x="28"
                  y="194"
                  fill="#8C909F"
                  fontFamily="monospace"
                  fontSize="10.5"
                >
                  criticidad_zona · responsable
                </text>

                {/* Fact_OrdenesTrabajo (Center) */}
                <rect
                  x="312"
                  y="32"
                  width="196"
                  height="166"
                  rx="10"
                  fill="#171F33"
                  stroke="#4EDEA3"
                  strokeWidth="1.8"
                />
                <text
                  x="326"
                  y="56"
                  fill="#4EDEA3"
                  fontFamily="monospace"
                  fontSize="11.5"
                  fontWeight="700"
                >
                  Fact_OrdenesTrabajo (*)
                </text>
                <line x1="312" y1="68" x2="508" y2="68" stroke="#424754" />
                <text
                  x="326"
                  y="88"
                  fill="#DAE2FD"
                  fontFamily="monospace"
                  fontSize="10.5"
                >
                  PK id_ot · FK fecha/area
                </text>
                <text
                  x="326"
                  y="108"
                  fill="#DAE2FD"
                  fontFamily="monospace"
                  fontSize="10.5"
                >
                  FK especialidad · causa
                </text>
                <text
                  x="326"
                  y="128"
                  fill="#ADC6FF"
                  fontFamily="monospace"
                  fontSize="10.5"
                >
                  hh_planificadas · hh_reales
                </text>
                <text
                  x="326"
                  y="148"
                  fill="#ADC6FF"
                  fontFamily="monospace"
                  fontSize="10.5"
                >
                  tiempo_respuesta_horas
                </text>
                <text
                  x="326"
                  y="168"
                  fill="#4EDEA3"
                  fontFamily="monospace"
                  fontSize="10.5"
                >
                  prioridad · estado · cumple_sla
                </text>

                {/* Dim_Especialidad */}
                <rect
                  x="624"
                  y="20"
                  width="180"
                  height="76"
                  rx="8"
                  fill="#131B2E"
                  stroke="#4D8EFF"
                />
                <text
                  x="636"
                  y="42"
                  fill="#ADC6FF"
                  fontFamily="monospace"
                  fontSize="11"
                  fontWeight="700"
                >
                  Dim_Especialidad (1)
                </text>
                <text
                  x="636"
                  y="62"
                  fill="#C2C6D6"
                  fontFamily="monospace"
                  fontSize="10.5"
                >
                  esp_key · especialidad
                </text>
                <text
                  x="636"
                  y="80"
                  fill="#8C909F"
                  fontFamily="monospace"
                  fontSize="10.5"
                >
                  tarifa_hh · cuadrilla_base
                </text>

                {/* Dim_CausaRaiz */}
                <rect
                  x="624"
                  y="134"
                  width="180"
                  height="76"
                  rx="8"
                  fill="#131B2E"
                  stroke="#4D8EFF"
                />
                <text
                  x="636"
                  y="156"
                  fill="#ADC6FF"
                  fontFamily="monospace"
                  fontSize="11"
                  fontWeight="700"
                >
                  Dim_CausaRaiz (1)
                </text>
                <text
                  x="636"
                  y="176"
                  fill="#C2C6D6"
                  fontFamily="monospace"
                  fontSize="10.5"
                >
                  causa_key · causa_raiz
                </text>
                <text
                  x="636"
                  y="194"
                  fill="#8C909F"
                  fontFamily="monospace"
                  fontSize="10.5"
                >
                  categoria_desvio · es_critica
                </text>
              </svg>
            </div>
          </div>

          {/* 4 Medidas DAX copiables */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-gutter-md">
            {DAX_MEASURES.map((measure) => (
              <article
                key={measure.id}
                className="rounded bg-surface-container-lowest border border-outline-variant overflow-hidden flex flex-col"
              >
                <header className="px-gutter-md py-2.5 bg-surface-container border-b border-outline-variant flex items-center justify-between gap-gutter-sm">
                  <div className="flex items-center gap-gutter-xs min-w-0">
                    <span className="font-label text-label-sm text-secondary">
                      {measure.tag}
                    </span>
                    <span className="font-headline text-title-md text-on-surface truncate">
                      {measure.name}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => void handleCopy(measure)}
                    className="px-2.5 py-1 rounded-sm bg-surface-container-high border border-outline-variant hover:border-primary font-label text-label-sm text-primary shrink-0 transition-colors duration-state-change ease-state-change"
                  >
                    {copiedId === measure.id ? "Copiado ✓" : "Copiar DAX"}
                  </button>
                </header>
                <pre className="p-gutter-md overflow-x-auto font-label text-label-sm text-on-surface leading-relaxed">
                  {measure.code}
                </pre>
              </article>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
