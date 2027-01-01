import { createRootRoute, HeadContent, Outlet, Scripts } from "@tanstack/react-router";
import { useEffect } from "react";
import { Toaster } from "sonner";
import { SiteShell } from "@/components/layout/site-shell";
import appCss from "../styles.css?url";
import { initAnalytics } from "@/lib/analytics";
import { LanguageProvider } from "@/lib/i18n";

const APP_NAME = "UpBrick";

export const Route = createRootRoute({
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
