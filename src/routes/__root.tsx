import { Outlet, Link, createRootRouteWithContext, HeadContent, Scripts } from "@tanstack/react-router";

import { QueryClientProvider, type QueryClient } from "@tanstack/react-query";
import { AuthProvider } from "@/hooks/use-auth";
import { Toaster } from "sonner";
import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{queryClient: QueryClient}>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Abay Motors" },
      { name: "description", content: "Addis Auto Shop is a car sales website for Ethiopia, enabling online car browsing, searching, and purchasing." },
      { name: "author", content: "Lovable" },
      { property: "og:title", content: "Abay Motors" },
      { property: "og:description", content: "Addis Auto Shop is a car sales website for Ethiopia, enabling online car browsing, searching, and purchasing." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "twitter:site", content: "@Lovable" },
      { name: "twitter:title", content: "Abay Motors" },
      { name: "twitter:description", content: "Addis Auto Shop is a car sales website for Ethiopia, enabling online car browsing, searching, and purchasing." },
      { property: "og:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/ab758bef-c5ae-48c2-8ecb-2c3aca9358cd/id-preview-6ec11e5c--4e41274b-6871-4d3e-9a51-7e31f0fda877.lovable.app-1777832143343.png" },
      { name: "twitter:image", content: "https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/ab758bef-c5ae-48c2-8ecb-2c3aca9358cd/id-preview-6ec11e5c--4e41274b-6871-4d3e-9a51-7e31f0fda877.lovable.app-1777832143343.png" },
    ],
    links: [
      {rel:"stylesheet",href:"https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=JetBrains+Mono:wght@500;700&display=swap"},
      {
        rel: "stylesheet",
        href: appCss,
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
});

function RootShell({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const {queryClient} = Route.useRouteContext();
  return <QueryClientProvider client={queryClient}><AuthProvider><Outlet /><Toaster richColors /></AuthProvider></QueryClientProvider>;
}
