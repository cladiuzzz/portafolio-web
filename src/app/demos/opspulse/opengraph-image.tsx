import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt =
  "OpsPulse BI — Analizador Interactivo de 5,000 OTs & SLA con DuckDB-WASM";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpsPulseOpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#060E20",
          color: "#DAE2FD",
          padding: "56px 64px",
          fontFamily: "sans-serif",
          border: "1px solid #424754",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              padding: "8px 18px",
              borderRadius: "9999px",
              backgroundColor: "#131B2E",
              border: "1px solid #424754",
              color: "#4EDEA3",
              fontSize: "16px",
              fontWeight: 600,
            }}
          >
            <div
              style={{
                width: "10px",
                height: "10px",
                borderRadius: "9999px",
                backgroundColor: "#4EDEA3",
              }}
            />
            <span>DEMO INTERACTIVA EN VIVO · DUCKDB-WASM</span>
          </div>

          <span style={{ fontSize: "18px", color: "#ADC6FF", fontWeight: 600 }}>
            Claudio Espinoza · BI &amp; Data
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <h1
            style={{
              margin: 0,
              fontSize: "54px",
              lineHeight: 1.12,
              fontWeight: 700,
              color: "#DAE2FD",
            }}
          >
            OpsPulse BI — Control Operativo, Mantenimiento &amp; SLA
          </h1>
          <p
            style={{
              margin: 0,
              fontSize: "23px",
              lineHeight: 1.45,
              color: "#C2C6D6",
              maxWidth: "980px",
            }}
          >
            Analiza 5,000 Órdenes de Trabajo o sube tu propio CSV/Excel directo
            en el navegador: Pareto 80/20 de causas raíz, eficiencia HH,
            consola SQL en vivo y exportación ejecutiva.
          </p>
        </div>

        <div style={{ display: "flex", gap: "18px" }}>
          {[
            { tag: "MOTOR SQL CLIENTE", val: "DuckDB-WASM", color: "#4EDEA3" },
            { tag: "DATASET SINTÉTICO", val: "5,000 OTs", color: "#ADC6FF" },
            { tag: "CARGA / EXPORT", val: "CSV & Excel", color: "#DAE2FD" },
            { tag: "PARETO & KPIs", val: "Tiempo Real", color: "#FFB786" },
          ].map((k) => (
            <div
              key={k.tag}
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                gap: "6px",
                padding: "16px 20px",
                borderRadius: "12px",
                backgroundColor: "#131B2E",
                border: "1px solid #424754",
              }}
            >
              <span style={{ fontSize: "12px", color: "#8C909F" }}>
                {k.tag}
              </span>
              <span
                style={{ fontSize: "26px", fontWeight: 700, color: k.color }}
              >
                {k.val}
              </span>
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size },
  );
}
