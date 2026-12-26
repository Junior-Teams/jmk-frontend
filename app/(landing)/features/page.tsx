import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  BellRing,
  Blocks,
  CheckCircle2,
  GitBranch,
  LayoutDashboard,
  MessageSquareText,
  Search,
  Users,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Features",
  description:
    "Explore the planning, collaboration, and progress features in Northstar.",
};

const features = [
  {
    icon: LayoutDashboard,
    title: "Flexible workspaces",
    description:
      "Shape a workspace around your team without losing the structure needed to stay aligned.",
  },
  {
    icon: CheckCircle2,
    title: "Clear priorities",
    description:
      "Keep goals, tasks, and owners visible so everyone knows what deserves attention.",
  },
  {
    icon: MessageSquareText,
    title: "Context in the flow",
    description:
      "Capture decisions and conversations alongside the work they support.",
  },
  {
    icon: GitBranch,
    title: "Connected progress",
    description:
      "See how everyday tasks connect to bigger outcomes and long-term goals.",
  },
  {
    icon: BellRing,
    title: "Thoughtful updates",
    description:
      "Stay informed with focused notifications that keep noise out of the way.",
  },
  {
    icon: Search,
    title: "Instantly findable",
    description:
      "Search across projects and decisions to recover context whenever you need it.",
  },
];

export default function FeaturesPage() {
  return (
    <div>
      <section className="border-b border-border">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
          <Badge variant="secondary" className="mb-6">
            Features
          </Badge>
          <h1 className="max-w-4xl text-5xl font-semibold leading-[1.08] tracking-tight sm:text-6xl">
            The right structure, without the rigid process.
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-muted-foreground sm:text-xl">
            Northstar gives your team a flexible foundation for planning,
            collaborating, and learning from progress.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <Card key={feature.title} className="h-full">
              <CardHeader>
                <span className="mb-5 flex size-11 items-center justify-center rounded-xl bg-muted">
                  <feature.icon className="size-5" />
                </span>
                <CardTitle className="text-lg">{feature.title}</CardTitle>
                <CardDescription className="text-base leading-7">
                  {feature.description}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-muted/30">
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-2 lg:items-center">
          <div>
            <Blocks className="mb-5 size-8" />
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              One workspace, shaped by your team.
            </h2>
            <p className="mt-5 max-w-xl text-lg leading-8 text-muted-foreground">
              Start with a clear default, then adapt views, workflows, and
              ownership to match how your team works today.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {[
              ["Projects", "Plan work around outcomes"],
              ["Teams", "Keep ownership visible"],
              ["Views", "See the work your way"],
              ["Updates", "Share progress clearly"],
            ].map(([title, description]) => (
              <div key={title} className="rounded-2xl border bg-background p-5">
                <p className="font-medium">{title}</p>
                <p className="mt-1 text-sm text-muted-foreground">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="flex flex-col gap-8 rounded-3xl border bg-background p-8 shadow-sm sm:p-12 md:flex-row md:items-end md:justify-between">
          <div>
            <Users className="mb-5 size-8" />
            <h2 className="max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
              Bring the team into a clearer way of working.
            </h2>
          </div>
          <Button
            size="lg"
            nativeButton={false}
            render={<Link href="/about" />}
          >
            Meet Northstar
            <ArrowRight data-icon="inline-end" />
          </Button>
        </div>
      </section>
    </div>
  );
}
