---
name: "Aether Systems — Dark Portfolio Design System"
project: "Portafolio Ingeniero Full-Stack"
stitch_project_id: "6175177652868599997"
stitch_screen_id: "node_4619031302073772647"
stitch_design_system_id: "assets/canvas_node_node_8700330342280862081"
description: "Sistema de diseño minimalista en modo oscuro con acentos azul eléctrico y esmeralda para portafolio de Ingeniería de Sistemas, Ciencia de Datos y Desarrollo Full-Stack."
---

# DESIGN.md — Aether Systems (Portafolio Ingeniero Full-Stack)

## 1. Visión General y Principios de Diseño

**Aether Systems** es un sistema de diseño moderno y minimalista en modo oscuro concebido para el portafolio profesional de un Ingeniero de Sistemas, Analista de Datos y Desarrollador Full-Stack (*Andrés Mendoza*). La estética prioriza la claridad arquitectónica, la precisión técnica y una jerarquía visual limpia sin ruido decorativo.

Dirigido a reclutadores técnicos, líderes de ingeniería y clientes de consultoría tecnológica, el diseño comunica confiabilidad, rigor analítico y dominio técnico a través de:

- **Superficies profundas en azul pizarra nocturno** (`#0B1326` base y `#060E20` para bandas alternas), evitando la dureza del negro puro (`#000000`).
- **Jerarquía tonal por capas** en lugar de sombras pesadas, combinada con bordes nítidos de bajo contraste (`#424754`).
- **Acentos funcionales bicolores**: azul eléctrico (`#4D8EFF` / `#ADC6FF`) para acciones primarias, foco interactivo y desarrollo web; esmeralda (`#4EDEA3` / `#00A572`) para métricas de impacto, analítica de datos, automatización y estado de disponibilidad.
- **Tipografía técnica en tres roles**: `Space Grotesk` (display/titulares/métricas), `Geist` (interfaz y cuerpo) y `Geist Mono` (etiquetas técnicas, badges de stack, fechas y datos tabulares).

---

## 2. Paleta de Colores

### 2.1 Tokens Semánticos

| Token | Hex | Rol / Uso Principal |
| :--- | :--- | :--- |
| `primary` | `#ADC6FF` | Enlaces destacados, iconos técnicos, hover del CTA primario, etiquetas Full-Stack |
| `on-primary` | `#002E6A` | Texto/icono sobre `primary` |
| `primary-container` | `#4D8EFF` | Fondo de botones primarios, tab activo, avatar de marca (`AM`), nodo activo en timeline |
| `on-primary-container` | `#001C46` | Texto/icono de alto contraste sobre `primary-container` |
| `secondary` | `#4EDEA3` | Métricas de impacto, badge de disponibilidad, etiquetas Data/BI/Automatización, certificaciones |
| `on-secondary` | `#003824` | Texto/icono sobre `secondary` |
| `secondary-container` | `#00A572` | Contenedor de acento esmeralda secundario |
| `on-secondary-container` | `#002114` | Texto/icono sobre `secondary-container` |
| `tertiary` | `#FFB786` | Acento terciario cálido (uso reservado) |
| `on-tertiary` | `#502400` | Texto sobre `tertiary` |
| `error` | `#FFB4AB` | Estados de error y validación negativa |
| `on-error` | `#690005` | Texto sobre `error` |

### 2.2 Jerarquía de Superficies y Neutros

La separación espacial se logra alternando bandas y elevando contenedores progresivamente desde el nivel más bajo al más alto:

| Nivel | Token | Hex | Uso en la Interfaz |
| :--- | :--- | :--- | :--- |
| Fondo base | `background` / `surface` / `surface-dim` | `#0B1326` | Secciones Hero, Stack Tecnológico y Contacto |
| Nivel más bajo | `surface-container-lowest` | `#060E20` | Navbar sticky, Footer, secciones alternas (Proyectos, Experiencia), fondo de inputs y thumbnails |
| Nivel bajo | `surface-container-low` | `#131B2E` | Panel de métricas Hero, tarjetas de Stack, contenedor de Tabs, aside de Certificaciones, card del Formulario, footer de Project Cards |
| Nivel estándar | `surface-container` | `#171F33` | Tarjetas de Proyecto, tarjetas de Hitos de Experiencia, ítems de métricas, píldoras de tecnologías en Stack, botones secundarios |
| Nivel alto | `surface-container-high` | `#222A3D` | Badges de estado y tecnología, botón *Descargar CV*, hover de botones secundarios y tabs inactivos |
| Nivel más alto | `surface-container-highest` | `#2D3449` | Contenedores destacados de máxima elevación tonal |
| Superficie brillante | `surface-bright` | `#31394D` | Estados destacados de superficie |
| Texto principal | `on-background` / `on-surface` | `#DAE2FD` | Titulares, nombres, valores de métricas, texto de inputs |
| Texto secundario | `on-surface-variant` | `#C2C6D6` | Párrafos descriptivos, enlaces inactivos de navegación, labels de formulario |
| Borde activo / placeholder | `outline` | `#8C909F` | Placeholders de inputs, borde en hover de tarjetas y botones secundarios, hito histórico antiguo |
| Borde estructural | `outline-variant` / `surface-variant` | `#424754` | Bordes de tarjetas, inputs, separadores entre secciones (`border-b`) y línea vertical del timeline |
| Superficie inversa | `inverse-surface` | `#DAE2FD` | Tooltips o elementos invertidos |
| Texto inverso | `inverse-on-surface` | `#283044` | Texto sobre `inverse-surface` |

```yaml
colors:
  primary: "#ADC6FF"
  on-primary: "#002E6A"
  primary-container: "#4D8EFF"
  on-primary-container: "#001C46"
  secondary: "#4EDEA3"
  on-secondary: "#003824"
  secondary-container: "#00A572"
  on-secondary-container: "#002114"
  tertiary: "#FFB786"
  on-tertiary: "#502400"
  error: "#FFB4AB"
  on-error: "#690005"
  background: "#0B1326"
  on-background: "#DAE2FD"
  surface: "#0B1326"
  surface-dim: "#0B1326"
  surface-bright: "#31394D"
  surface-container-lowest: "#060E20"
  surface-container-low: "#131B2E"
  surface-container: "#171F33"
  surface-container-high: "#222A3D"
  surface-container-highest: "#2D3449"
  on-surface: "#DAE2FD"
  surface-variant: "#424754"
  on-surface-variant: "#C2C6D6"
  outline: "#8C909F"
  outline-variant: "#424754"
  inverse-surface: "#DAE2FD"
  inverse-on-surface: "#283044"
```

---

## 3. Tipografía e Iconografía

### 3.1 Familias Tipográficas

- **Display / Headline / Metric (`font-display`, `font-headline`, `font-metric`):** `Space Grotesk` (weights `500`, `600`, `700`) — Carácter geométrico y técnico para titulares de impacto, títulos de tarjetas y cifras clave.
- **Body / Title / UI (`font-body`, `font-title`):** `Geist` (weights `400`, `500`, `600`, `700`) — Alta legibilidad en pantalla para párrafos, navegación, formularios y botones.
- **Label / Mono (`font-label`):** `Geist Mono` (weights `400`, `500`, `600`) — Precisión técnica para badges de stack, categorías en mayúsculas, métricas de impacto, fechas y etiquetas de inputs.
- **Iconografía:** `Material Symbols Outlined` (pesos `100..700`, `FILL 0..1`) para iconos de UI (`download`, `arrow_downward`, `terminal`, `trending_up`, `speed`, `bolt`, `savings`, `north_east`, `code`, `database`, `cloud_done`, `verified`, `mail`, `schedule`, `send`, `check_circle`, `close`), más SVGs limpios de `16x16` para logotipos sociales (GitHub, LinkedIn).

### 3.2 Escala Tipográfica

| Token | Familia | Tamaño | Line Height | Peso | Letter Spacing | Uso |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `display-lg` | Space Grotesk | `56px` | `62px` | `700` | `-1.2px` | H1 Hero en desktop (`lg:`) |
| `display-lg-mobile` | Space Grotesk | `32px` | `38px` | `700` | `-0.6px` | H1 Hero en móvil/tablet |
| `headline-lg` | Space Grotesk | `36px` | `44px` | `700` | `-0.5px` | H2 títulos de sección en desktop (`lg:`) |
| `headline-lg-mobile` | Space Grotesk | `28px` | `34px` | `700` | `-0.3px` | H2 títulos de sección en móvil/tablet |
| `headline-md` | Space Grotesk | `24px` | `32px` | `600` | `-0.2px` | Subtítulos de sección destacados |
| `title-lg` | Space Grotesk | `20px` | `28px` | `600` | `0` | H3 títulos de tarjetas (proyectos, stack, experiencia, certificaciones) |
| `title-md` | Geist | `16px` | `24px` | `600` | `0` | Marca navbar, nombre de empresa, títulos de certificaciones |
| `body-lg` | Geist | `18px` | `28px` | `400` | `0` | Párrafo introductorio en Hero (`max-w-prose`) |
| `body-md` | Geist | `15px` | `24px` | `400` | `0` | Cuerpo estándar en tarjetas, subtítulos de sección, inputs y contacto |
| `body-sm` | Geist | `13px` | `20px` | `400` | `0` | Texto de apoyo en métricas, hints, avisos de toast y feedback |
| `label-lg` | Geist | `14px` | `20px` | `500` | `0` | Enlaces de navbar, botones, tabs y enlaces de proyectos (`Ver Demo`, `Código`) |
| `label-md` | Geist Mono | `12px` | `16px` | `500` | `0.3px` | Badges de estado y stack, categorías, métricas en footer, fechas de timeline, labels de formulario |
| `label-sm` | Geist Mono | `11px` | `16px` | `500` | `0.4px` | Micro-etiquetas técnicas |
| `metric-lg` | Space Grotesk | `36px` | `42px` | `700` | `-0.5px` | Cifras KPI en panel Hero desktop (`tabular-nums`) |
| `metric-lg-mobile` | Space Grotesk | `28px` | `34px` | `700` | `0` | Cifras KPI en panel Hero móvil (`tabular-nums`) |

> **Regla numérica:** Todas las cifras, rangos de fechas y métricas de rendimiento deben aplicar `tabular-nums` (`font-variant-numeric: tabular-nums`).

---

## 4. Layout, Retícula y Espaciado

El layout se basa en un contenedor centrado con ancho máximo de **`1200px`** (`max-w-[1200px] mx-auto`) y una escala de espaciado estricta en múltiplos de `4px` / `8px`.

### 4.1 Tokens de Espaciado

```yaml
spacing:
  gutter-xs: 4px    # Micro-espacios internos (título + subtítulo, icono + etiqueta)
  gutter-sm: 8px    # Gaps compactos (badges, botones, listas internas)
  gutter-md: 16px   # Padding de sub-tarjetas, campos de formulario y grupos de botones
  gutter-lg: 24px   # Padding de tarjetas principales y gutters de grilla
  gutter-xl: 32px   # Padding horizontal desktop (lg:px-gutter-xl) y separación entre header de sección y contenido
  section: 96px     # Padding vertical de secciones en desktop (lg:py-section)
  page-margin: 24px # Margen lateral base en móvil/tablet (px-page-margin)
```

### 4.2 Comportamiento Responsivo

- **Desktop (`>= 1024px` / `lg:`):**
  - Retícula de 12 columnas (`grid-cols-12`) con gutters de `24px`–`32px`.
  - Padding vertical de sección: `96px` (`py-section`).
  - Padding horizontal de contenedor: `32px` (`lg:px-gutter-xl`).
- **Tablet (`768px`–`1023px` / `md:`):**
  - Navegación completa visible en header (`md:flex`).
  - Grid de proyectos en 2 columnas (`md:grid-cols-2`), campos Nombre/Correo en 2 columnas (`md:grid-cols-2`).
- **Mobile (`< 768px`):**
  - Colapso limpio a 1 columna, margen lateral fijo de `24px` (`px-page-margin`), padding vertical de sección de `64px` (`py-16`).

---

## 5. Elevación, Profundidad y Formas

### 5.1 Elevación Tonal (Sin Sombras Pesadas)

- La profundidad se construye mediante contraste tonal entre `surface-container-lowest` (`#060E20`), `surface` (`#0B1326`), `surface-container-low` (`#131B2E`), `surface-container` (`#171F33`) y `surface-container-high` (`#222A3D`).
- Cada sección se delimita con `border-b border-outline-variant` (`1px solid #424754`).
- Las tarjetas emplean bordes sutiles `border border-outline-variant`, transitando a `hover:border-outline` en tarjetas interactivas.
- La barra de navegación fija (`sticky top-0 z-50`) usa `bg-surface-container-lowest` con borde inferior `border-b border-outline-variant`.

### 5.2 Radios de Borde (`borderRadius`)

```yaml
rounded:
  sm: 6px       # Badges de tecnología (badge-tech)
  DEFAULT: 8px  # Botones, inputs, tabs, sub-tarjetas internas, links sociales
  md: 12px      # Tarjetas de proyecto, tarjetas de stack, hitos del timeline, contenedor de tabs, card de formulario
  lg: 16px      # Panel de métricas clave en Hero
  xl: 24px      # Contenedores especiales amplios
  full: 9999px  # Badge de estado (badge-status), puntos indicadores y nodos del timeline
```

---

## 6. Movimiento y Micro-interacciones

Transiciones rápidas y funcionales que animan exclusivamente color, borde, `transform` y `opacity`, respetando `prefers-reduced-motion`:

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 200ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
```

- **Focus accesible:** `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary` en botones/tabs y `focus:border-primary focus:ring-1 focus:ring-primary focus:outline-none` en campos de texto.

---

## 7. Jerarquía Visual y Arquitectura de Secciones

La página sigue una cadencia rítmica alternando fondos entre `surface` (`#0B1326`) y `surface-container-lowest` (`#060E20`) para distinguir bloques sin sobrecarga visual:

| Orden | Componente | ID Sección | Fondo | Layout Interno | Propósito y Jerarquía |
| :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | `Navbar` | `<header>` | `surface-container-lowest` | `h-20`, 3 zonas flex (`Brand`, `Nav`, `CTA`) + barra toast condicional | Navegación sticky (`Inicio`, `Proyectos`, `Stack Tecnológico`, `Experiencia`, `Contacto`), monograma `AM` en `primary-container` y CTA *Descargar CV* con notificación inline |
| 2 | `Hero` | `#inicio` | `surface` | Grid 12 cols (`7` texto + `5` panel KPI) | Badge de estado esmeralda, titular `display-lg`, propuesta de valor `body-lg`, CTAs primario (`Ver Proyectos`) y secundario (`Contactar`), más panel `RESUMEN DE IMPACTO` con 3 métricas (`+6 años`, `28`, `45+`) |
| 3 | `ProjectGrid` | `#proyectos` | `surface-container-lowest` | Header flex + Tabs horizontales + Grid `md:grid-cols-2` | Filtrado interactivo por categoría (`Todos`, `Full-Stack Web`, `Data & BI`, `Automatización`) y 4 tarjetas `card-action` con preview `h-52`, badge de categoría, título, descripción, stack badges y footer con métrica de impacto + enlaces `Ver Demo` / `Código` |
| 4 | `TechStack` | `#stack` | `surface` | Header + Grid `lg:grid-cols-3` | 3 tarjetas `card-elevated` (`Frontend / Backend`, `Bases de Datos`, `Analítica / Cloud`) con subtítulo técnico y sub-grid de 2 columnas con 6 tecnologías c/u e indicador de color por dominio (`primary` vs `secondary`) |
| 5 | `ExperienceTimeline` | `#experiencia` | `surface-container-lowest` | Grid 12 cols (`8` timeline vertical + `4` aside certificaciones) | Línea vertical izquierda (`border-l border-outline-variant`) con nodos circulares codificados por antigüedad (`primary-container` actual, `secondary` intermedio, `outline` previo) + panel lateral `Certificaciones` con icono `verified` |
| 6 | `ContactForm` | `#contacto` | `surface` | Grid 12 cols (`5` info + `7` formulario) | Titular, disponibilidad, correo directo y zona horaria a la izquierda; formulario limpio en `surface-container-low` con inputs en `surface-container-lowest`, confirmación inline y botón `Enviar Mensaje` |
| 7 | `Footer` | `<footer>` | `surface-container-lowest` | Flex horizontal responsivo (`py-8`) | Copyright en `Geist Mono` (`label-md`) y botones de acceso directo a GitHub y LinkedIn |

---

## 8. Catálogo de Componentes Canónicos

1. **Badge (`badge-status` / `badge-tech`)**
   - *Status:* `rounded-full bg-surface-container-high border border-outline-variant text-secondary` con punto `w-2 h-2 rounded-full bg-secondary` y texto `font-label text-label-md`.
   - *Tech:* `px-2.5 py-1 rounded-sm bg-surface-container-high text-on-surface-variant border border-outline-variant font-label text-label-md`.
2. **Button (`button-primary`, `button-secondary`, `button-with-icon`, `button-icon`)**
   - *Primary:* `bg-primary-container text-on-primary-container font-semibold hover:bg-primary rounded px-gutter-lg py-3`.
   - *Secondary:* `bg-surface-container text-on-surface border border-outline-variant font-medium hover:bg-surface-container-high hover:border-outline rounded px-gutter-lg py-3`.
   - *With Icon (CV):* `bg-surface-container-high text-primary border border-outline-variant hover:border-primary rounded px-gutter-md py-2.5`.
3. **Card (`card-elevated`, `card-action`)**
   - *Elevated (Stack):* `rounded-md bg-surface-container-low border border-outline-variant p-gutter-lg`.
   - *Action (Proyectos):* `rounded-md bg-surface-container border border-outline-variant overflow-hidden hover:border-outline` con cabecera visual `h-52` y footer `bg-surface-container-low border-t border-outline-variant`.
4. **Input Field (`input-field-text`)**
   - Label en `font-label text-label-md text-on-surface-variant`; control en `rounded bg-surface-container-lowest border border-outline-variant text-on-surface placeholder:text-outline focus:border-primary focus:ring-1 focus:ring-primary`.
5. **Tabs (`tabs-horizontal`)**
   - Contenedor `p-1.5 rounded-md bg-surface-container-low border border-outline-variant`; tab activo en `bg-primary-container text-on-primary-container font-semibold`; inactivo en `text-on-surface-variant hover:text-on-surface hover:bg-surface-container-high`.

---

## 9. Voz, Contenido y Accesibilidad

- **Tono:** Directo, técnico, orientado a resultados medibles y en español profesional. Sin adjetivos vacíos ni hipérboles.
- **Acciones:** Verbos claros y concretos (`Ver Proyectos`, `Descargar CV`, `Contactar`, `Enviar Mensaje`, `Ver Demo`, `Código`).
- **Métricas:** Cifras verificables con formato `tabular-nums` (`+6 años`, `28`, `45+`, `-54% tiempo de cierre`, `12M filas en 1.8s`, `32h/mes ahorradas`, `-27% gasto cloud`).
- **Accesibilidad:** HTML semántico (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<aside>`, `<footer>`), roles ARIA en tabs (`role="tablist"`, `role="tab"`, `aria-selected`), `role="status"` en badges y feedback, atributos `aria-hidden="true"` en iconos decorativos y contraste AA/AAA verificado en modo oscuro.
