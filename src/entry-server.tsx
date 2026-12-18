import { renderToString } from "react-dom/server";
import { StaticRouter } from "react-router-dom/server";
import { AppProviders, AppRoutes } from "./App";
import { routeSeo, SITE_URL } from "./config/seo";

export { routeSeo, SITE_URL };

// Gera o HTML de uma rota no build. Usado pelo scripts/prerender.mjs.
export function render(url: string): string {
  return renderToString(
    <AppProviders>
      <StaticRouter location={url}>
        <AppRoutes />
      </StaticRouter>
    </AppProviders>,
  );
}
