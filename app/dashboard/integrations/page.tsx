import type { Metadata } from "next";
import { Suspense } from "react";

import { IntegrationsPanel } from "@/components/integrations/integrations-panel";
import { ModulePage } from "@/components/dashboard/module-page";
import { getNavPage } from "@/components/dashboard/nav-config";

const URL = "/dashboard/integrations";
const page = getNavPage(URL);

export const metadata: Metadata = { title: page.title, description: page.description };

export default function IntegrationsPage() {
  return (
    <ModulePage url={URL}>
      {/* useSearchParams (OAuth callback status) needs a Suspense boundary. */}
      <Suspense fallback={<div className="h-56 animate-pulse rounded-xl border bg-muted/40" />}>
        <IntegrationsPanel />
      </Suspense>
    </ModulePage>
  );
}
