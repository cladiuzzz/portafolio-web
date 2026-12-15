import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt =
  "Claudio Espinoza — Ingeniero de Sistemas, Full-Stack & Especialista en Datos / BI";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0B1326",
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
          <div style={{ display: "flex", alignItems: "center", gap: "16px" }}>
            <div
              style={{
                width: "48px",
                height: "48px",
                borderRadius: "10px",
                backgroundColor: "#4D8EFF",
                color: "#001C46",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontWeight: 700,
                fontSize: "22px",
              }}
            >
              CE
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <span style={{ fontSize: "22px", fontWeight: 700 }}>
                Claudio Espinoza
              </span>
              <span style={{ fontSize: "14px", color: "#ADC6FF" }}>
                Lima, Perú · Ingeniería de Sistemas (UNAC)
              </span>
            </div>
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "8px 18px",
              borderRadius: "9999px",
              backgroundColor: "#222A3D",
              border: "1px solid #424754",
              color: "#4EDEA3",
              fontSize: "15px",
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
            <span>Disponible para proyectos B2B</span>
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <span
            style={{
              fontSize: "18px",
              letterSpacing: "1.6px",
              color: "#ADC6FF",
              fontWeight: 600,
            }}
          >
            FULL-STACK · INGENIERÍA DE DATOS · POWER BI
          </span>
          <h1
            style={{
              margin: 0,
              fontSize: "52px",
              lineHeight: 1.12,
              fontWeight: 700,
              color: "#DAE2FD",
              maxWidth: "960px",
            }}
          >
            Ingeniería de software, analítica de datos y automatización con
            impacto medible.
          </h1>
          <p
            style={{
              margin: 0,
              fontSize: "22px",
              lineHeight: 1.45,
              color: "#C2C6D6",
              maxWidth: "920px",
            }}
          >
            Next.js · TypeScript · Python / FastAPI · SQL / DuckDB · Power BI
            (DAX / TMDL) · Docker
          </p>
        </div>

        <div
          style={{
            display: "flex",
            gap: "20px",
          }}
        >
          {[
            { label: "EXPERIENCIA", value: "+5 años", accent: "#DAE2FD" },
            { label: "SISTEMAS DESPLEGADOS", value: "+15", accent: "#4EDEA3" },
            {
              label: "OTs TRAZADAS EN BI/SQL",
              value: "+11,000",
              accent: "#ADC6FF",
            },
          ].map((item) => (
            <div
              key={item.label}
              style={{
                flex: 1,
                display: "flex",
                flexDirection: "column",
                gap: "6px",
                padding: "18px 22px",
                borderRadius: "12px",
                backgroundColor: "#131B2E",
                border: "1px solid #424754",
              }}
            >
              <span style={{ fontSize: "13px", color: "#8C909F" }}>
                {item.label}
              </span>
              <span
                style={{
                  fontSize: "34px",
                  fontWeight: 700,
                  color: item.accent,
                }}
              >
                {item.value}
              </span>
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size },
  );
}
