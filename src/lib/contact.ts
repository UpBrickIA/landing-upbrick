export const STUDIO = {
  email: "hola@upbrick.es",
  phoneEs: { display: "+34 910 000 444", tel: "+34910000444" },
  phoneCl: { display: "+56 9 8765 4321", tel: "+56987654321" },
  whatsapp: {
    e164: "56987654321",
    display: "+56 9 8765 4321",
  },
} as const;

export function whatsappHref(message: string) {
  return `https://wa.me/${STUDIO.whatsapp.e164}?text=${encodeURIComponent(message)}`;
}

export function whatsappForProperty(name: string, ref: string) {
  return whatsappHref(
    `Hola, les escribo desde UpBrick. Me interesa ${name} (${ref}). ¿Podemos coordinar una visita privada?`,
  );
}

export const DEFAULT_WHATSAPP_MESSAGE =
  "Hola, les escribo desde UpBrick. Quisiera hablar con el estudio.";
