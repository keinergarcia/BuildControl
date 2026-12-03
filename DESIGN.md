# DESIGN.md — BuildControl

> Contrato visual del rediseño de la landing pública. Cualquier cambio de dirección se registra aquí antes de tocar la UI. Alcance: `src/features/landing/**` y `public/landing/**`. No se modifican autenticación, dashboard, datos, Supabase ni lógica de negocio.

## 1. Context

- **Product:** BuildControl, SaaS de gestión, administración y control financiero de obras de construcción.
- **One-line description:** Presupuesto, gastos, trabajadores y avance de obra en una sola plataforma.
- **Audience:** ingenieros civiles, contratistas, maestros de obra y empresas constructoras de Colombia que ya trabajan con presupuestos en COP.
- **Primary job of the first screen:** explicar en menos de diez segundos qué controla BuildControl y llevar a la persona a crear una cuenta o iniciar sesión.
- **Primary conversion or action:** `Gestionar mi obra` → `/login?mode=register`. Acciones secundarias: `Conocer BuildControl` → `#soluciones`, `Iniciar sesión` → `/login`.
- **Brand attributes:** industrial, preciso, sobrio, humano, financieramente serio.
- **What this is deliberately not:** una plantilla SaaS de tarjetas y degradados, un render 3D, una ilustración, una página de constructora con fotos de stock sonrientes, un dashboard genérico de analítica.

## 2. Art direction

- **Concept:** “La oficina de obra al final del día”. La página se comporta como el centro de control de una constructora: grafito profundo, fotografía documental, retícula técnica de plano, verde lima como señal de seguridad y ámbar como aviso de presupuesto. La composición es editorial y asimétrica; la fotografía ocupa el lado derecho del hero y el dato ocupa el resto. Nada flota porque sí: cada tarjeta representa una decisión de obra.
- **Visual references:** la contención tipográfica y el uso de fotografía de figma.com; la tensión entre dato y escala de x.ai; la señalética de obra (cinta, malla, casco, chaleco) y los planos de estructura como vocabulario gráfico. No se copia código, copy ni efectos de esas referencias.
- **Subject-world cues:** concreto, acero de refuerzo, malla metálica, andamios, casco blanco, chaleco reflectivo, planos doblados, recibos, presupuestos, cierres de obra.
- **Composition strategy:** image-led + data-led. Hero 7/5 con fotografía full-bleed a la derecha; secciones alternadas 5/7 y 7/5; una sección de sistema a ancho completo; una banda lima de cierre. Bordes izquierdo y derecho siempre alineados a la misma retícula.
- **What makes this identity impossible to swap onto a competitor:** la combinación de fotografía documental de obra real, la retícula de plano, el lima de seguridad usado solo como señal y un panel de control construido con la estructura real del producto (presupuesto, ejecutado, utilidad, avance, equipo). El conjunto no se sostiene si se cambia el logo por el de otro SaaS.

## 3. Palette

| Token | Value | Role | Contrast on background |
| --- | --- | --- | --- |
| `--bc-graphite` | `#101714` | Fondo de página | — |
| `--bc-surface` | `#151E19` | Paneles y superficies | 1.07:1 (superficie) |
| `--bc-surface-2` | `#1B2721` | Superficie elevada, inputs del mock | — |
| `--bc-paper` | `#F2F4EF` | Texto principal | 16.42:1 |
| `--bc-mist` | `#B8C1BA` | Texto secundario | 9.85:1 |
| `--bc-steel` | `#87938C` | Metadatos, bordes, texto terciario | 5.70:1 |
| `--bc-lime` | `#C7F36B` | Acción primaria, señal, foco | 14.26:1 |
| `--bc-lime-dim` | `#A9D95A` | Hover del lima | — |
| `--bc-amber` | `#E5BA6C` | Aviso de desviación / presupuesto | 10.02:1 |
| `--bc-line` | `rgba(242,244,239,0.12)` | Divisores y bordes | — |
| `--bc-line-strong` | `rgba(242,244,239,0.22)` | Bordes de foco y paneles | — |

- El fondo del sitio privado y el tema global **no se tocan**. Estos tokens viven dentro de `.bc-landing`.
- Dark mode strategy: la landing es dark-only por decisión de marca. No se ofrece tema claro en esta superficie.
- El lima no se usa como fondo de secciones completas salvo en la banda final de CTA; el ámbar solo aparece en datos de desviación y en detalles de la fotografía.

## 4. Typography

- **Display family:** Archivo (variable, Google Fonts), `font-stretch: 112%`, pesos 600-700. Aporta anchura industrial y una voz propia.
- **Body family:** Archivo, pesos 400-600. **Regla del cliente:** la landing y las pantallas de acceso usan una sola familia tipográfica; no se mezclan Inter, JetBrains Mono ni una segunda display. Los datos usan Archivo con `font-variant-numeric: tabular-nums`.
- **Mono family:** no se usa en la landing ni en el acceso. El resto del producto conserva su tipografía de interfaz.
- **Loading strategy:** Archivo se carga desde `landing.css` y `auth.css` con `display=swap` y el preconnect existente. Inter y JetBrains Mono siguen disponibles para el producto privado, pero no se usan en estas superficies públicas.

| Role | Size | Weight | Line height | Tracking | Use |
| --- | --- | --- | --- | --- | --- |
| Display / H1 | `clamp(2.75rem, 4.6vw, 5rem)` | 650 | 0.98 | -0.035em | Hero |
| H2 | `clamp(2rem, 3.4vw, 3.75rem)` | 600 | 1.04 | -0.03em | Secciones |
| H3 | `clamp(1.25rem, 1.5vw, 1.5rem)` | 600 | 1.2 | -0.015em | Funcionalidades |
| Body | 1rem–1.125rem | 400 | 1.65 | 0 | Lectura |
| Label | 0.75rem | 500 | 1.4 | 0.06em | Etiquetas de dato y microcopy |
| Caption | 0.6875rem | 500 | 1.4 | 0.06em | Metadatos y notas |

- **Body measure:** 48–62 caracteres; párrafos de sección máximo 58ch.
- **Responsive type strategy:** H1 baja a 2.75rem en 560px y a 2.45rem en 390px; H2 baja a 2rem; los párrafos nunca bajan de 16px. Las cifras del mock usan `clamp(9px, 0.85vw, 12px)`.
- **Fallback stack:** `"Archivo", "Inter", ui-sans-serif, system-ui, sans-serif`; `"Inter", ui-sans-serif, system-ui, sans-serif`; `"JetBrains Mono", ui-monospace, monospace`.

## 5. Space and grid

- **Spacing scale:** 4, 8, 12, 16, 24, 32, 48, 64, 80, 96, 128 px.
- **Section rhythm:** `clamp(4.5rem, 9vw, 8.5rem)` vertical; secciones compactas `clamp(3.5rem, 6vw, 6rem)`.
- **Container widths:** 1600px máximo; gutter `clamp(1.25rem, 4vw, 2.5rem)`. A 1920 px el contenedor mide 1600 y deja 160 px de margen por lado; la fotografía del hero es full-bleed al 58% del viewport. A 1440 px el contenedor mide 1345 y la página se siente llena, no centrada en una caja estrecha.
- **Grid:** 12 columnas, gap 24px. Hero 7/5; plataforma 5/7; rentabilidad 6/6; funcionalidades 7/5 + 5/7 + 12.
- **Alignment rules:** todo bloque arranca y termina en la misma línea de contenedor; no hay elementos “a medio camino” entre columnas. En móvil todo pasa a una columna, con botones a ancho completo por debajo de 560px.
- **Maximum content width for reading:** 58ch en párrafos; 72ch en el footer.

## 6. Surfaces

- **Radii scale:** 2px para detalles, 4px para paneles, 8px para el marco del mock, 999px solo para chips y avatares. No se usa el radio grande de tarjetas SaaS.
- **Border rules:** 1px `--bc-line`; hover `rgba(199,243,107,0.38)`; foco `--bc-lime` a 2px con offset 3px.
- **Elevation scale and purpose:** una sola sombra en el marco del mock (`0 30px 80px rgba(0,0,0,0.45)`) y una sombra suave en las tarjetas flotantes del hero. El resto se separa con borde y contraste, no con sombra.
- **Background treatments allowed:** retícula de plano al 3–5% de opacidad, viñeta fotográfica, bandas de superficie, una banda lima en el CTA.
- **Background treatments forbidden:** degradados violeta/azul, blobs, glassmorphism generalizado, tarjetas idénticas con sombra `rgba(0,0,0,.1)`, ruido o grano decorativo.

## 7. Components

| Component | Variants | States | Notes |
| --- | --- | --- | --- |
| Button | primary lima, secondary outline, dark sobre lima | default, hover (sube 2px), focus visible, active (baja 1px) | Alto mínimo 48px; icono 18px; nunca solo icono sin label. **Regla del cliente:** el botón primario lima usa texto e iconos en grafito `#101714`; nunca blanco sobre lima (contraste 14.26:1). |
| Auth panel | login, registro, recuperación | default, focus, loading, error, notice | Panel grafito con borde 1px, tick lima, labels visibles, inputs 48–50px y botón primario lima con texto grafito |
| Auth input | email, password, nombre | default, hover, focus, autofill | Fondo `#0c1210`, borde 1px, foco lima con halo de 3px; texto de 16px en móvil para evitar zoom |
| Nav link | desktop, móvil | default, hover (línea lima), focus visible, active | 44px de alto; el menú móvil es un diálogo full-screen con focus trap |
| Data card | hero flotante, panel de rentabilidad | estático, hover sutil | Fondo grafito, borde 1px, cifras en Archivo con tabular-nums; siempre con "Datos de ejemplo" cuando aplica |
| Feature panel | 7 col, 5 col, 12 col | default, hover (borde lima, −2px) | Sin sombra; borde superior como estructura, no como tarjeta |
| Tabs | Resumen, Gastos, Equipo | active, hover, focus, arrow keys | `role=tablist`, roving tabindex, panel `role=tabpanel` |
| App mock | Resumen, Gastos, Equipo | estático, cambio de tab | Marco con sidebar, KPIs, gráfico y tabla; `role=img` con resumen accesible |
| Footer link | — | default, hover, focus | 44px de alto; sin enlaces muertos |

## 8. Imagery and icons

- **Image sources and licensing:** fotografías reales de Pexels, licencia Pexels (uso comercial gratuito, sin atribución obligatoria). Se acreditan en una sola línea del footer.
  - Hero: James Frid / Pexels — dos ingenieros con cascos blancos y malla de obra.
  - Plataforma: Mikael Blomkvist / Pexels — ingeniera con casco blanco, chaleco y tablet.
  - Rentabilidad y acceso: Rodomir Chapygin / Pexels - estructura de concreto al atardecer. La misma foto se usa en el panel visual del login con un velo más profundo.
- **Art direction (crop, color, grain, treatment):** recorte vertical en el hero para conservar la puerta oscura a la izquierda como espacio negativo; tratamiento cálido y ligeramente desaturado; sin grano añadido. La foto de plataforma se recorta en 4/3 y se integra con un velo grafito; la misma foto de estructura se usa en el panel visual del acceso, con un velo más profundo y la marca encima.
- **Icon family and stroke:** Lucide React, stroke 1.75–2, tamaño 18–20px. Iconos solo cuando aclaran una función; nunca decorativos ni gigantes.
- **Illustration policy:** no hay ilustraciones, renders 3D ni imágenes generadas por IA. Los fragmentos de producto se construyen en HTML/CSS con datos de ejemplo.
- **Alt-text policy:** el hero describe la escena y el contexto; las fotos de sección describen la acción; los fragmentos de producto se resumen con `role=img` y `aria-label`, y su interior se marca `aria-hidden` para no saturar al lector de pantalla.

## 9. Motion

- **Principles:** el movimiento explica jerarquía o confirma una acción. Nada se mueve porque la página haga scroll.
- **Duration tokens:** 160ms (tab), 220ms (hover), 420ms (card), 700–900ms (hero), 1100ms (foto).
- **Easing/spring tokens:** `cubic-bezier(0.22, 1, 0.36, 1)` para entradas; `ease-out` para hover; sin rebotes.
- **Entrance strategy:** una sola secuencia de entrada en el hero (eyebrow → título → descripción → botones → foto → tarjetas). El panel de acceso entra con un fade/translate de 500 ms; el resto de la página no tiene fades al hacer scroll.
- **Hover/press strategy:** botones suben 2px y bajan 1px al presionar; tarjetas de funcionalidad suben 2px y cambian el borde; la foto de plataforma hace zoom 1.02 dentro de su marco; los enlaces dibujan una línea lima.
- **Scroll strategy:** sin parallax, sin scroll-jacking, sin reveals por sección. Solo el hero entra una vez y las tabs cambian con un fade/translate de 160ms.
- **Reduced-motion behavior:** `useReducedMotion` desactiva la secuencia del hero y los cambios de tab; el CSS global ya reduce animaciones y transiciones. Ningún contenido queda oculto si no hay animación.

## 10. Responsive

| Name | Width | Layout changes | Navigation |
| --- | --- | --- | --- |
| Mobile | 390 | Hero a una columna, foto full-bleed detrás del texto, tarjetas flotantes ocultas y tira de datos compacta; secciones a una columna; botones full width; mock sin sidebar; timeline vertical; auth a una columna con panel full-width | Menú full-screen; auth con brand compacta |
| Mobile small | 320 | Misma composición que 390 con gutter de 16px; sin scroll horizontal; auth con labels y CTA apilados | Menú full-screen |
| Tablet portrait | 768 | Hero a una columna con foto detrás; features 1 columna; plataforma y rentabilidad apiladas; tabs visibles; auth a una columna centrada de 480px | Menú full-screen; auth sin panel visual |
| Tablet landscape | 1024 | Hero 7/5 con tarjetas flotantes; features 7/5; plataforma 5/7; auth a una columna centrada | Nav desktop completa desde 901; auth sin panel visual |
| Desktop | 1440 | Hero 7/5; features 7/5 + 5/7 + 12; plataforma 5/7; rentabilidad 6/6; contenedor 1345px | Nav desktop; auth split 55/45 |
| Desktop large | 1920 | Hero 7/5; contenedor 1600px; título hasta 80px; fotografía full-bleed; mismas proporciones que 1440 | Nav desktop; auth split 55/45 |
| Desktop XL | 2560 | Contenedor 1600px centrado; la fotografía del hero sigue full-bleed; el resto conserva la composición | Nav desktop |

## 11. Accessibility commitments

- Target: WCAG 2.2 AA.
- Contrast verified: paper 16.42:1, mist 9.85:1, steel 5.70:1, lime 14.26:1, amber 10.02:1 sobre grafito; grafito sobre lima 14.26:1.
- Keyboard paths: skip link primero; nav desktop y móvil; menú móvil con focus trap, Escape y retorno de foco; tabs con flechas, Home y End; todos los CTAs son enlaces reales. En acceso: marca móvil, volver al inicio, nombre, email, contraseña, olvidé contraseña, enviar y cambio de modo en ese orden.
- Focus management: anillo lima de 2px con offset 3px; `scroll-margin-top` en secciones para que el header fijo no tape el destino; inputs de acceso con borde lima y halo de 3px al enfocar.
- Screen-reader notes: un solo H1 por pantalla; H2 por sección; H3 en funcionalidades; fotos con alt; mock y tarjetas ilustrativas con resumen accesible; iconos decorativos `aria-hidden`; errores de acceso con `role=alert` y avisos con `role=status`.
- Responsive verified: landing y acceso sin scroll horizontal a 1920, 1440, 1425, 1024, 768, 390 y 320; el contenedor de la landing es 1600 px máximo y el de acceso 440 px de panel.
- Reduced motion: respetado en Motion y CSS; el contenido es visible sin animación.
- Known exceptions: las cifras del mock y de las tarjetas son datos de ejemplo, no resultados reales; se etiquetan visiblemente.

## 12. Content and tone

- **Voice:** directa, técnica, sin épica de agencia. Habla de presupuesto, gasto, equipo, avance y rentabilidad; no de “transformar el futuro de la construcción”.
- **Headline style:** frases cortas, verbos en presente, una idea por línea. El H1 conserva el texto aprobado: “Construye con control. Invierte con inteligencia.”
- **CTA style:** verbo + objeto (“Gestionar mi obra”, “Crear cuenta”, “Conocer BuildControl”). Sin “Descubre más”, “Comenzar” a secas ni “Enviar”.
- **Words to avoid:** “revolucionario”, “sinergia”, “potencia”, “desbloquea”, “lleva tu obra al siguiente nivel”, “solución integral”, “transformación digital”.
- **Real content status:** copy aprobado por el brief para el hero; el resto es copy nuevo basado en módulos que existen en el proyecto (presupuestos, gastos, ingresos, retiros, trabajadores, pagos, materiales/documentos, reportes, avance). No se anuncian módulos inexistentes. Las cifras de producto son ilustrativas y se etiquetan. El acceso conserva los textos funcionales de login, registro y recuperación; solo se reescribieron las descripciones visibles para alinearlas con la landing.

## 13. Constraints and open questions

- **Technical constraints:** React 19, TypeScript, Vite, Tailwind 4, shadcn/ui, Motion, Supabase, TanStack Query, RHF, Zod. No se añaden dependencias. La landing se aísla con `.bc-landing` y `landing.css`; el acceso con `.bc-auth` y `auth.css`. No se toca `globals.css` ni el tema global. Las rutas `/login` y `/login?mode=register` se conservan exactamente y la lógica de `useAuth`, `signIn`, `signUp` y `requestPasswordReset` no se modificó.
- **Brand assets missing:** no hay manual de marca ni SVG oficial del logo en `public/`. Se construye un mark inline (casco geométrico + wordmark) coherente con la identidad existente; el logo `assets/logo.svg` es ámbar/azul y no se usa en la landing. El cliente debe entregar el SVG oficial si existe.
- **Figma source:** no se proporcionó enlace de Figma. El MCP de Figma no se usó; no se afirma haber leído un archivo.
- **Open questions:** confirmar si el cliente tiene fotografía propia de obra y equipo; sustituir las fotos de Pexels por esas imágenes cuando existan. Confirmar el correo o canal de soporte para el footer (no se inventa).
- **Decisions made without the user and why:** se eligió fotografía documental real en lugar de una imagen generada por IA porque el brief prohíbe la apariencia artificial y el proveedor de imagen no estaba disponible. Se usó una composición de dos ingenieros supervisando (901941) en el hero porque es la foto real más cinematográfica y con mejor espacio negativo; la foto de tablet (8961018) se reserva para la sección de plataforma. Se mantiene el copy del hero y se añaden secciones de "Cómo funciona" y "Vista del sistema" para que la navegación no tenga anclas muertas.
- **Client corrections incorporated:** una sola familia tipográfica (Archivo) en landing y acceso; botones primarios lima con texto e iconos grafito, nunca blancos; contenedor fluido que crece hasta 1600 px en 1920, 2300 px en 2560 y 3200 px en 4K para que la página no se vea pequeña ni centrada en monitores de 27" o 50"; acceso rediseñado con la misma identidad y la lógica de autenticación intacta.
