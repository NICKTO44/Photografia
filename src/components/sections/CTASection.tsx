// Punto de anclaje para el scroll del botón "BOOK A SESSION" del Hero.
// Los botones de contacto (WhatsApp/Instagram) ahora viven como widget
// flotante fijo en el layout (ver FloatingContactButtons.tsx), visible
// en todas las páginas — por eso esta sección no tiene contenido ni alto.
export function CTASection() {
  return <div id="contact" aria-hidden="true" />
}