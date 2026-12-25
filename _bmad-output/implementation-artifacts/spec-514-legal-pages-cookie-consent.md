---
title: "Avisos legales, privacidad y consentimiento de cookies"
type: "feature"
created: "2026-12-21"
status: "ready-for-dev"
baseline_commit: "7f34899"
context: []
---

<frozen-after-approval reason="human-owned intent — do not modify unless human renegotiates">

## Intent

**Problem:** El sitio no ofrece las páginas legales requeridas ni enlaces globales a ellas. Google Tag Manager se carga antes de obtener consentimiento, y los formularios no presentan un aviso RGPD visible y controlado.

**Approach:** Publicar Aviso Legal, Privacidad y Cookies con metadatos SEO; incorporar un gestor global que bloquee GTM hasta aceptación explícita, permita rechazar o configurar y se pueda reabrir desde el footer; informar y solicitar confirmación en los formularios de contacto y cita.

## Boundaries & Constraints

**Always:** El estado inicial es sin analítica; no cargar GTM hasta aceptar analytics. Hacer accesibles las opciones de aceptación, rechazo y configuración. Presentar los datos del titular aportados por el negocio y la colegiación publicada en la página oficial del negocio: Juan Pedro Toledano Bermejo, NIF 77340653-W, Diplomado en Óptica y Optometría, colegiado 19.351. Mantener los dos centros y contactos existentes.

**Ask First:** Ninguna decisión adicional dentro del alcance confirmado.

**Never:** No inventar identidad, bases jurídicas ni datos profesionales; no introducir dependencias; no usar consentimiento analítico como condición para formular consultas o citas.

## I/O & Edge-Case Matrix

| Scenario | Input / State | Expected Output / Behavior | Error Handling |
|----------|--------------|---------------------------|----------------|
| Primera visita | Sin decisión guardada | GTM no se solicita; banner ofrece aceptar, rechazar y configurar | Si almacenamiento local falla, mantener analítica deshabilitada |
| Aceptación | Usuario acepta analítica | Guardar preferencia y cargar GTM | Evitar insertar el script más de una vez |
| Rechazo o revocación | Usuario rechaza o cambia una aceptación | Guardar rechazo, cerrar futuras cargas y retirar cookies analíticas conocidas | No afectar cookies técnicas |
| Formularios | Casilla sin marcar | No permitir continuar/enviar; mostrar enlace a privacidad | Casilla sin premarcar |

</frozen-after-approval>

## Code Map

- `apps/web/src/routes/__root.tsx` — documento global y carga actual de GTM.
- `apps/web/src/components/site-footer.tsx` — navegación global y control para reabrir preferencias.
- `apps/web/src/components/sections/section-contact-form.tsx` — formulario de contacto.
- `apps/web/src/components/book/contact-details.tsx` — captación de datos de cita.
- `apps/web/src/lib/seo.ts` — helper para canonical y metadatos de páginas.
- `apps/web/src/routes/routeTree.gen.ts` — árbol generado automáticamente por TanStack Router.

## Tasks & Acceptance

**Execution:**
- [ ] `apps/web/src/routes/{aviso-legal,privacidad,cookies}.tsx` — crear las páginas legales y metadatos SEO — cubrir LSSI/RGPD y cookies conocidas.
- [ ] `apps/web/src/components/{cookie-consent,site-footer}.tsx` y `apps/web/src/routes/__root.tsx` — controlar GTM con consentimiento persistente y enlaces globales — impedir escritura analítica previa a la aceptación.
- [ ] `apps/web/src/components/sections/section-contact-form.tsx` y `apps/web/src/components/book/contact-details.tsx` — añadir aviso RGPD enlazado y casilla requerida — hacer visible la información al recoger datos.
- [ ] Añadir pruebas focalizadas para preferencias, rutas/footer y formularios — asegurar los estados iniciales, aceptación, rechazo y cambio.

**Acceptance Criteria:**
- Given una primera visita sin decisión, when se abre cualquier ruta, then no se solicita GTM ni se crean cookies analíticas y el banner permite aceptar, rechazar o configurar.
- Given una elección guardada, when se navega de nuevo, then la elección se respeta y el usuario puede reabrir y cambiar preferencias desde el footer.
- Given cualquier ruta legal, when se solicita su URL canónica, then responde con su contenido y metadatos SEO indexables.
- Given los formularios de contacto o cita, when falta marcar la casilla de información/aceptación, then no se puede enviar o continuar y se ofrece el enlace a privacidad.

## Verification

**Commands:**
- `pnpm exec vitest run --project opticasuarez-web` — pruebas web focalizadas pasan.
- `pnpm check` — tipos, lint, pruebas y build pasan.
- `pnpm build` — build de producción pasa.
