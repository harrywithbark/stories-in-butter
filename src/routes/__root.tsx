import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <p className="micro-label">404</p>
        <h1 className="mt-4 font-display text-5xl">Page not found</h1>
        <p className="mt-3 text-sm text-espresso/70">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-7">
          <Link
            to="/"
            className="inline-flex items-center bg-espresso px-6 py-3 text-xs uppercase tracking-[0.22em] text-cream luxe-transition hover:bg-[var(--gold)] hover:text-espresso"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="font-display text-3xl">This page didn't load.</h1>
        <p className="mt-3 text-sm text-espresso/70">
          Something went wrong on our end. Try refreshing or head home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="bg-espresso px-5 py-3 text-xs uppercase tracking-[0.22em] text-cream luxe-transition hover:bg-[var(--gold)] hover:text-espresso"
          >
            Try again
          </button>
          <a
            href="/"
            className="border border-espresso/40 px-5 py-3 text-xs uppercase tracking-[0.22em] luxe-transition hover:border-espresso hover:bg-espresso hover:text-cream"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Sprinkle Stories by Saanjh — Custom Cakes in Surrey, BC" },
      {
        name: "description",
        content:
          "Custom cakes baked with love in Surrey, BC — for birthdays, baby showers, anniversaries, bridal showers, and desi events. Eggless options available.",
      },
      { property: "og:title", content: "Sprinkle Stories by Saanjh — Custom Cakes in Surrey, BC" },
      {
        property: "og:description",
        content:
          "Editorial custom cakes from a boutique Surrey kitchen. Order via WhatsApp — fast response, eggless options on every flavour.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Sprinkle Stories by Saanjh — Custom Cakes in Surrey, BC" },
      { name: "description", content: "This application is a luxury custom cake bakery website focused on WhatsApp-first conversions." },
      { property: "og:description", content: "This application is a luxury custom cake bakery website focused on WhatsApp-first conversions." },
      { name: "twitter:description", content: "This application is a luxury custom cake bakery website focused on WhatsApp-first conversions." },
      { property: "og:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/9ZgCQVAxYNXAMahfZ8JYNgC8InR2/social-images/social-1781024965173-Screenshot_2026-06-08_100609.webp" },
      { name: "twitter:image", content: "https://storage.googleapis.com/gpt-engineer-file-uploads/9ZgCQVAxYNXAMahfZ8JYNgC8InR2/social-images/social-1781024965173-Screenshot_2026-06-08_100609.webp" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500&family=Inter:wght@300;400;500;600;700&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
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
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <Nav />
      <main className="min-h-screen">
        <Outlet />
      </main>
      <Footer />
    </QueryClientProvider>
  );
}
