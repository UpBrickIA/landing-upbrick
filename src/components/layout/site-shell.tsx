import { Link, useRouterState } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";
import { useFavorites } from "@/lib/favorites";
import { WhatsAppFab } from "@/components/layout/whatsapp-button";
import { STUDIO } from "@/lib/contact";

const NAV = [
  { to: "/", label: "Colección" },
  { to: "/favoritos", label: "Favoritos" },
  { to: "/contacto", label: "Contacto" },
] as const;

export function SiteShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-dvh flex-col bg-ink text-paper">
      <SiteHeader />
      <main className="flex-1">{children}</main>
      <SiteFooter />
      <WhatsAppFab />
    </div>
  );
}

function SiteHeader() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const [open, setOpen] = useState(false);
  const { ids } = useFavorites();

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ink/90 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <Link to="/" className="flex items-center gap-3" onClick={() => setOpen(false)}>
          <img src="/logo.png" alt="UpBrick" className="h-10 w-auto" />
          <span className="sr-only">UpBrick</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {NAV.map((item) => {
            const active =
              item.to === "/"
                ? pathname === "/"
                : pathname === item.to || pathname.startsWith(`${item.to}/`);
            return (
              <Link
                key={item.to}
                to={item.to}
                className={cn(
                  "relative text-xs tracking-brand uppercase transition-colors duration-fast ease-out",
                  active ? "text-gold" : "text-muted hover:text-paper",
                )}
              >
                {item.label}
                {item.to === "/favoritos" && ids.length > 0 ? (
                  <span className="ml-2 text-gold tabular-nums">{ids.length}</span>
                ) : null}
              </Link>
            );
          })}
        </nav>

        <button
          type="button"
          className="relative flex size-11 items-center justify-center text-gold md:hidden"
          aria-expanded={open}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open ? (
        <nav className="border-t border-line px-4 py-4 md:hidden">
          <ul className="flex flex-col">
            {NAV.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  onClick={() => setOpen(false)}
                  className="flex min-h-11 items-center text-sm tracking-brand uppercase text-paper"
                >
                  {item.label}
                  {item.to === "/favoritos" && ids.length > 0 ? (
                    <span className="ml-2 text-gold tabular-nums">{ids.length}</span>
                  ) : null}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      ) : null}
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-4 py-12 sm:px-6 md:flex-row md:items-end md:justify-between">
        <div className="space-y-3">
          <img src="/logo.png" alt="" className="h-14 w-auto opacity-90" />
          <p className="max-w-xs text-sm text-muted">
            Atelier inmobiliario. Residencias de autor en España y Chile.
          </p>
        </div>
        <div className="grid gap-1 text-sm text-muted">
          <p className="text-xs tracking-brand uppercase text-gold">Estudios</p>
          <p>Madrid · Serrano</p>
          <p>Barcelona · Provença</p>
          <p>Santiago · Vitacura</p>
          <a href="mailto:hola@upbrick.es" className="mt-2 text-paper hover:text-gold">
            hola@upbrick.es
          </a>
          <a
            href={`https://wa.me/${STUDIO.whatsapp.e164}`}
            className="text-paper hover:text-gold"
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp {STUDIO.whatsapp.display}
          </a>
        </div>
      </div>
      <div className="border-t border-line">
        <p className="mx-auto max-w-6xl px-4 py-4 text-xs text-muted sm:px-6">
          © {new Date().getFullYear()} UpBrick. Colección privada.
        </p>
      </div>
    </footer>
  );
}
