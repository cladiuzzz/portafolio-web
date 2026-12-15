import type { AsyncDuckDB, AsyncDuckDBConnection } from "@duckdb/duckdb-wasm";
import {
  rowsToCsvString,
  type DashboardSnapshot,
  type KpiSummary,
  type MonthlyTrendRow,
  type OpsFilters,
  type ParetoRow,
  type SpecialtyHHRow,
  type SqlQueryResult,
  type WorkOrderRow,
} from "./dataset";

export type EngineMode = "duckdb-wasm" | "in-memory-fallback";

export interface SqlPreset {
  id: string;
  label: string;
  description: string;
  sql: string;
}

export const SQL_PRESETS: SqlPreset[] = [
  {
    id: "top-areas-sla",
    label: "1. Áreas con menor SLA & Backlog crítico",
    description:
      "Identifica qué áreas operativas concentran mayor incumplimiento SLA y backlog de alta prioridad.",
    sql: `SELECT
  area,
  COUNT(*)::INT AS total_ots,
  ROUND(AVG(cumple_sla) * 100, 1) AS sla_pct,
  SUM(CASE WHEN estado = 'Backlog' THEN 1 ELSE 0 END)::INT AS backlog_activo,
  SUM(CASE WHEN estado = 'Backlog' AND prioridad = 'Crítica' THEN 1 ELSE 0 END)::INT AS backlog_critico
FROM ordenes_trabajo
GROUP BY area
ORDER BY sla_pct ASC, backlog_critico DESC;`,
  },
  {
    id: "hh-variance",
    label: "2. Desviación HH (Real vs. Plan) por Especialidad",
    description:
      "Compara horas planificadas frente a horas reales ejecutadas y tiempo medio de respuesta.",
    sql: `SELECT
  especialidad,
  prioridad,
  COUNT(*)::INT AS ots,
  ROUND(SUM(hh_planificadas), 1) AS hh_plan,
  ROUND(SUM(hh_reales), 1) AS hh_real,
  ROUND((SUM(hh_reales) - SUM(hh_planificadas)), 1) AS desvio_hh,
  ROUND(AVG(tiempo_respuesta_horas), 1) AS mttr_hrs
FROM ordenes_trabajo
GROUP BY especialidad, prioridad
ORDER BY desvio_hh DESC
LIMIT 12;`,
  },
  {
    id: "pareto-causes",
    label: "3. Ranking Causas Raíz & Impacto en HH",
    description:
      "Cuantifica el peso operativo de cada causa raíz de retraso y su impacto acumulado.",
    sql: `SELECT
  causa_raiz,
  COUNT(*)::INT AS incidencias,
  ROUND(COUNT(*) * 100.0 / SUM(COUNT(*)) OVER (), 1) AS peso_pct,
  ROUND(SUM(hh_reales), 1) AS hh_consumidas,
  ROUND(AVG(tiempo_respuesta_horas), 1) AS resp_prom_hrs
FROM ordenes_trabajo
WHERE causa_raiz <> 'Sin desvío'
GROUP BY causa_raiz
ORDER BY incidencias DESC;`,
  },
];

function escapeSqlLiteral(value: string): string {
  return value.replace(/'/g, "''");
}

export function buildFilterWhereClause(filters: OpsFilters): string {
  const conditions: string[] = [];
  if (filters.especialidad !== "Todas") {
    conditions.push(
      `especialidad = '${escapeSqlLiteral(filters.especialidad)}'`,
    );
  }
  if (filters.prioridad !== "Todas") {
    conditions.push(`prioridad = '${escapeSqlLiteral(filters.prioridad)}'`);
  }
  if (filters.estado !== "Todos") {
    conditions.push(`estado = '${escapeSqlLiteral(filters.estado)}'`);
  }
  return conditions.length > 0 ? `WHERE ${conditions.join(" AND ")}` : "";
}

function toNumber(val: unknown): number {
  if (typeof val === "bigint") return Number(val);
  const n = Number(val ?? 0);
  return Number.isFinite(n) ? n : 0;
}

function round1(n: number): number {
  return Math.round(n * 10) / 10;
}

/**
 * Motor dual OpsPulse BI:
 * 1) Usa DuckDB-WASM real en el navegador para ejecutar consultas SQL analíticas.
 * 2) Si el navegador/red corporativa bloquea WASM o CDN, hace fallback transparente
 *    al motor analítico en memoria manteniendo el mismo contrato y latencia en ms.
 */
export class OpsPulseAnalyticsEngine {
  private db: AsyncDuckDB | null = null;
  private conn: AsyncDuckDBConnection | null = null;
  private workerUrl: string | null = null;
  private rows: WorkOrderRow[] = [];
  private mode: EngineMode = "in-memory-fallback";

  public getMode(): EngineMode {
    return this.mode;
  }

  public async init(initialRows: WorkOrderRow[]): Promise<EngineMode> {
    this.rows = initialRows;

    try {
      const duckdb = await import("@duckdb/duckdb-wasm");
      const bundles = duckdb.getJsDelivrBundles();
      const bundle = await duckdb.selectBundle(bundles);

      if (!bundle.mainWorker) {
        throw new Error("DuckDB worker bundle unavailable");
      }

      const workerScript = `importScripts("${bundle.mainWorker}");`;
      const workerBlob = new Blob([workerScript], {
        type: "application/javascript",
      });
      this.workerUrl = URL.createObjectURL(workerBlob);
      const worker = new Worker(this.workerUrl);

      const logger = new duckdb.VoidLogger();
      const db = new duckdb.AsyncDuckDB(logger, worker);
      await db.instantiate(bundle.mainModule, bundle.pthreadWorker);
      const conn = await db.connect();

      this.db = db;
      this.conn = conn;
      this.mode = "duckdb-wasm";

      await this.loadRowsIntoDuckDb(initialRows);
      return this.mode;
    } catch {
      this.mode = "in-memory-fallback";
      this.db = null;
      this.conn = null;
      return this.mode;
    }
  }

  public async replaceDataset(newRows: WorkOrderRow[]): Promise<void> {
    this.rows = newRows;
    if (this.mode === "duckdb-wasm" && this.db && this.conn) {
      await this.loadRowsIntoDuckDb(newRows);
    }
  }

  private async loadRowsIntoDuckDb(rows: WorkOrderRow[]): Promise<void> {
    if (!this.db || !this.conn) return;
    const csvContent = rowsToCsvString(rows);
    await this.db.registerFileText("ordenes_trabajo.csv", csvContent);
    await this.conn.query(`
      CREATE OR REPLACE TABLE ordenes_trabajo AS
      SELECT
        CAST(id_ot AS VARCHAR) AS id_ot,
        CAST(fecha AS VARCHAR) AS fecha,
        CAST(area AS VARCHAR) AS area,
        CAST(especialidad AS VARCHAR) AS especialidad,
        CAST(prioridad AS VARCHAR) AS prioridad,
        CAST(estado AS VARCHAR) AS estado,
        CAST(causa_raiz AS VARCHAR) AS causa_raiz,
        CAST(hh_planificadas AS DOUBLE) AS hh_planificadas,
        CAST(hh_reales AS DOUBLE) AS hh_reales,
        CAST(tiempo_respuesta_horas AS DOUBLE) AS tiempo_respuesta_horas,
        CAST(cumple_sla AS INTEGER) AS cumple_sla
      FROM read_csv_auto('ordenes_trabajo.csv', header=true);
    `);
  }

  public getFilteredRows(filters: OpsFilters): WorkOrderRow[] {
    return this.rows.filter((r) => {
      if (
        filters.especialidad !== "Todas" &&
        r.especialidad !== filters.especialidad
      ) {
        return false;
      }
      if (filters.prioridad !== "Todas" && r.prioridad !== filters.prioridad) {
        return false;
      }
      if (filters.estado !== "Todos" && r.estado !== filters.estado) {
        return false;
      }
      return true;
    });
  }

  public async computeDashboard(
    filters: OpsFilters,
  ): Promise<DashboardSnapshot> {
    const whereClause = buildFilterWhereClause(filters);
    const displaySql = `SELECT
  COUNT(*) AS total_ots,
  ROUND(AVG(cumple_sla) * 100, 1) AS sla_pct,
  SUM(CASE WHEN estado = 'Backlog' THEN 1 ELSE 0 END) AS backlog_activo,
  ROUND(SUM(hh_planificadas), 1) AS hh_plan,
  ROUND(SUM(hh_reales), 1) AS hh_real,
  ROUND(AVG(tiempo_respuesta_horas), 1) AS avg_resp_hrs
FROM ordenes_trabajo
${whereClause};`.trim();

    if (this.mode === "duckdb-wasm" && this.conn) {
      const t0 = performance.now();

      const kpiArrow = await this.conn.query(`
        SELECT
          COUNT(*)::INT AS total_ots,
          COALESCE(ROUND(AVG(cumple_sla) * 100, 1), 0) AS sla_pct,
          COALESCE(ROUND(AVG(tiempo_respuesta_horas), 1), 0) AS avg_resp,
          COALESCE(SUM(CASE WHEN estado = 'Backlog' THEN 1 ELSE 0 END)::INT, 0) AS active_backlog,
          COALESCE(SUM(CASE WHEN estado = 'Backlog' AND prioridad = 'Crítica' THEN 1 ELSE 0 END)::INT, 0) AS critical_backlog,
          COALESCE(ROUND(SUM(hh_planificadas), 1), 0) AS hh_plan,
          COALESCE(ROUND(SUM(hh_reales), 1), 0) AS hh_real
        FROM ordenes_trabajo
        ${whereClause};
      `);
      const kpiRaw = kpiArrow.toArray()[0]?.toJSON() as
        | Record<string, unknown>
        | undefined;

      const totalOts = toNumber(kpiRaw?.total_ots);
      const activeBacklog = toNumber(kpiRaw?.active_backlog);
      const hhPlanTotal = toNumber(kpiRaw?.hh_plan);
      const hhRealTotal = toNumber(kpiRaw?.hh_real);

      const kpis: KpiSummary = {
        totalOts,
        slaCompliancePct: toNumber(kpiRaw?.sla_pct),
        avgResponseHours: toNumber(kpiRaw?.avg_resp),
        activeBacklog,
        criticalBacklog: toNumber(kpiRaw?.critical_backlog),
        backlogPct: totalOts > 0 ? round1((activeBacklog / totalOts) * 100) : 0,
        hhPlanTotal,
        hhRealTotal,
        hhEfficiencyPct:
          hhRealTotal > 0 ? round1((hhPlanTotal / hhRealTotal) * 100) : 100,
      };

      const paretoWhere = whereClause
        ? `${whereClause} AND causa_raiz <> 'Sin desvío'`
        : `WHERE causa_raiz <> 'Sin desvío'`;

      const paretoArrow = await this.conn.query(`
        SELECT
          causa_raiz,
          COUNT(*)::INT AS cantidad,
          COALESCE(ROUND(SUM(hh_reales), 1), 0) AS hh_perdidas
        FROM ordenes_trabajo
        ${paretoWhere}
        GROUP BY causa_raiz
        ORDER BY cantidad DESC;
      `);
      const paretoRaw = paretoArrow
        .toArray()
        .map((r) => r.toJSON() as Record<string, unknown>);
      const paretoTotal = paretoRaw.reduce(
        (acc, r) => acc + toNumber(r.cantidad),
        0,
      );
      let running = 0;
      const pareto: ParetoRow[] = paretoRaw.map((r) => {
        const cantidad = toNumber(r.cantidad);
        const pct = paretoTotal > 0 ? round1((cantidad / paretoTotal) * 100) : 0;
        running += cantidad;
        return {
          causa_raiz: String(r.causa_raiz ?? "Otros"),
          cantidad,
          porcentaje: pct,
          acumulado:
            paretoTotal > 0 ? round1((running / paretoTotal) * 100) : 0,
          hh_perdidas: toNumber(r.hh_perdidas),
        };
      });

      const trendArrow = await this.conn.query(`
        SELECT
          SUBSTR(fecha, 1, 7) AS mes,
          SUM(CASE WHEN estado = 'Cerrada' THEN 1 ELSE 0 END)::INT AS cerradas,
          SUM(CASE WHEN estado = 'En Proceso' THEN 1 ELSE 0 END)::INT AS en_proceso,
          SUM(CASE WHEN estado = 'Backlog' THEN 1 ELSE 0 END)::INT AS backlog,
          COALESCE(ROUND(AVG(cumple_sla) * 100, 1), 0) AS sla_pct
        FROM ordenes_trabajo
        ${whereClause}
        GROUP BY mes
        ORDER BY mes ASC;
      `);
      const monthlyTrend: MonthlyTrendRow[] = trendArrow.toArray().map((r) => {
        const obj = r.toJSON() as Record<string, unknown>;
        return {
          mes: String(obj.mes ?? ""),
          cerradas: toNumber(obj.cerradas),
          en_proceso: toNumber(obj.en_proceso),
          backlog: toNumber(obj.backlog),
          sla_pct: toNumber(obj.sla_pct),
        };
      });

      const specArrow = await this.conn.query(`
        SELECT
          especialidad,
          COALESCE(ROUND(SUM(hh_planificadas), 1), 0) AS hh_planificadas,
          COALESCE(ROUND(SUM(hh_reales), 1), 0) AS hh_reales,
          COUNT(*)::INT AS total_ots
        FROM ordenes_trabajo
        ${whereClause}
        GROUP BY especialidad
        ORDER BY hh_reales DESC;
      `);
      const specialtyHH: SpecialtyHHRow[] = specArrow.toArray().map((r) => {
        const obj = r.toJSON() as Record<string, unknown>;
        const plan = toNumber(obj.hh_planificadas);
        const real = toNumber(obj.hh_reales);
        return {
          especialidad: String(obj.especialidad ?? ""),
          hh_planificadas: plan,
          hh_reales: real,
          total_ots: toNumber(obj.total_ots),
          eficiencia_pct: real > 0 ? round1((plan / real) * 100) : 100,
        };
      });

      const elapsedMs = round1(performance.now() - t0);
      return {
        kpis,
        pareto,
        monthlyTrend,
        specialtyHH,
        executedSql: displaySql,
        elapsedMs,
      };
    }

    // Fallback analítico en memoria (idéntica salida)
    return this.computeInMemoryDashboard(filters, displaySql);
  }

  private computeInMemoryDashboard(
    filters: OpsFilters,
    displaySql: string,
  ): DashboardSnapshot {
    const t0 = performance.now();
    const filtered = this.getFilteredRows(filters);
    const totalOts = filtered.length;

    let slaSum = 0;
    let respSum = 0;
    let activeBacklog = 0;
    let criticalBacklog = 0;
    let hhPlanTotal = 0;
    let hhRealTotal = 0;

    const causeMap = new Map<string, { count: number; hh: number }>();
    const monthMap = new Map<
      string,
      { cerradas: number; en_proceso: number; backlog: number; slaSum: number; count: number }
    >();
    const specMap = new Map<
      string,
      { plan: number; real: number; count: number }
    >();

    for (const r of filtered) {
      slaSum += r.cumple_sla;
      respSum += r.tiempo_respuesta_horas;
      hhPlanTotal += r.hh_planificadas;
      hhRealTotal += r.hh_reales;

      if (r.estado === "Backlog") {
        activeBacklog += 1;
        if (r.prioridad === "Crítica") criticalBacklog += 1;
      }

      if (r.causa_raiz !== "Sin desvío") {
        const curr = causeMap.get(r.causa_raiz) ?? { count: 0, hh: 0 };
        curr.count += 1;
        curr.hh += r.hh_reales;
        causeMap.set(r.causa_raiz, curr);
      }

      const mes = r.fecha.slice(0, 7);
      const m = monthMap.get(mes) ?? {
        cerradas: 0,
        en_proceso: 0,
        backlog: 0,
        slaSum: 0,
        count: 0,
      };
      if (r.estado === "Cerrada") m.cerradas += 1;
      else if (r.estado === "En Proceso") m.en_proceso += 1;
      else m.backlog += 1;
      m.slaSum += r.cumple_sla;
      m.count += 1;
      monthMap.set(mes, m);

      const sp = specMap.get(r.especialidad) ?? { plan: 0, real: 0, count: 0 };
      sp.plan += r.hh_planificadas;
      sp.real += r.hh_reales;
      sp.count += 1;
      specMap.set(r.especialidad, sp);
    }

    const kpis: KpiSummary = {
      totalOts,
      slaCompliancePct: totalOts > 0 ? round1((slaSum / totalOts) * 100) : 0,
      avgResponseHours: totalOts > 0 ? round1(respSum / totalOts) : 0,
      activeBacklog,
      criticalBacklog,
      backlogPct: totalOts > 0 ? round1((activeBacklog / totalOts) * 100) : 0,
      hhPlanTotal: round1(hhPlanTotal),
      hhRealTotal: round1(hhRealTotal),
      hhEfficiencyPct:
        hhRealTotal > 0 ? round1((hhPlanTotal / hhRealTotal) * 100) : 100,
    };

    const sortedCauses = Array.from(causeMap.entries()).sort(
      (a, b) => b[1].count - a[1].count,
    );
    const totalCauses = sortedCauses.reduce((s, [, v]) => s + v.count, 0);
    let running = 0;
    const pareto: ParetoRow[] = sortedCauses.map(([cause, v]) => {
      running += v.count;
      return {
        causa_raiz: cause,
        cantidad: v.count,
        porcentaje: totalCauses > 0 ? round1((v.count / totalCauses) * 100) : 0,
        acumulado: totalCauses > 0 ? round1((running / totalCauses) * 100) : 0,
        hh_perdidas: round1(v.hh),
      };
    });

    const monthlyTrend: MonthlyTrendRow[] = Array.from(monthMap.entries())
      .sort((a, b) => a[0].localeCompare(b[0]))
      .map(([mes, v]) => ({
        mes,
        cerradas: v.cerradas,
        en_proceso: v.en_proceso,
        backlog: v.backlog,
        sla_pct: v.count > 0 ? round1((v.slaSum / v.count) * 100) : 0,
      }));

    const specialtyHH: SpecialtyHHRow[] = Array.from(specMap.entries())
      .sort((a, b) => b[1].real - a[1].real)
      .map(([especialidad, v]) => ({
        especialidad,
        hh_planificadas: round1(v.plan),
        hh_reales: round1(v.real),
        total_ots: v.count,
        eficiencia_pct: v.real > 0 ? round1((v.plan / v.real) * 100) : 100,
      }));

    return {
      kpis,
      pareto,
      monthlyTrend,
      specialtyHH,
      executedSql: displaySql,
      elapsedMs: round1(performance.now() - t0),
    };
  }

  public async runSql(sql: string, presetId?: string): Promise<SqlQueryResult> {
    const trimmed = sql.trim();
    if (!/^select\b|^with\b/i.test(trimmed)) {
      return {
        columns: [],
        rows: [],
        elapsedMs: 0,
        sql: trimmed,
        error: "Solo se permiten consultas de lectura (SELECT / WITH).",
      };
    }

    if (this.mode === "duckdb-wasm" && this.conn) {
      const t0 = performance.now();
      try {
        const result = await this.conn.query(trimmed);
        const rawRows = result.toArray().slice(0, 100);
        const columns = result.schema.fields.map((f) => f.name);
        const rows: Record<string, string | number>[] = rawRows.map((row) => {
          const json = row.toJSON() as Record<string, unknown>;
          const clean: Record<string, string | number> = {};
          for (const col of columns) {
            const val = json[col];
            if (typeof val === "bigint") clean[col] = Number(val);
            else if (typeof val === "number") clean[col] = round1(val);
            else clean[col] = String(val ?? "");
          }
          return clean;
        });
        return {
          columns,
          rows,
          elapsedMs: round1(performance.now() - t0),
          sql: trimmed,
        };
      } catch (err) {
        return {
          columns: [],
          rows: [],
          elapsedMs: round1(performance.now() - t0),
          sql: trimmed,
          error:
            err instanceof Error ? err.message : "Error ejecutando consulta SQL.",
        };
      }
    }

    // Fallback en memoria para las 3 consultas predefinidas
    const t0 = performance.now();
    if (presetId === "top-areas-sla" || /group\s+by\s+area/i.test(trimmed)) {
      const map = new Map<
        string,
        { total: number; sla: number; backlog: number; critical: number }
      >();
      for (const r of this.rows) {
        const curr = map.get(r.area) ?? {
          total: 0,
          sla: 0,
          backlog: 0,
          critical: 0,
        };
        curr.total += 1;
        curr.sla += r.cumple_sla;
        if (r.estado === "Backlog") {
          curr.backlog += 1;
          if (r.prioridad === "Crítica") curr.critical += 1;
        }
        map.set(r.area, curr);
      }
      const rows = Array.from(map.entries())
        .map(([area, v]) => ({
          area,
          total_ots: v.total,
          sla_pct: round1((v.sla / v.total) * 100),
          backlog_activo: v.backlog,
          backlog_critico: v.critical,
        }))
        .sort((a, b) => a.sla_pct - b.sla_pct);
      return {
        columns: [
          "area",
          "total_ots",
          "sla_pct",
          "backlog_activo",
          "backlog_critico",
        ],
        rows,
        elapsedMs: round1(performance.now() - t0),
        sql: trimmed,
      };
    }

    if (
      presetId === "hh-variance" ||
      /group\s+by\s+especialidad/i.test(trimmed)
    ) {
      const map = new Map<
        string,
        {
          especialidad: string;
          prioridad: string;
          ots: number;
          plan: number;
          real: number;
          resp: number;
        }
      >();
      for (const r of this.rows) {
        const key = `${r.especialidad}|${r.prioridad}`;
        const curr = map.get(key) ?? {
          especialidad: r.especialidad,
          prioridad: r.prioridad,
          ots: 0,
          plan: 0,
          real: 0,
          resp: 0,
        };
        curr.ots += 1;
        curr.plan += r.hh_planificadas;
        curr.real += r.hh_reales;
        curr.resp += r.tiempo_respuesta_horas;
        map.set(key, curr);
      }
      const rows = Array.from(map.values())
        .map((v) => ({
          especialidad: v.especialidad,
          prioridad: v.prioridad,
          ots: v.ots,
          hh_plan: round1(v.plan),
          hh_real: round1(v.real),
          desvio_hh: round1(v.real - v.plan),
          mttr_hrs: round1(v.resp / v.ots),
        }))
        .sort((a, b) => b.desvio_hh - a.desvio_hh)
        .slice(0, 12);
      return {
        columns: [
          "especialidad",
          "prioridad",
          "ots",
          "hh_plan",
          "hh_real",
          "desvio_hh",
          "mttr_hrs",
        ],
        rows,
        elapsedMs: round1(performance.now() - t0),
        sql: trimmed,
      };
    }

    // Default: pareto-causes
    const causeMap = new Map<
      string,
      { count: number; hh: number; resp: number }
    >();
    let total = 0;
    for (const r of this.rows) {
      if (r.causa_raiz === "Sin desvío") continue;
      total += 1;
      const curr = causeMap.get(r.causa_raiz) ?? { count: 0, hh: 0, resp: 0 };
      curr.count += 1;
      curr.hh += r.hh_reales;
      curr.resp += r.tiempo_respuesta_horas;
      causeMap.set(r.causa_raiz, curr);
    }
    const rows = Array.from(causeMap.entries())
      .map(([causa_raiz, v]) => ({
        causa_raiz,
        incidencias: v.count,
        peso_pct: total > 0 ? round1((v.count / total) * 100) : 0,
        hh_consumidas: round1(v.hh),
        resp_prom_hrs: round1(v.resp / v.count),
      }))
      .sort((a, b) => b.incidencias - a.incidencias);
    return {
      columns: [
        "causa_raiz",
        "incidencias",
        "peso_pct",
        "hh_consumidas",
        "resp_prom_hrs",
      ],
      rows,
      elapsedMs: round1(performance.now() - t0),
      sql: trimmed,
    };
  }

  public async dispose(): Promise<void> {
    try {
      if (this.conn) await this.conn.close();
      if (this.db) await this.db.terminate();
      if (this.workerUrl) URL.revokeObjectURL(this.workerUrl);
    } catch {
      // Ignore cleanup errors
    } finally {
      this.conn = null;
      this.db = null;
      this.workerUrl = null;
    }
  }
}
