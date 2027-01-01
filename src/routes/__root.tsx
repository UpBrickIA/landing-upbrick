import { createRootRoute, HeadContent, Link, Outlet, Scripts } from "@tanstack/react-router";
import { useEffect } from "react";
import { Toaster } from "sonner";
import { SiteShell } from "@/components/layout/site-shell";
import appCss from "../styles.css?url";
import { initAnalytics } from "@/lib/analytics";
import { LanguageProvider, useLanguage } from "@/lib/i18n";

const APP_NAME = "UpBrick";

export const Route = createRootRoute({
  notFoundComponent: NotFound,
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: APP_NAME },
      {
        name: "description",
        content: "UpBrick — colección privada de residencias de autor en España y Chile.",
      },
      { name: "theme-color", content: "#070707" },
    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      { rel: "stylesheet", href: appCss },
    ],
  }),
  component: () => (
    <html lang="es" className="antialiased" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body className="bg-ink text-paper">
        <AnalyticsBootstrap />
        <LanguageProvider>
          <SiteShell>
            <Outlet />
          </SiteShell>
          <Toaster
            theme="dark"
            position="bottom-right"
            toastOptions={{
              className: "bg-surface text-paper border-line",
            }}
          />
        </LanguageProvider>
        <Scripts />
      </body>
    </html>
  ),
});

function AnalyticsBootstrap() {
  useEffect(() => {
    initAnalytics();
  }, []);
  return null;
}

function NotFound() {
  const { tx } = useLanguage();
  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <p className="text-xs tracking-brand uppercase text-gold">404</p>
      <h1 className="mt-3 font-display text-title">
        {tx("Página no encontrada", "Page not found")}
      </h1>
      <p className="mt-3 text-sm text-muted">
        {tx(
          "La página que buscas no existe o ha cambiado de lugar.",
          "The page you are looking for does not exist or has moved.",
        )}
      </p>
      <Link
        to="/"
        className="mt-8 inline-flex min-h-11 items-center gap-2 bg-gold px-5 text-xs tracking-brand uppercase text-ink"
      >
        {tx("Volver a la colección", "Back to the collection")}
      </Link>
    </div>
  );
}
