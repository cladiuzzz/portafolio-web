export type Specialty = "Eléctrica" | "Mecánica" | "Instrumentación" | "Civil";
export type Priority = "Crítica" | "Alta" | "Media" | "Baja";
export type OrderStatus = "Cerrada" | "En Proceso" | "Backlog";

export interface WorkOrderRow {
  id_ot: string;
  fecha: string; // YYYY-MM-DD
  area: string;
  especialidad: Specialty;
  prioridad: Priority;
  estado: OrderStatus;
  causa_raiz: string;
  hh_planificadas: number;
  hh_reales: number;
  tiempo_respuesta_horas: number;
  cumple_sla: number; // 1 = Cumple, 0 = Incumple
}

export interface OpsFilters {
  especialidad: "Todas" | Specialty;
  prioridad: "Todas" | Priority;
  estado: "Todos" | OrderStatus;
}

export interface KpiSummary {
  totalOts: number;
  slaCompliancePct: number;
  avgResponseHours: number;
  activeBacklog: number;
  criticalBacklog: number;
  backlogPct: number;
  hhPlanTotal: number;
  hhRealTotal: number;
  hhEfficiencyPct: number;
}

export interface ParetoRow {
  causa_raiz: string;
  cantidad: number;
  porcentaje: number;
  acumulado: number;
  hh_perdidas: number;
}

export interface MonthlyTrendRow {
  mes: string;
  cerradas: number;
  en_proceso: number;
  backlog: number;
  sla_pct: number;
}

export interface SpecialtyHHRow {
  especialidad: string;
  hh_planificadas: number;
  hh_reales: number;
  total_ots: number;
  eficiencia_pct: number;
}

export interface DashboardSnapshot {
  kpis: KpiSummary;
  pareto: ParetoRow[];
  monthlyTrend: MonthlyTrendRow[];
  specialtyHH: SpecialtyHHRow[];
  executedSql: string;
  elapsedMs: number;
}

export interface SqlQueryResult {
  columns: string[];
  rows: Record<string, string | number>[];
  elapsedMs: number;
  sql: string;
  error?: string;
}

export const SPECIALTIES: Specialty[] = [
  "Eléctrica",
  "Mecánica",
  "Instrumentación",
  "Civil",
];

export const PRIORITIES: Priority[] = ["Crítica", "Alta", "Media", "Baja"];

export const STATUSES: OrderStatus[] = ["Cerrada", "En Proceso", "Backlog"];

const AREAS = [
  "Planta Procesos",
  "Compresión & Gas",
  "Subestación Eléctrica",
  "Instalaciones Auxiliares",
  "Servicios Generales",
  "Almacén & Logística",
];

// Ponderación Pareto 80/20 para causas raíz de demora o desvío
const WEIGHTED_ROOT_CAUSES: { cause: string; weight: number }[] = [
  { cause: "Falta de repuestos", weight: 34 },
  { cause: "Emergencia operativa", weight: 25 },
  { cause: "Permiso LOTO / Seguridad", weight: 19 },
  { cause: "Ventana operativa", weight: 10 },
  { cause: "Falla recurrente equipo", weight: 7 },
  { cause: "Interferencia de área", weight: 5 },
];

const SLA_TARGET_HOURS: Record<Priority, number> = {
  Crítica: 6,
  Alta: 18,
  Media: 42,
  Baja: 72,
};

function createSeededRandom(seed: number) {
  let state = seed >>> 0;
  return () => {
    state = (1664525 * state + 1013904223) >>> 0;
    return state / 4294967296;
  };
}

function pickWeighted<T>(
  rand: () => number,
  items: { value: T; weight: number }[],
): T {
  const total = items.reduce((sum, item) => sum + item.weight, 0);
  let threshold = rand() * total;
  for (const item of items) {
    threshold -= item.weight;
    if (threshold <= 0) return item.value;
  }
  return items[items.length - 1].value;
}

function pad2(n: number): string {
  return String(n).padStart(2, "0");
}

function round1(n: number): number {
  return Math.round(n * 10) / 10;
}

/**
 * Genera 5,000 Órdenes de Trabajo industriales realistas (12 meses: Dic 2025 – Nov 2026)
 * con distribución Pareto 80/20 de causas raíz y variabilidad por especialidad/prioridad.
 */
export function generateSyntheticWorkOrders(count = 5000): WorkOrderRow[] {
  const rand = createSeededRandom(20261209);
  const rows: WorkOrderRow[] = [];

  const months = [
    { year: 2025, month: 12, days: 31, backlogBias: 0.2 },
    { year: 2026, month: 1, days: 31, backlogBias: 0.19 },
    { year: 2026, month: 2, days: 28, backlogBias: 0.17 },
    { year: 2026, month: 3, days: 31, backlogBias: 0.16 },
    { year: 2026, month: 4, days: 30, backlogBias: 0.15 },
    { year: 2026, month: 5, days: 31, backlogBias: 0.18 },
    { year: 2026, month: 6, days: 30, backlogBias: 0.14 },
    { year: 2026, month: 7, days: 31, backlogBias: 0.13 },
    { year: 2026, month: 8, days: 31, backlogBias: 0.12 },
    { year: 2026, month: 9, days: 30, backlogBias: 0.11 },
    { year: 2026, month: 10, days: 31, backlogBias: 0.14 },
    { year: 2026, month: 11, days: 30, backlogBias: 0.16 },
  ];

  const weightedSpecialties: { value: Specialty; weight: number }[] = [
    { value: "Mecánica", weight: 35 },
    { value: "Eléctrica", weight: 29 },
    { value: "Instrumentación", weight: 21 },
    { value: "Civil", weight: 15 },
  ];

  const weightedPriorities: { value: Priority; weight: number }[] = [
    { value: "Crítica", weight: 14 },
    { value: "Alta", weight: 28 },
    { value: "Media", weight: 38 },
    { value: "Baja", weight: 20 },
  ];

  const weightedCauses = WEIGHTED_ROOT_CAUSES.map((item) => ({
    value: item.cause,
    weight: item.weight,
  }));

  for (let i = 0; i < count; i++) {
    const m = months[Math.floor(rand() * months.length)];
    const day = 1 + Math.floor(rand() * m.days);
    const fecha = `${m.year}-${pad2(m.month)}-${pad2(day)}`;

    const area = AREAS[Math.floor(rand() * AREAS.length)];
    const especialidad = pickWeighted(rand, weightedSpecialties);
    const prioridad = pickWeighted(rand, weightedPriorities);

    // Probabilidad de estado depende del mes y la prioridad
    const statusRoll = rand();
    const backlogProb =
      m.backlogBias +
      (prioridad === "Crítica" ? 0.03 : prioridad === "Baja" ? 0.05 : 0);
    const inProgressProb = m.month >= 10 && m.year === 2026 ? 0.18 : 0.09;

    let estado: OrderStatus;
    if (statusRoll < backlogProb) {
      estado = "Backlog";
    } else if (statusRoll < backlogProb + inProgressProb) {
      estado = "En Proceso";
    } else {
      estado = "Cerrada";
    }

    // Horas planificadas según especialidad y prioridad
    const baseHoursBySpec: Record<Specialty, number> = {
      Mecánica: 6.5,
      Eléctrica: 5.2,
      Instrumentación: 4.4,
      Civil: 8.0,
    };
    const priorityFactor: Record<Priority, number> = {
      Crítica: 1.35,
      Alta: 1.15,
      Media: 1.0,
      Baja: 0.8,
    };

    const hhPlan = round1(
      Math.max(
        1.5,
        baseHoursBySpec[especialidad] *
          priorityFactor[prioridad] *
          (0.65 + rand() * 0.8),
      ),
    );

    const hasDelay = estado !== "Cerrada" || rand() < 0.24;
    const causa_raiz = hasDelay
      ? pickWeighted(rand, weightedCauses)
      : "Sin desvío";

    const varianceFactor = hasDelay
      ? 1.04 + rand() * 0.34
      : 0.84 + rand() * 0.24;
    const hhReales =
      estado === "Backlog"
        ? round1(hhPlan * (0.15 + rand() * 0.35))
        : round1(Math.max(1.0, hhPlan * varianceFactor));

    const slaTarget = SLA_TARGET_HOURS[prioridad];
    const responseMultiplier =
      estado === "Backlog"
        ? 1.1 + rand() * 0.9
        : hasDelay
          ? 0.85 + rand() * 0.65
          : 0.25 + rand() * 0.68;

    const tiempoRespuesta = round1(
      Math.max(0.5, slaTarget * responseMultiplier),
    );
    const cumpleSla =
      estado !== "Backlog" && tiempoRespuesta <= slaTarget ? 1 : 0;

    rows.push({
      id_ot: `OT-2026-${String(i + 1).padStart(5, "0")}`,
      fecha,
      area,
      especialidad,
      prioridad,
      estado,
      causa_raiz,
      hh_planificadas: hhPlan,
      hh_reales: hhReales,
      tiempo_respuesta_horas: tiempoRespuesta,
      cumple_sla: cumpleSla,
    });
  }

  return rows;
}

function normalizeHeader(header: string): string {
  return header
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "");
}

function getValueByAliases(
  normalizedRow: Record<string, unknown>,
  aliases: string[],
): unknown {
  for (const alias of aliases) {
    if (
      alias in normalizedRow &&
      normalizedRow[alias] !== undefined &&
      normalizedRow[alias] !== ""
    ) {
      return normalizedRow[alias];
    }
  }
  return undefined;
}

function normalizeSpecialty(val: unknown): Specialty {
  const s = normalizeHeader(String(val ?? ""));
  if (s.includes("electr")) return "Eléctrica";
  if (s.includes("mecan") || s.includes("hvac") || s.includes("solda"))
    return "Mecánica";
  if (s.includes("instr") || s.includes("auto") || s.includes("control"))
    return "Instrumentación";
  if (s.includes("civil") || s.includes("alban") || s.includes("obra"))
    return "Civil";
  return "Mecánica";
}

function normalizePriority(val: unknown): Priority {
  const s = normalizeHeader(String(val ?? ""));
  if (s.includes("crit") || s.includes("emerg") || s === "1") return "Crítica";
  if (s.includes("alta") || s.includes("high") || s === "2") return "Alta";
  if (s.includes("baja") || s.includes("low") || s === "4") return "Baja";
  return "Media";
}

function normalizeStatus(val: unknown): OrderStatus {
  const s = normalizeHeader(String(val ?? ""));
  if (
    s.includes("cerr") ||
    s.includes("term") ||
    s.includes("ejec") ||
    s.includes("compl") ||
    s.includes("closed")
  ) {
    return "Cerrada";
  }
  if (s.includes("proc") || s.includes("curso") || s.includes("prog")) {
    return "En Proceso";
  }
  return "Backlog";
}

function normalizeDate(val: unknown, fallbackIndex: number): string {
  if (typeof val === "number" && val > 20000 && val < 80000) {
    // Excel serial date
    const utcDays = Math.floor(val - 25569);
    const d = new Date(utcDays * 86400 * 1000);
    if (!Number.isNaN(d.getTime())) {
      return `${d.getUTCFullYear()}-${pad2(d.getUTCMonth() + 1)}-${pad2(d.getUTCDate())}`;
    }
  }

  const raw = String(val ?? "").trim();
  const isoMatch = raw.match(/^(\d{4})[-/](\d{1,2})[-/](\d{1,2})/);
  if (isoMatch) {
    return `${isoMatch[1]}-${pad2(Number(isoMatch[2]))}-${pad2(Number(isoMatch[3]))}`;
  }
  const latamMatch = raw.match(/^(\d{1,2})[-/](\d{1,2})[-/](\d{4})/);
  if (latamMatch) {
    return `${latamMatch[3]}-${pad2(Number(latamMatch[2]))}-${pad2(Number(latamMatch[1]))}`;
  }
  const month = (fallbackIndex % 12) + 1;
  return `2026-${pad2(month)}-15`;
}

function toSafeNumber(val: unknown, fallback: number): number {
  if (typeof val === "number" && Number.isFinite(val)) return round1(val);
  const cleaned = String(val ?? "")
    .replace(",", ".")
    .replace(/[^0-9.-]/g, "");
  const parsed = Number(cleaned);
  return Number.isFinite(parsed) && parsed >= 0 ? round1(parsed) : fallback;
}

function normalizeSla(
  val: unknown,
  estado: OrderStatus,
  prioridad: Priority,
  responseHours: number,
): number {
  if (val !== undefined && val !== null && String(val).trim() !== "") {
    const s = normalizeHeader(String(val));
    if (["1", "si", "yes", "true", "cumple", "ok"].includes(s)) return 1;
    if (["0", "no", "false", "incumple", "vencido"].includes(s)) return 0;
  }
  return estado !== "Backlog" && responseHours <= SLA_TARGET_HOURS[prioridad]
    ? 1
    : 0;
}

/**
 * Mapea columnas flexibles desde cualquier CSV o Excel (.xlsx) subido por el usuario.
 */
export function parseUploadedRows(rawRows: Record<string, unknown>[]): {
  rows: WorkOrderRow[];
  warnings: string[];
} {
  const warnings: string[] = [];
  if (!rawRows.length) {
    return {
      rows: [],
      warnings: ["El archivo no contiene filas de datos válidas."],
    };
  }

  const mapped: WorkOrderRow[] = rawRows.slice(0, 25000).map((raw, idx) => {
    const norm: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(raw)) {
      norm[normalizeHeader(k)] = v;
    }

    const idOt = String(
      getValueByAliases(norm, [
        "id_ot",
        "ot",
        "numero_ot",
        "codigo_ot",
        "codigo_ticket",
        "id",
      ]) ?? `OT-IMP-${String(idx + 1).padStart(5, "0")}`,
    ).trim();

    const fecha = normalizeDate(
      getValueByAliases(norm, [
        "fecha",
        "fecha_reporte",
        "fecha_programada",
        "date",
      ]),
      idx,
    );

    const area = String(
      getValueByAliases(norm, [
        "area",
        "sector",
        "ubicacion",
        "planta",
        "campamento",
      ]) ?? "Planta Procesos",
    ).trim();

    const especialidad = normalizeSpecialty(
      getValueByAliases(norm, ["especialidad", "disciplina", "specialty"]),
    );

    const prioridad = normalizePriority(
      getValueByAliases(norm, ["prioridad", "criticidad", "priority"]),
    );

    const estado = normalizeStatus(
      getValueByAliases(norm, ["estado", "estatus", "estado_final", "status"]),
    );

    const causaRaw = getValueByAliases(norm, [
      "causa_raiz",
      "causa_desvio",
      "causa",
      "motivo",
      "root_cause",
    ]);
    const causa_raiz =
      causaRaw && String(causaRaw).trim() !== ""
        ? String(causaRaw).trim()
        : estado === "Cerrada"
          ? "Sin desvío"
          : "Falta de repuestos";

    const hhPlan = toSafeNumber(
      getValueByAliases(norm, [
        "hh_planificadas",
        "hh_plan",
        "horas_estimadas",
        "hh_totales",
        "hh",
      ]),
      4.5,
    );

    const hhReales = toSafeNumber(
      getValueByAliases(norm, ["hh_reales", "hh_efectivo", "hh_real"]),
      hhPlan,
    );

    const tiempoRespuesta = toSafeNumber(
      getValueByAliases(norm, [
        "tiempo_respuesta_horas",
        "tiempo_respuesta",
        "mttr",
        "horas_respuesta",
      ]),
      12.0,
    );

    const cumpleSla = normalizeSla(
      getValueByAliases(norm, ["cumple_sla", "sla", "sla_ok"]),
      estado,
      prioridad,
      tiempoRespuesta,
    );

    return {
      id_ot: idOt || `OT-IMP-${String(idx + 1).padStart(5, "0")}`,
      fecha,
      area: area || "Planta Procesos",
      especialidad,
      prioridad,
      estado,
      causa_raiz,
      hh_planificadas: hhPlan,
      hh_reales: hhReales,
      tiempo_respuesta_horas: tiempoRespuesta,
      cumple_sla: cumpleSla,
    };
  });

  if (rawRows.length > 25000) {
    warnings.push(
      "Se procesaron las primeras 25,000 filas para mantener latencia instantánea en navegador.",
    );
  }

  return { rows: mapped, warnings };
}

export function buildTemplateCsv(): string {
  const header = [
    "id_ot",
    "fecha",
    "area",
    "especialidad",
    "prioridad",
    "estado",
    "causa_raiz",
    "hh_planificadas",
    "hh_reales",
    "tiempo_respuesta_horas",
    "cumple_sla",
  ].join(",");

  const sample = generateSyntheticWorkOrders(25).map((r) =>
    [
      r.id_ot,
      r.fecha,
      `"${r.area}"`,
      r.especialidad,
      r.prioridad,
      r.estado,
      `"${r.causa_raiz}"`,
      r.hh_planificadas,
      r.hh_reales,
      r.tiempo_respuesta_horas,
      r.cumple_sla,
    ].join(","),
  );

  return "\uFEFF" + [header, ...sample].join("\n");
}

export function rowsToCsvString(rows: WorkOrderRow[]): string {
  const header =
    "id_ot,fecha,area,especialidad,prioridad,estado,causa_raiz,hh_planificadas,hh_reales,tiempo_respuesta_horas,cumple_sla";
  const lines = rows.map((r) => {
    const safeArea = r.area.replace(/"/g, '""');
    const safeCause = r.causa_raiz.replace(/"/g, '""');
    return `"${r.id_ot}",${r.fecha},"${safeArea}","${r.especialidad}","${r.prioridad}","${r.estado}","${safeCause}",${r.hh_planificadas},${r.hh_reales},${r.tiempo_respuesta_horas},${r.cumple_sla}`;
  });
  return [header, ...lines].join("\n");
}
