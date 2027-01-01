import { DEFAULT_WHATSAPP_MESSAGE, STUDIO, whatsappHref } from "@/lib/contact";
import { trackEvent } from "@/lib/analytics";

export function WhatsAppButton({
  href,
  label = "WhatsApp",
  className,
}: {
  href?: string;
  label?: string;
  className?: string;
}) {
  return (
    <a
      href={href ?? whatsappHref(DEFAULT_WHATSAPP_MESSAGE)}
      target="_blank"
      rel="noreferrer"
      className={className}
      onClick={() => trackEvent("whatsapp_click", { destination: href ? "property" : "general" })}
    >
      <WhatsAppIcon className="size-4" />
      {label}
    </a>
  );
}

export function WhatsAppFab() {
  return (
    <a
      href={whatsappHref(DEFAULT_WHATSAPP_MESSAGE)}
      target="_blank"
      rel="noreferrer"
      aria-label={`WhatsApp ${STUDIO.whatsapp.display}`}
      className="fixed right-4 bottom-24 z-50 flex size-14 items-center justify-center rounded-full bg-gold text-ink shadow-border-hover transition-transform duration-fast ease-out hover:scale-105"
      onClick={() => trackEvent("whatsapp_click", { destination: "floating" })}
    >
      <WhatsAppIcon className="size-7" />
    </a>
  );
}

export function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M12.04 2C6.58 2 2.15 6.4 2.15 11.84c0 1.74.46 3.44 1.34 4.94L2 22l5.37-1.4a10 10 0 0 0 4.67 1.18h.01c5.46 0 9.89-4.4 9.89-9.84C21.94 6.4 17.5 2 12.04 2m0 17.97h-.01a8.1 8.1 0 0 1-4.13-1.13l-.3-.18-3.19.83.85-3.1-.19-.32a8.07 8.07 0 0 1-1.24-4.3c0-4.47 3.66-8.1 8.17-8.1 4.18 0 7.58 3.37 7.58 7.52 0 4.47-3.66 8.1-8.14 8.1m4.47-6.06c-.24-.12-1.44-.71-1.66-.79-.22-.08-.39-.12-.55.12s-.64.79-.78.95-.29.18-.53.06a6.6 6.6 0 0 1-1.94-1.2 7.3 7.3 0 0 1-1.34-1.67c-.14-.24 0-.37.1-.49.11-.11.24-.29.37-.43s.16-.24.24-.41.04-.3-.02-.43c-.06-.12-.55-1.32-.75-1.8-.2-.48-.4-.41-.55-.42h-.47c-.16 0-.43.06-.65.3s-.86.84-.86 2.04.88 2.36 1 2.53c.12.16 1.73 2.63 4.19 3.69.59.25 1.04.4 1.4.52.59.19 1.12.16 1.54.1.47-.07 1.44-.59 1.64-1.16.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.47-.29" />
    </svg>
  );
}
