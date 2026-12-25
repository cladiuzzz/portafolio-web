"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ComposedChart,
  Legend,
  Line,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import {
  buildTemplateCsv,
  generateSyntheticWorkOrders,
  parseUploadedRows,
  PRIORITIES,
  rowsToCsvString,
  SPECIALTIES,
  STATUSES,
  type DashboardSnapshot,
  type OpsFilters,
  type OrderStatus,
  type Priority,
  type Specialty,
  type SqlQueryResult,
  type WorkOrderRow,
} from "@/lib/opspulse/dataset";
import {
  OpsPulseAnalyticsEngine,
  SQL_PRESETS,
  type EngineMode,
} from "@/lib/opspulse/engine";
import { Icon } from "@/components/Icons";
import { PowerBiModelPanel } from "@/components/opspulse/PowerBiModelPanel";

const INITIAL_FILTERS: OpsFilters = {
  especialidad: "Todas",
  prioridad: "Todas",
  estado: "Todos",
};

const CHART_TOOLTIP_STYLE = {
  backgroundColor: "#131B2E",
  border: "1px solid #424754",
  borderRadius: "8px",
  color: "#DAE2FD",
  fontSize: "12px",
};

const CTA_SUBJECT = encodeURIComponent(
  "Implementación de tablero OpsPulse BI conectado a ERP / Power BI",
);

export function OpsPulseDashboard() {
  const engineRef = useRef<OpsPulseAnalyticsEngine | null>(null);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [engineMode, setEngineMode] = useState<EngineMode | "loading">(
    "loading",
  );
  const [datasetSource, setDatasetSource] = useState<string>(
    "Dataset sintético industrial (5,000 OTs)",
  );
  const [totalDatasetRows, setTotalDatasetRows] = useState<number>(5000);
  const [uploadNotice, setUploadNotice] = useState<string | null>(null);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const [filters, setFilters] = useState<OpsFilters>(INITIAL_FILTERS);
  const [snapshot, setSnapshot] = useState<DashboardSnapshot | null>(null);
  const [queryCount, setQueryCount] = useState<number>(0);

  // Consola SQL colapsable
  const [sqlConsoleOpen, setSqlConsoleOpen] = useState<boolean>(false);
  const [activePresetId, setActivePresetId] = useState<string>(
    SQL_PRESETS[0].id,
  );
  const [customSql, setCustomSql] = useState<string>(SQL_PRESETS[0].sql);
  const [sqlResult, setSqlResult] = useState<SqlQueryResult | null>(null);
  const [isRunningSql, setIsRunningSql] = useState<boolean>(false);

  // Inicializar motor DuckDB-WASM (con fallback resiliente) y cargar 5,000 OTs
  useEffect(() => {
    let active = true;
    const engine = new OpsPulseAnalyticsEngine();
    engineRef.current = engine;

    const bootstrap = async () => {
      const initialRows = generateSyntheticWorkOrders(5000);
      const mode = await engine.init(initialRows);
      if (!active) return;

      setEngineMode(mode);
      setTotalDatasetRows(initialRows.length);

      const initialSnapshot = await engine.computeDashboard(INITIAL_FILTERS);
      if (!active) return;

      setSnapshot(initialSnapshot);
      setQueryCount((prev) => prev + 4);

      const firstPreset = await engine.runSql(
        SQL_PRESETS[0].sql,
        SQL_PRESETS[0].id,
      );
      if (!active) return;
      setSqlResult(firstPreset);
      setQueryCount((prev) => prev + 1);
    };

    void bootstrap();

    return () => {
      active = false;
      void engine.dispose();
    };
  }, []);

  // Recalcular dashboard al cambiar filtros globales
  const refreshDashboard = useCallback(async (nextFilters: OpsFilters) => {
    const engine = engineRef.current;
    if (!engine) return;
    const nextSnapshot = await engine.computeDashboard(nextFilters);
    setSnapshot(nextSnapshot);
    setQueryCount((prev) => prev + 4);
  }, []);

  const handleFilterChange = <K extends keyof OpsFilters>(
    key: K,
    value: OpsFilters[K],
  ) => {
    const updated: OpsFilters = { ...filters, [key]: value };
    setFilters(updated);
    void refreshDashboard(updated);
  };

  const handleResetFilters = () => {
    setFilters(INITIAL_FILTERS);
    void refreshDashboard(INITIAL_FILTERS);
  };

  // Ejecutar preset o SQL personalizado
  const executeSqlQuery = async (sqlText: string, presetId?: string) => {
    const engine = engineRef.current;
    if (!engine) return;
    setIsRunningSql(true);
    const result = await engine.runSql(sqlText, presetId);
    setSqlResult(result);
    setQueryCount((prev) => prev + 1);
    setIsRunningSql(false);
  };

  const handleSelectPreset = (presetId: string) => {
    const preset = SQL_PRESETS.find((p) => p.id === presetId);
    if (!preset) return;
    setActivePresetId(preset.id);
    setCustomSql(preset.sql);
    void executeSqlQuery(preset.sql, preset.id);
  };

  // Carga de archivos .csv / .xlsx con SheetJS
  const handleFileUpload = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;

    setUploadError(null);
    setUploadNotice(null);

    try {
      const XLSX = await import("xlsx");
      const buffer = await file.arrayBuffer();
      const workbook = XLSX.read(buffer, { type: "array" });
      const firstSheetName = workbook.SheetNames[0];
      if (!firstSheetName) {
        setUploadError("El archivo no contiene hojas legibles.");
        return;
      }

      const rawRows = XLSX.utils.sheet_to_json<Record<string, unknown>>(
        workbook.Sheets[firstSheetName],
        { defval: "" },
      );

      const { rows, warnings } = parseUploadedRows(rawRows);
      if (!rows.length) {
        setUploadError(
          warnings[0] ?? "No se encontraron registros válidos en el archivo.",
        );
        return;
      }

      const engine = engineRef.current;
      if (!engine) return;

      await engine.replaceDataset(rows);
      setTotalDatasetRows(rows.length);
      setDatasetSource(`${file.name} (${rows.length.toLocaleString("es-PE")} OTs)`);
      setFilters(INITIAL_FILTERS);

      const nextSnapshot = await engine.computeDashboard(INITIAL_FILTERS);
      setSnapshot(nextSnapshot);
      setQueryCount((prev) => prev + 4);

      const updatedPreset = await engine.runSql(customSql, activePresetId);
      setSqlResult(updatedPreset);
      setQueryCount((prev) => prev + 1);

      setUploadNotice(
        warnings.length > 0
          ? `Archivo cargado (${rows.length.toLocaleString("es-PE")} filas). ${warnings[0]}`
          : `Archivo "${file.name}" cargado en el motor SQL (${rows.length.toLocaleString("es-PE")} OTs).`,
      );
    } catch {
      setUploadError(
        "No se pudo leer el archivo. Verifica que sea un .csv o .xlsx válido.",
      );
    }
  };

  const handleRestoreSynthetic = async () => {
    const engine = engineRef.current;
    if (!engine) return;
    setUploadError(null);
    setUploadNotice(null);

    const syntheticRows = generateSyntheticWorkOrders(5000);
    await engine.replaceDataset(syntheticRows);
    setTotalDatasetRows(syntheticRows.length);
    setDatasetSource("Dataset sintético industrial (5,000 OTs)");
    setFilters(INITIAL_FILTERS);

    const nextSnapshot = await engine.computeDashboard(INITIAL_FILTERS);
    setSnapshot(nextSnapshot);
    setQueryCount((prev) => prev + 4);

    const updatedPreset = await engine.runSql(customSql, activePresetId);
    setSqlResult(updatedPreset);
    setQueryCount((prev) => prev + 1);
  };

  const triggerDownloadBlob = (blob: Blob, filename: string) => {
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    URL.revokeObjectURL(url);
  };

  const handleDownloadTemplateCsv = () => {
    const csv = buildTemplateCsv();
    triggerDownloadBlob(
      new Blob([csv], { type: "text/csv;charset=utf-8;" }),
      "plantilla_opspulse_ots.csv",
    );
  };

  const handleExportCsv = () => {
    const engine = engineRef.current;
    if (!engine) return;
    const filtered: WorkOrderRow[] = engine.getFilteredRows(filters);
    const csv = "\uFEFF" + rowsToCsvString(filtered);
    triggerDownloadBlob(
      new Blob([csv], { type: "text/csv;charset=utf-8;" }),
      "opspulse_resumen_filtrado.csv",
    );
  };

  const handleExportExcel = async () => {
    const engine = engineRef.current;
    if (!engine || !snapshot) return;
    const XLSX = await import("xlsx");
    const filtered = engine.getFilteredRows(filters);

    const kpiSheetData = [
      { Indicador: "Fuente de Datos", Valor: datasetSource },
      { Indicador: "Filtro Especialidad", Valor: filters.especialidad },
      { Indicador: "Filtro Prioridad", Valor: filters.prioridad },
      { Indicador: "Filtro Estado", Valor: filters.estado },
      { Indicador: "Total OTs Filtradas", Valor: snapshot.kpis.totalOts },
      {
        Indicador: "Cumplimiento SLA (%)",
        Valor: `${snapshot.kpis.slaCompliancePct}%`,
      },
      {
        Indicador: "Tiempo Respuesta Promedio (h)",
        Valor: snapshot.kpis.avgResponseHours,
      },
      { Indicador: "Backlog Activo", Valor: snapshot.kpis.activeBacklog },
      { Indicador: "Backlog Crítico", Valor: snapshot.kpis.criticalBacklog },
      { Indicador: "HH Planificadas", Valor: snapshot.kpis.hhPlanTotal },
      { Indicador: "HH Reales", Valor: snapshot.kpis.hhRealTotal },
      {
        Indicador: "Eficiencia HH (%)",
        Valor: `${snapshot.kpis.hhEfficiencyPct}%`,
      },
    ];

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(
      workbook,
      XLSX.utils.json_to_sheet(kpiSheetData),
      "Resumen_KPIs",
    );
    XLSX.utils.book_append_sheet(
      workbook,
      XLSX.utils.json_to_sheet(snapshot.pareto),
      "Pareto_Causas_Raiz",
    );
    XLSX.utils.book_append_sheet(
      workbook,
      XLSX.utils.json_to_sheet(filtered),
      "OTs_Filtradas",
    );

    const out = XLSX.write(workbook, { bookType: "xlsx", type: "array" });
    triggerDownloadBlob(
      new Blob([out], {
        type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      }),
      "OpsPulse_BI_Reporte_Ejecutivo.xlsx",
    );
  };

  const hasActiveFilters =
    filters.especialidad !== "Todas" ||
    filters.prioridad !== "Todas" ||
    filters.estado !== "Todos";

  return (
    <div className="max-w-[1200px] mx-auto px-page-margin lg:px-gutter-xl py-10 lg:py-14 flex flex-col gap-gutter-xl">
      {/* Hero técnico + Barra de telemetría del motor SQL */}
      <section className="flex flex-col gap-gutter-lg border-b border-outline-variant pb-gutter-xl">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-sm max-w-3xl">
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <span
                role="status"
                className="inline-flex items-center gap-gutter-sm px-3 py-1 rounded-full bg-surface-container-high border border-outline-variant text-secondary"
              >
                <span
                  className={`w-2 h-2 rounded-full ${
                    engineMode === "loading"
                      ? "bg-primary animate-pulse"
                      : "bg-secondary"
                  }`}
                  aria-hidden="true"
                />
                <span className="font-label text-label-md">
                  {engineMode === "loading"
                    ? "Inicializando DuckDB-WASM..."
                    : engineMode === "duckdb-wasm"
                      ? "DuckDB-WASM · SQL en navegador"
                      : "Motor Analítico In-Memory"}
                </span>
              </span>

              <span className="inline-flex items-center px-3 py-1 rounded-full bg-surface-container-low border border-outline-variant font-label text-label-md text-primary tabular-nums">
                {datasetSource}
              </span>
            </div>

            <h1 className="font-display text-display-lg-mobile lg:text-[42px] lg:leading-[48px] lg:tracking-[-0.9px] font-bold text-on-surface text-balance">
              OpsPulse BI — Control Operativo, Mantenimiento &amp; SLA
            </h1>

            <p className="font-body text-body-md text-on-surface-variant text-pretty">
              Analizador interactivo de Órdenes de Trabajo ejecutado 100% en tu
              navegador. Filtra en milisegundos, inspecciona el Pareto 80/20 de
              causas raíz, sube tu propio archivo CSV/Excel o corre consultas
              SQL en vivo.
            </p>
          </div>

          {/* Telemetría SQL */}
          <div className="grid grid-cols-3 gap-gutter-xs sm:gap-gutter-sm p-3 sm:p-gutter-md rounded-md bg-surface-container-low border border-outline-variant shrink-0">
            <div className="flex flex-col gap-0.5 px-1 sm:px-2 min-w-0">
              <span className="font-label text-label-sm text-on-surface-variant truncate">
                FILAS ACTIVAS
              </span>
              <span className="font-headline text-title-md sm:text-title-lg text-on-surface tabular-nums">
                {snapshot
                  ? snapshot.kpis.totalOts.toLocaleString("es-PE")
                  : totalDatasetRows.toLocaleString("es-PE")}
              </span>
            </div>
            <div className="flex flex-col gap-0.5 px-1.5 sm:px-2 border-l border-outline-variant min-w-0">
              <span className="font-label text-label-sm text-on-surface-variant truncate">
                QUERIES SQL
              </span>
              <span className="font-headline text-title-md sm:text-title-lg text-primary tabular-nums">
                {queryCount}
              </span>
            </div>
            <div className="flex flex-col gap-0.5 px-1.5 sm:px-2 border-l border-outline-variant min-w-0">
              <span className="font-label text-label-sm text-on-surface-variant truncate">
                LATENCIA
              </span>
              <span className="font-headline text-title-md sm:text-title-lg text-secondary tabular-nums">
                {snapshot ? `${snapshot.elapsedMs} ms` : "—"}
              </span>
            </div>
          </div>
        </div>

        {/* Barra de acciones de datos y exportación */}
        <div className="flex flex-wrap items-center justify-between gap-gutter-md p-gutter-md rounded-md bg-surface-container-low border border-outline-variant">
          <div className="flex flex-wrap items-center gap-gutter-sm">
            <input
              ref={fileInputRef}
              type="file"
              accept=".csv,.xlsx,.xls"
              onChange={handleFileUpload}
              className="hidden"
            />
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded bg-primary-container text-on-primary-container font-body text-label-lg font-semibold hover:bg-primary transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <Icon name="database" className="w-4 h-4" />
              <span>Subir CSV / Excel</span>
            </button>

            <button
              type="button"
              onClick={handleDownloadTemplateCsv}
              className="inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded bg-surface-container text-on-surface border border-outline-variant hover:bg-surface-container-high hover:border-outline font-body text-label-lg transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <Icon name="download" className="w-4 h-4 text-primary" />
              <span>Plantilla CSV</span>
            </button>

            {datasetSource !== "Dataset sintético industrial (5,000 OTs)" && (
              <button
                type="button"
                onClick={handleRestoreSynthetic}
                className="inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded bg-surface-container text-on-surface-variant border border-outline-variant hover:text-on-surface hover:bg-surface-container-high font-body text-label-lg transition-colors duration-state-change ease-state-change"
              >
                <span>Restaurar 5,000 OTs</span>
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-gutter-sm">
            <button
              type="button"
              onClick={handleExportCsv}
              disabled={!snapshot}
              className="inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded bg-surface-container-high text-on-surface border border-outline-variant hover:border-primary font-body text-label-lg transition-colors duration-state-change ease-state-change disabled:opacity-40"
            >
              <Icon name="download" className="w-4 h-4 text-secondary" />
              <span>Exportar CSV</span>
            </button>

            <button
              type="button"
              onClick={handleExportExcel}
              disabled={!snapshot}
              className="inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded bg-surface-container-high text-primary border border-outline-variant hover:border-primary font-body text-label-lg transition-colors duration-state-change ease-state-change disabled:opacity-40"
            >
              <Icon name="download" className="w-4 h-4" />
              <span>Exportar Excel (.xlsx)</span>
            </button>
          </div>
        </div>

        {(uploadNotice || uploadError) && (
          <div
            role="status"
            className={`px-gutter-md py-3 rounded border font-body text-body-sm flex items-center justify-between gap-gutter-md ${
              uploadError
                ? "bg-surface-container border-error/50 text-error"
                : "bg-surface-container border-secondary/40 text-secondary"
            }`}
          >
            <span>{uploadError ?? uploadNotice}</span>
            <button
              type="button"
              onClick={() => {
                setUploadError(null);
                setUploadNotice(null);
              }}
              aria-label="Cerrar notificación"
              className="text-on-surface-variant hover:text-on-surface"
            >
              <Icon name="close" className="w-4 h-4" />
            </button>
          </div>
        )}
      </section>

      {/* Filtros dinámicos globales */}
      <section
        aria-label="Filtros globales de análisis"
        className="grid grid-cols-1 md:grid-cols-4 gap-gutter-md p-gutter-lg rounded-md bg-surface-container-low border border-outline-variant items-end"
      >
        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-on-surface-variant">
            ESPECIALIDAD
          </span>
          <select
            value={filters.especialidad}
            onChange={(e) =>
              handleFilterChange(
                "especialidad",
                e.target.value as "Todas" | Specialty,
              )
            }
            className="w-full px-3 py-2.5 rounded bg-surface-container-lowest border border-outline-variant text-on-surface font-body text-body-md focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
          >
            <option value="Todas">Todas las especialidades</option>
            {SPECIALTIES.map((sp) => (
              <option key={sp} value={sp}>
                {sp}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-on-surface-variant">
            PRIORIDAD
          </span>
          <select
            value={filters.prioridad}
            onChange={(e) =>
              handleFilterChange(
                "prioridad",
                e.target.value as "Todas" | Priority,
              )
            }
            className="w-full px-3 py-2.5 rounded bg-surface-container-lowest border border-outline-variant text-on-surface font-body text-body-md focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
          >
            <option value="Todas">Todas las prioridades</option>
            {PRIORITIES.map((pr) => (
              <option key={pr} value={pr}>
                {pr}
              </option>
            ))}
          </select>
        </label>

        <label className="flex flex-col gap-gutter-xs">
          <span className="font-label text-label-md text-on-surface-variant">
            ESTADO
          </span>
          <select
            value={filters.estado}
            onChange={(e) =>
              handleFilterChange(
                "estado",
                e.target.value as "Todos" | OrderStatus,
              )
            }
            className="w-full px-3 py-2.5 rounded bg-surface-container-lowest border border-outline-variant text-on-surface font-body text-body-md focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none"
          >
            <option value="Todos">Todos los estados</option>
            {STATUSES.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
        </label>

        <button
          type="button"
          onClick={handleResetFilters}
          disabled={!hasActiveFilters}
          className="w-full px-gutter-md py-2.5 rounded bg-surface-container text-on-surface border border-outline-variant hover:bg-surface-container-high hover:border-outline font-body text-label-lg transition-colors duration-state-change ease-state-change disabled:opacity-40 disabled:pointer-events-none"
        >
          Limpiar filtros
        </button>
      </section>

      {/* 4 Tarjetas KPI */}
      <section
        aria-label="Indicadores clave de rendimiento"
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md"
      >
        {/* KPI 1: Total OTs */}
        <article className="p-gutter-lg rounded-md bg-surface-container border border-outline-variant flex flex-col justify-between gap-gutter-sm">
          <div className="flex items-center justify-between">
            <span className="font-label text-label-md text-on-surface-variant">
              TOTAL OTs
            </span>
            <Icon name="terminal" className="w-4 h-4 text-primary" />
          </div>
          <span className="font-metric text-metric-lg text-on-surface tabular-nums">
            {snapshot ? snapshot.kpis.totalOts.toLocaleString("es-PE") : "—"}
          </span>
          <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
            De {totalDatasetRows.toLocaleString("es-PE")} registros cargados
          </span>
        </article>

        {/* KPI 2: % Cumplimiento SLA */}
        <article className="p-gutter-lg rounded-md bg-surface-container border border-outline-variant flex flex-col justify-between gap-gutter-sm">
          <div className="flex items-center justify-between">
            <span className="font-label text-label-md text-on-surface-variant">
              CUMPLIMIENTO SLA
            </span>
            <Icon name="verified" className="w-4 h-4 text-secondary" />
          </div>
          <span className="font-metric text-metric-lg text-secondary tabular-nums">
            {snapshot ? `${snapshot.kpis.slaCompliancePct}%` : "—"}
          </span>
          <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
            Respuesta promedio:{" "}
            {snapshot ? `${snapshot.kpis.avgResponseHours} h` : "—"}
          </span>
        </article>

        {/* KPI 3: Backlog Activo */}
        <article className="p-gutter-lg rounded-md bg-surface-container border border-outline-variant flex flex-col justify-between gap-gutter-sm">
          <div className="flex items-center justify-between">
            <span className="font-label text-label-md text-on-surface-variant">
              BACKLOG ACTIVO
            </span>
            <Icon name="bolt" className="w-4 h-4 text-tertiary" />
          </div>
          <span className="font-metric text-metric-lg text-tertiary tabular-nums">
            {snapshot
              ? snapshot.kpis.activeBacklog.toLocaleString("es-PE")
              : "—"}
          </span>
          <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
            {snapshot
              ? `${snapshot.kpis.backlogPct}% del total · ${snapshot.kpis.criticalBacklog} críticas`
              : "—"}
          </span>
        </article>

        {/* KPI 4: Eficiencia HH */}
        <article className="p-gutter-lg rounded-md bg-surface-container border border-outline-variant flex flex-col justify-between gap-gutter-sm">
          <div className="flex items-center justify-between">
            <span className="font-label text-label-md text-on-surface-variant">
              EFICIENCIA HH
            </span>
            <Icon name="speed" className="w-4 h-4 text-primary" />
          </div>
          <span className="font-metric text-metric-lg text-primary tabular-nums">
            {snapshot ? `${snapshot.kpis.hhEfficiencyPct}%` : "—"}
          </span>
          <span className="font-body text-body-sm text-on-surface-variant tabular-nums">
            {snapshot
              ? `Plan ${snapshot.kpis.hhPlanTotal.toLocaleString("es-PE")} h vs Real ${snapshot.kpis.hhRealTotal.toLocaleString("es-PE")} h`
              : "—"}
          </span>
        </article>
      </section>

      {/* Gráficos Interactivos */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-gutter-lg">
        {/* Gráfico 1: Pareto 80/20 de Causas Raíz */}
        <article className="lg:col-span-7 min-w-0 p-gutter-md sm:p-gutter-lg rounded-md bg-surface-container-low border border-outline-variant flex flex-col gap-gutter-md">
          <header className="flex flex-wrap items-center justify-between gap-gutter-sm border-b border-outline-variant pb-gutter-md">
            <div>
              <span className="font-label text-label-sm text-secondary">
                DIAGNÓSTICO DE DESVÍOS
              </span>
              <h2 className="font-headline text-title-lg text-on-surface">
                Pareto 80/20 de Causas Raíz
              </h2>
            </div>
            <span className="font-label text-label-md text-on-surface-variant">
              Barras: OTs · Línea: % Acumulado
            </span>
          </header>

          <div className="w-full h-80">
            {snapshot && snapshot.pareto.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart
                  data={snapshot.pareto}
                  margin={{ top: 12, right: 16, left: 0, bottom: 28 }}
                >
                  <CartesianGrid
                    stroke="#424754"
                    strokeDasharray="3 3"
                    opacity={0.35}
                  />
                  <XAxis
                    dataKey="causa_raiz"
                    tick={{ fill: "#C2C6D6", fontSize: 11 }}
                    tickFormatter={(val: string) =>
                      val.length > 16 ? `${val.slice(0, 15)}…` : val
                    }
                    angle={-18}
                    textAnchor="end"
                    interval={0}
                    height={56}
                  />
                  <YAxis
                    yAxisId="left"
                    tick={{ fill: "#C2C6D6", fontSize: 11 }}
                  />
                  <YAxis
                    yAxisId="right"
                    orientation="right"
                    domain={[0, 100]}
                    unit="%"
                    tick={{ fill: "#4EDEA3", fontSize: 11 }}
                  />
                  <Tooltip contentStyle={CHART_TOOLTIP_STYLE} />
                  <Legend
                    wrapperStyle={{ fontSize: "12px", color: "#C2C6D6" }}
                  />
                  <ReferenceLine
                    yAxisId="right"
                    y={80}
                    stroke="#FFB786"
                    strokeDasharray="4 4"
                    label={{
                      value: "80%",
                      fill: "#FFB786",
                      fontSize: 11,
                      position: "right",
                    }}
                  />
                  <Bar
                    yAxisId="left"
                    dataKey="cantidad"
                    name="OTs con desvío"
                    fill="#4D8EFF"
                    radius={[4, 4, 0, 0]}
                  />
                  <Line
                    yAxisId="right"
                    type="monotone"
                    dataKey="acumulado"
                    name="% Acumulado"
                    stroke="#4EDEA3"
                    strokeWidth={2.5}
                    dot={{ r: 4, fill: "#4EDEA3" }}
                  />
                </ComposedChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center font-body text-body-md text-on-surface-variant">
                Sin desvíos registrados para la selección actual.
              </div>
            )}
          </div>
        </article>

        {/* Gráfico 3: Distribución de Horas Hombre por Especialidad */}
        <article className="lg:col-span-5 min-w-0 p-gutter-md sm:p-gutter-lg rounded-md bg-surface-container-low border border-outline-variant flex flex-col gap-gutter-md">
          <header className="flex flex-wrap items-center justify-between gap-gutter-sm border-b border-outline-variant pb-gutter-md">
            <div>
              <span className="font-label text-label-sm text-primary">
                CAPACIDAD OPERATIVA
              </span>
              <h2 className="font-headline text-title-lg text-on-surface">
                Horas Hombre por Especialidad
              </h2>
            </div>
            <span className="font-label text-label-md text-on-surface-variant">
              Plan vs. Real
            </span>
          </header>

          <div className="w-full h-80">
            {snapshot && snapshot.specialtyHH.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={snapshot.specialtyHH}
                  margin={{ top: 12, right: 12, left: 0, bottom: 16 }}
                >
                  <CartesianGrid
                    stroke="#424754"
                    strokeDasharray="3 3"
                    opacity={0.35}
                  />
                  <XAxis
                    dataKey="especialidad"
                    tick={{ fill: "#C2C6D6", fontSize: 11 }}
                  />
                  <YAxis tick={{ fill: "#C2C6D6", fontSize: 11 }} />
                  <Tooltip contentStyle={CHART_TOOLTIP_STYLE} />
                  <Legend
                    wrapperStyle={{ fontSize: "12px", color: "#C2C6D6" }}
                  />
                  <Bar
                    dataKey="hh_planificadas"
                    name="HH Planificadas"
                    fill="#4D8EFF"
                    radius={[4, 4, 0, 0]}
                  />
                  <Bar
                    dataKey="hh_reales"
                    name="HH Reales"
                    fill="#4EDEA3"
                    radius={[4, 4, 0, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center font-body text-body-md text-on-surface-variant">
                Sin datos de horas hombre para la selección actual.
              </div>
            )}
          </div>
        </article>

        {/* Gráfico 2: Tendencia mensual OTs Cerradas vs. Backlog */}
        <article className="lg:col-span-12 min-w-0 p-gutter-md sm:p-gutter-lg rounded-md bg-surface-container-low border border-outline-variant flex flex-col gap-gutter-md">
          <header className="flex flex-wrap items-center justify-between gap-gutter-sm border-b border-outline-variant pb-gutter-md">
            <div>
              <span className="font-label text-label-sm text-secondary">
                EVOLUCIÓN HISTÓRICA (12 MESES)
              </span>
              <h2 className="font-headline text-title-lg text-on-surface">
                Tendencia Mensual: OTs Cerradas vs. Backlog y Cumplimiento SLA
              </h2>
            </div>
            <span className="font-label text-label-md text-on-surface-variant">
              Corte mensual YYYY-MM
            </span>
          </header>

          <div className="w-full h-80">
            {snapshot && snapshot.monthlyTrend.length > 0 ? (
              <ResponsiveContainer width="100%" height="100%">
                <ComposedChart
                  data={snapshot.monthlyTrend}
                  margin={{ top: 12, right: 16, left: 0, bottom: 8 }}
                >
                  <CartesianGrid
                    stroke="#424754"
                    strokeDasharray="3 3"
                    opacity={0.35}
                  />
                  <XAxis
                    dataKey="mes"
                    tick={{ fill: "#C2C6D6", fontSize: 11 }}
                  />
                  <YAxis
                    yAxisId="left"
                    tick={{ fill: "#C2C6D6", fontSize: 11 }}
                  />
                  <YAxis
                    yAxisId="right"
                    orientation="right"
                    domain={[0, 100]}
                    unit="%"
                    tick={{ fill: "#ADC6FF", fontSize: 11 }}
                  />
                  <Tooltip contentStyle={CHART_TOOLTIP_STYLE} />
                  <Legend
                    wrapperStyle={{ fontSize: "12px", color: "#C2C6D6" }}
                  />
                  <Bar
                    yAxisId="left"
                    dataKey="cerradas"
                    name="OTs Cerradas"
                    fill="#4EDEA3"
                    radius={[4, 4, 0, 0]}
                  />
                  <Bar
                    yAxisId="left"
                    dataKey="backlog"
                    name="Backlog"
                    fill="#FFB786"
                    radius={[4, 4, 0, 0]}
                  />
                  <Line
                    yAxisId="right"
                    type="monotone"
                    dataKey="sla_pct"
                    name="% SLA Mensual"
                    stroke="#ADC6FF"
                    strokeWidth={2.5}
                    dot={{ r: 3.5, fill: "#ADC6FF" }}
                  />
                </ComposedChart>
              </ResponsiveContainer>
            ) : (
              <div className="h-full flex items-center justify-center font-body text-body-md text-on-surface-variant">
                Sin serie mensual disponible para la selección actual.
              </div>
            )}
          </div>
        </article>
      </section>

      {/* Consola SQL rápida colapsable (Modo Técnico) */}
      <section className="min-w-0 rounded-md bg-surface-container-low border border-outline-variant overflow-hidden">
        <button
          type="button"
          onClick={() => setSqlConsoleOpen((prev) => !prev)}
          aria-expanded={sqlConsoleOpen}
          className="w-full px-gutter-lg py-gutter-md flex items-center justify-between gap-gutter-md bg-surface-container hover:bg-surface-container-high transition-colors duration-state-change ease-state-change text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <div className="flex items-center gap-gutter-sm">
            <Icon name="code" className="w-5 h-5 text-primary" />
            <div className="flex flex-col">
              <span className="font-headline text-title-md text-on-surface">
                Consola SQL Rápida (Modo Técnico — Tabla{" "}
                <code className="font-label text-primary">ordenes_trabajo</code>
                )
              </span>
              <span className="font-body text-body-sm text-on-surface-variant">
                Inspecciona la consulta SQL ejecutada por los filtros o corre 3
                consultas analíticas predefinidas en 1 clic.
              </span>
            </div>
          </div>

          <span className="px-3 py-1 rounded-sm bg-surface-container-lowest border border-outline-variant font-label text-label-md text-primary shrink-0">
            {sqlConsoleOpen ? "Ocultar SQL" : "Abrir Consola SQL"}
          </span>
        </button>

        {sqlConsoleOpen && (
          <div className="p-gutter-lg border-t border-outline-variant flex flex-col gap-gutter-lg">
            {/* Consulta real ejecutada por los filtros actuales */}
            <div className="flex flex-col gap-gutter-xs">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-sm text-secondary">
                  SQL ACTIVO DE FILTROS GLOBALES
                </span>
                <span className="font-label text-label-sm text-on-surface-variant tabular-nums">
                  {snapshot ? `${snapshot.elapsedMs} ms` : ""}
                </span>
              </div>
              <pre className="p-gutter-md rounded bg-surface-container-lowest border border-outline-variant overflow-x-auto font-label text-label-md text-primary leading-relaxed">
                {snapshot?.executedSql ?? ""}
              </pre>
            </div>

            {/* 3 Consultas Predefinidas en 1 clic */}
            <div className="flex flex-col gap-gutter-sm">
              <span className="font-label text-label-sm text-on-surface-variant">
                CONSULTAS ANALÍTICAS PREDEFINIDAS (1 CLIC)
              </span>
              <div className="flex flex-wrap gap-gutter-sm">
                {SQL_PRESETS.map((preset) => {
                  const isActive = activePresetId === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => handleSelectPreset(preset.id)}
                      className={`px-3 py-2 rounded font-label text-label-md border transition-colors duration-state-change ease-state-change ${
                        isActive
                          ? "bg-primary-container text-on-primary-container border-primary-container font-semibold"
                          : "bg-surface-container text-on-surface-variant border-outline-variant hover:text-on-surface hover:bg-surface-container-high"
                      }`}
                    >
                      {preset.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Editor SQL interactivo */}
            <div className="flex flex-col gap-gutter-sm">
              <textarea
                value={customSql}
                onChange={(e) => setCustomSql(e.target.value)}
                rows={7}
                spellCheck={false}
                aria-label="Editor de consulta SQL"
                className="w-full p-gutter-md rounded bg-surface-container-lowest border border-outline-variant font-label text-label-md text-on-surface focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none resize-y"
              />
              <div className="flex flex-wrap items-center justify-between gap-gutter-sm">
                <span className="font-body text-body-sm text-on-surface-variant">
                  {engineMode === "duckdb-wasm"
                    ? "Puedes editar cualquier SELECT contra ordenes_trabajo y ejecutarlo directamente en DuckDB-WASM."
                    : "Motor in-memory activo: ejecuta cualquiera de las 3 consultas analíticas predefinidas."}
                </span>
                <button
                  type="button"
                  disabled={isRunningSql}
                  onClick={() =>
                    void executeSqlQuery(customSql, activePresetId)
                  }
                  className="inline-flex items-center gap-gutter-xs px-gutter-md py-2 rounded bg-primary-container text-on-primary-container font-body text-label-lg font-semibold hover:bg-primary transition-colors duration-state-change ease-state-change disabled:opacity-40"
                >
                  <Icon name="bolt" className="w-4 h-4" />
                  <span>
                    {isRunningSql ? "Ejecutando..." : "Ejecutar SQL"}
                  </span>
                </button>
              </div>
            </div>

            {/* Tabla de resultados SQL */}
            {sqlResult && (
              <div className="flex flex-col gap-gutter-sm">
                <div className="flex items-center justify-between">
                  <span className="font-label text-label-sm text-secondary">
                    RESULTADO ({sqlResult.rows.length} filas)
                  </span>
                  <span className="font-label text-label-sm text-secondary tabular-nums">
                    Tiempo de ejecución: {sqlResult.elapsedMs} ms
                  </span>
                </div>

                {sqlResult.error ? (
                  <div className="p-gutter-md rounded bg-surface-container-lowest border border-error/50 font-label text-label-md text-error">
                    {sqlResult.error}
                  </div>
                ) : (
                  <div className="overflow-x-auto rounded border border-outline-variant bg-surface-container-lowest">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="border-b border-outline-variant bg-surface-container">
                          {sqlResult.columns.map((col) => (
                            <th
                              key={col}
                              className="px-3 py-2.5 font-label text-label-sm text-primary uppercase whitespace-nowrap"
                            >
                              {col}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody>
                        {sqlResult.rows.map((row, rowIdx) => (
                          <tr
                            key={rowIdx}
                            className="border-b border-outline-variant/60 last:border-b-0 hover:bg-surface-container-low"
                          >
                            {sqlResult.columns.map((col) => (
                              <td
                                key={col}
                                className="px-3 py-2 font-label text-label-md text-on-surface tabular-nums whitespace-nowrap"
                              >
                                {row[col]}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </section>

      {/* Panel Modelo Estrella & Medidas DAX (Power BI / TMDL) */}
      <PowerBiModelPanel />

      {/* CTA Ejecutivo Final */}
      <section className="p-gutter-lg lg:p-gutter-xl rounded-lg bg-surface-container-low border border-outline-variant flex flex-col md:flex-row md:items-center justify-between gap-gutter-lg">
        <div className="flex flex-col gap-gutter-xs max-w-2xl">
          <span className="font-label text-label-md text-secondary">
            CONSULTORÍA BI · AUTOMATIZACIÓN &amp; DESARROLLO A MEDIDA
          </span>
          <h2 className="font-headline text-headline-md text-on-surface text-balance">
            ¿Quieres implementar un tablero así conectado a tu ERP o Power BI?
          </h2>
          <p className="font-body text-body-md text-on-surface-variant text-pretty">
            Integro flujos desde ERP / CMMS, SAP, SQL Server, SharePoint o Excel
            directo hacia modelos semánticos en Power BI (DAX / TMDL) y
            aplicaciones web en Next.js.
          </p>
        </div>

        <Link
          href={`/?asunto=${CTA_SUBJECT}#contacto`}
          className="inline-flex items-center justify-center gap-gutter-sm px-gutter-lg py-3 rounded bg-primary-container text-on-primary-container font-body text-label-lg font-semibold hover:bg-primary transition-colors duration-state-change ease-state-change focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary shrink-0"
        >
          <span>Agenda una asesoría</span>
          <Icon name="north_east" className="w-4 h-4" />
        </Link>
      </section>
    </div>
  );
}
