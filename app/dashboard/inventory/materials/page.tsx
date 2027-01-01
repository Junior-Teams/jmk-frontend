import type { Metadata } from "next";

import { ModulePage } from "@/components/dashboard/module-page";
import { getNavPage } from "@/components/dashboard/nav-config";

const URL = "/dashboard/inventory/materials";
const page = getNavPage(URL);

export const metadata: Metadata = { title: page.title, description: page.description };

export default function InventoryMaterialsPage() {
  return <ModulePage url={URL} />;
}
