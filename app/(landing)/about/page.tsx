import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  HeartHandshake,
  Lightbulb,
  Target,
  Users,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn why Northstar exists and how we help teams build with clarity.",
};

const values = [
  {
    icon: Target,
    title: "Clarity over complexity",
    description:
      "We remove noise so teams can see what matters and decide what comes next.",
  },
  {
    icon: HeartHandshake,
    title: "People before process",
    description:
      "Great work happens when people have context, ownership, and room to contribute.",
  },
  {
    icon: Lightbulb,
    title: "Progress through learning",
    description:
      "We build for iteration, honest feedback, and continuous improvement.",
  },
];

export default function AboutPage() {
  return (
    <div>
      <section className="border-b border-border">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
          <Badge variant="secondary" className="mb-6">
            About Northstar
          </Badge>
          <h1 className="max-w-4xl text-5xl font-semibold leading-[1.08] tracking-tight sm:text-6xl">
            Work feels better when everyone can see the way forward.
          </h1>
          <p className="mt-7 max-w-2xl text-lg leading-8 text-muted-foreground sm:text-xl">
            Northstar was created to help modern teams replace scattered
            information with shared context, thoughtful plans, and visible
            progress.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1fr] lg:gap-20">
          <div>
            <Users className="mb-5 size-8" />
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Built for the way teams really work.
            </h2>
          </div>
          <div className="space-y-6 text-lg leading-8 text-muted-foreground">
            <p>
              Teams rarely struggle because they lack effort. They struggle
              because plans are fragmented, decisions get lost, and priorities
              change without enough context.
            </p>
            <p>
              We designed Northstar as a calm, flexible workspace that keeps
              the important details close. It gives everyone a shared view
              without forcing every team into the same rigid process.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y border-border bg-muted/30">
        <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
          <div className="mb-12 max-w-2xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-muted-foreground">
              Our values
            </p>
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
              Principles that shape every decision.
            </h2>
          </div>
          <div className="grid gap-5 md:grid-cols-3">
            {values.map((value) => (
              <Card key={value.title}>
                <CardHeader>
                  <span className="mb-4 flex size-10 items-center justify-center rounded-xl bg-muted">
                    <value.icon className="size-5" />
                  </span>
                  <CardTitle>{value.title}</CardTitle>
                  <CardDescription className="text-base leading-7">
                    {value.description}
                  </CardDescription>
                </CardHeader>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="rounded-3xl bg-foreground px-6 py-12 text-background sm:px-12 sm:py-16">
          <h2 className="max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
            Ready to turn shared context into meaningful progress?
          </h2>
          <Button
            size="lg"
            variant="secondary"
            className="mt-8"
            nativeButton={false}
            render={<Link href="/features" />}
          >
            Explore the features
            <ArrowRight data-icon="inline-end" />
          </Button>
        </div>
      </section>
    </div>
  );
}
