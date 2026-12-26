import Link from "next/link";
import {
  ArrowRight,
  BarChart3,
  Check,
  Layers3,
  ShieldCheck,
  Sparkles,
  Zap,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const benefits = [
  {
    icon: Zap,
    title: "Move with clarity",
    description:
      "Turn ambitious ideas into focused plans with priorities everyone understands.",
  },
  {
    icon: Layers3,
    title: "One connected workspace",
    description:
      "Keep goals, tasks, decisions, and progress together without tool switching.",
  },
  {
    icon: ShieldCheck,
    title: "Built for trust",
    description:
      "Make ownership visible and give every team the context they need to act.",
  },
];

export default function Home() {
  return (
    <div className="overflow-hidden">
      <section className="relative border-b border-border">
        <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top_right,--theme(--color-muted)_0%,transparent_45%)]" />
        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 sm:px-8 sm:py-28 lg:grid-cols-[1fr_0.9fr] lg:items-center lg:py-36">
          <div>
            <Badge variant="secondary" className="mb-6 gap-1.5">
              <Sparkles className="size-3" />
              A calmer way to build
            </Badge>
            <h1 className="max-w-3xl text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
              Make every project feel clear.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground sm:text-xl">
              Northstar brings plans, people, and progress into one focused
              workspace so your team can move from idea to impact.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button
                size="lg"
                nativeButton={false}
                render={<Link href="/features" />}
              >
                Explore features
                <ArrowRight data-icon="inline-end" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                nativeButton={false}
                render={<Link href="/about" />}
              >
                Why Northstar
              </Button>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 text-sm text-muted-foreground">
              {["No setup maze", "Flexible by design", "Ready for teams"].map(
                (item) => (
                  <span key={item} className="flex items-center gap-2">
                    <Check className="size-4 text-foreground" />
                    {item}
                  </span>
                )
              )}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-8 -z-10 rounded-full bg-muted blur-3xl" />
            <Card className="rounded-3xl shadow-2xl shadow-foreground/10">
              <CardHeader className="border-b">
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Launch overview</CardTitle>
                    <CardDescription>Website redesign</CardDescription>
                  </div>
                  <Badge variant="secondary">On track</Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-6 py-6">
                <div className="grid grid-cols-3 gap-3">
                  {[
                    ["12", "Tasks"],
                    ["74%", "Progress"],
                    ["4", "Team"],
                  ].map(([value, label]) => (
                    <div key={label} className="rounded-xl bg-muted p-3">
                      <p className="text-xl font-semibold">{value}</p>
                      <p className="text-xs text-muted-foreground">{label}</p>
                    </div>
                  ))}
                </div>
                <div className="space-y-3">
                  {[
                    ["Design system", "Done"],
                    ["User research", "In review"],
                    ["Launch checklist", "Next"],
                  ].map(([task, status], index) => (
                    <div
                      key={task}
                      className="flex items-center justify-between rounded-xl border p-3"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex size-7 items-center justify-center rounded-lg bg-muted text-xs font-medium">
                          {index + 1}
                        </span>
                        <span className="text-sm font-medium">{task}</span>
                      </div>
                      <span className="text-xs text-muted-foreground">
                        {status}
                      </span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="mb-12 max-w-2xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">
            Less friction, more focus
          </p>
          <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
            Everything your team needs to move with confidence.
          </h2>
        </div>
        <div className="grid gap-5 md:grid-cols-3">
          {benefits.map((benefit) => (
            <Card key={benefit.title}>
              <CardHeader>
                <span className="mb-3 flex size-10 items-center justify-center rounded-xl bg-muted">
                  <benefit.icon className="size-5" />
                </span>
                <CardTitle>{benefit.title}</CardTitle>
                <CardDescription className="text-base leading-7">
                  {benefit.description}
                </CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-foreground text-background">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-16 sm:px-8 md:flex-row md:items-end md:justify-between">
          <div>
            <BarChart3 className="mb-5 size-7" />
            <h2 className="max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
              Start with a clear path, then make it your own.
            </h2>
          </div>
          <Button
            size="lg"
            variant="secondary"
            nativeButton={false}
            render={<Link href="/features" />}
          >
            See all features
            <ArrowRight data-icon="inline-end" />
          </Button>
        </div>
      </section>
    </div>
  );
}
