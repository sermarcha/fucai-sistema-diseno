# FUCAI — Aplicaciones AppSheet

Branding de marca para las apps AppSheet de FUCAI. Para **sintaxis de expresiones y fórmulas** (app formulas, valores iniciales, columnas virtuales, restricciones, deep links, selectores), usa el skill `appsheet-fundacion-caminos-de-identidad`. Este archivo cubre solo la identidad visual.

## Color
- **Primario de la app:** naranja `#E94513` (acciones primarias, encabezados, acentos, barra superior).
- **Superficies:** blanco y arena `#EDE8D3` / arena claro `#F6F3E9`. Fondo general claro, nunca naranja como fondo general.
- **Verde `#2D6A4F` solo** en módulos/vistas de territorio, naturaleza o medio ambiente (p. ej. monitoreo de chagras, seguimiento ambiental). No intercambiable con el naranja.
- Proporción 60-25-10-5: superficies claras dominan; naranja como acento; verde solo en lo territorial.

## Tipografía
- AppSheet **no** dispone de Space Grotesk. Usa **Roboto** como sustituto más cercano (geométrico, limpio, disponible en la plataforma) para títulos/encabezados. Cuerpo en la fuente del sistema de AppSheet.

## Diseño de vistas (minimalista)
- Un foco por vista; evita el color denso y los íconos saturados.
- Íconos en estilo outline, en naranja/negro; verde solo en lo ambiental.
- Encabezados de tabla/tarjeta en naranja con texto blanco; filas/tarjetas alternas en arena claro.
- Acciones primarias en naranja; secundarias con contorno naranja sobre fondo claro.
- Datos: una serie → naranja; serie territorial → verde; ejes/etiquetas en grises de soporte.

## Logo y marca
- Logo de la app / ícono de inicio: usa la "F" naranja sobre blanco (coherente con el favicon web). En cabeceras sobre fondo naranja, usa `logo_blanco.png`; sobre fondo claro, `logo_naranja.png`.
- Mantén el slogan *Nuestro centro es la periferia* en la pantalla "Acerca de" / pie de la app.

## Estados de registro (el patrón más usado)

Aprobaciones, envíos, seguimiento. Se arma con **format rules** por valor de
columna —ícono + color de texto—, nunca con fondos de fila de color, que rompen
la proporción 60-25-10-5.

| Estado | Ícono | Etiqueta | Color |
|--------|-------|----------|-------|
| Aprobado / Completo | check | «Aprobado» | `#000000` |
| Pendiente / En preparación | reloj | «Pendiente» | `#666666` |
| Requiere atención | triángulo | «Revisar» | `#E94513` |
| Rechazado / Vencido | círculo con aspa | «Rechazado» | `#C13A10` |

**El éxito no es verde**, y en AppSheet es donde más importa: un módulo de chagras
tiene registros territoriales y registros aprobados, y el verde ya significa
territorio. El color va en el ícono; la etiqueta, en negro.

## Maquetación: lo que AppSheet decide por ti
AppSheet **no expone breakpoints**. El número de columnas lo decide el ancho de pantalla del dispositivo; lo único configurable es el **ancho de columna** (`Default` / `Narrow` / `Wide`) y, en vistas de detalle, un diseño multicolumna de **máximo 3 columnas** en escritorio. No intentes imponer una grilla: no hay dónde.

Lo que sí controlas es el ritmo del contenido, y ahí aplica la escala de pantalla del sistema (4·8·12·16·24·32·48 px). Ver `references/typography-layout.md`.

## Accesibilidad
- Contraste mínimo 4.5:1 en texto de cuerpo; naranja↔blanco solo en títulos grandes.
- Nunca transmitir estado/categoría solo por color: acompaña con etiqueta o ícono.
- **Foco visible** en la navegación por teclado del cliente web. El anillo del sistema es **negro**, 2 px con 2 px de separación; sobre fondos oscuros, blanco. Ver `06_accesibilidad/estandar-accesibilidad.md`.
- **Series de datos:** sobre fondo claro usa los pasos 1–3 de la rampa (más allá no alcanzan 3:1 contra el blanco); el negro nunca es serie.

## Voz
Etiquetas, mensajes y textos de la app siguen `references/voice-tone.md`: sencillo, cercano, comunidades como protagonistas; evita "beneficiarios", "intervenir", etc.
