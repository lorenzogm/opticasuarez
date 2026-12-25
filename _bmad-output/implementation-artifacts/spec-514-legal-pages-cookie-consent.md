---
title: "Avisos legales, privacidad y consentimiento de cookies"
type: "feature"
created: "2026-12-21"
status: "done"
baseline_commit: "5dcd9b9ffc2300b15a3bb2be597583306a2e76ac"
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
- [x] `apps/web/src/routes/{aviso-legal,privacidad,cookies}.tsx` — crear las páginas legales y metadatos SEO — cubrir LSSI/RGPD y cookies conocidas.
- [x] `apps/web/src/components/{cookie-consent,site-footer}.tsx` y `apps/web/src/routes/__root.tsx` — controlar GTM con consentimiento persistente y enlaces globales — impedir escritura analítica previa a la aceptación.
- [x] `apps/web/src/components/sections/section-contact-form.tsx` y `apps/web/src/components/book/contact-details.tsx` — añadir aviso RGPD enlazado y casilla requerida — hacer visible la información al recoger datos.
- [x] Añadir pruebas focalizadas para preferencias, rutas/footer y formularios — asegurar los estados iniciales, aceptación, rechazo y cambio.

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

## Suggested Review Order

**Consent gating**

- Start at the root mount: consent is global, while GTM is absent from initial HTML.
  [`__root.tsx:171`](../../apps/web/src/routes/__root.tsx#L171)
- Review equal first-layer choices, configuration, and fail-closed storage handling.
  [`cookie-consent.tsx:51`](../../apps/web/src/components/cookie-consent.tsx#L51)
- Verify 12-month expiry, explicit loading, pending-script cancellation, and analytics cookie removal.
  [`cookie-consent.ts:137`](../../apps/web/src/lib/cookie-consent.ts#L137)
- Rejection updates consent and removes known Google Analytics cookies.
  [`cookie-consent.ts:167`](../../apps/web/src/lib/cookie-consent.ts#L167)

**Booking privacy**

- Shared unchecked notice makes privacy consent required during data capture.
  [`privacy-consent-field.tsx:34`](../../apps/web/src/components/privacy-consent-field.tsx#L34)
- Consent crosses to confirmation in history state, avoiding new URL parameters.
  [`contact-details.tsx:149`](../../apps/web/src/components/book/contact-details.tsx#L149)
- Confirmation blocks missing consent and passes the value to the server action.
  [`confirmation.tsx:83`](../../apps/web/src/components/book/confirmation.tsx#L83)
- The action validator rejects absent or unchecked privacy consent server-side.
  [`booking-validation.ts:14`](../../apps/web/src/lib/booking-validation.ts#L14)

**Legal information and navigation**

- Verify the identified owner, professional details, and both published locations.
  [`aviso-legal.tsx:24`](../../apps/web/src/routes/aviso-legal.tsx#L24)
- Review collected data, purposes, recipients, retention, and rights.
  [`privacidad.tsx:52`](../../apps/web/src/routes/privacidad.tsx#L52)
- Check exact Google Analytics cookie names, technical storage, and durations.
  [`cookies.tsx:108`](../../apps/web/src/routes/cookies.tsx#L108)
- Footer links expose legal pages and reopen settings globally.
  [`site-footer.tsx:12`](../../apps/web/src/components/site-footer.tsx#L12)
- Sitemap advertises all three legal routes to search engines.
  [`sitemap.xml.ts:14`](../../apps/web/server/routes/sitemap.xml.ts#L14)

**Verification and route registration**

- Cookie tests cover default denial, configuration, revocation, and storage failures.
  [`cookie-consent.test.tsx:39`](../../apps/web/src/components/cookie-consent.test.tsx#L39)
- Booking tests cover unchecked capture and server-side validation.
  [`contact-details.test.tsx:33`](../../apps/web/src/components/book/contact-details.test.tsx#L33)
- TanStack generated the new legal route registrations automatically.
  [`routeTree.gen.ts:17`](../../apps/web/src/routeTree.gen.ts#L17)
