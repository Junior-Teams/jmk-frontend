import { CircleDashed } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { getNavPage } from "./nav-config";

/** Header + planned-feature list for a dashboard module that is not built yet. */
export function ModulePage({ url, children }: { url: string; children?: React.ReactNode }) {
  const page = getNavPage(url);
  const Icon = page.icon;

  return (
    <div className="flex flex-col gap-6 px-4 py-6 lg:px-6">
      <div className="flex items-start gap-4">
        <span className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <Icon className="size-5" aria-hidden="true" />
        </span>
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <h1 className="text-2xl font-semibold tracking-tight">{page.title}</h1>
            {!children && <Badge variant="secondary">Dalam pengembangan</Badge>}
          </div>
          <p className="mt-1 text-muted-foreground">{page.description}</p>
        </div>
      </div>

      {children ??
        (page.planned && (
          <section className="rounded-lg border border-dashed bg-card p-6">
            <h2 className="text-sm font-semibold">Yang akan tersedia di halaman ini</h2>
            <ul className="mt-4 space-y-3">
              {page.planned.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm text-muted-foreground">
                  <CircleDashed className="mt-0.5 size-4 shrink-0 text-primary/60" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </section>
        ))}
    </div>
  );
}
