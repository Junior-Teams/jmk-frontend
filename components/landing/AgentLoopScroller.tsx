"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import {
  BookOpen,
  Bot,
  Calculator,
  ImageIcon,
  LineChart,
  Megaphone,
  type LucideIcon,
} from "lucide-react";

import { cn } from "@/lib/utils";
import type { HowItWorksStep } from "./landing-data";

const STEP_ICONS: LucideIcon[] = [BookOpen, Calculator, Megaphone, LineChart];

// Tallest the image may be: viewport minus sticky offset, frame and label.
const MAX_IMAGE_HEIGHT = "calc(100vh - 12rem)";

function StepVisual({
  step,
  available,
  priority,
}: {
  step: HowItWorksStep;
  available: boolean;
  priority?: boolean;
}) {
  const { image } = step;
  const ratio = image.width / image.height;

  // Width that makes the image exactly MAX_IMAGE_HEIGHT tall; the frame hugs it.
  const frameWidth = `min(100%, calc(${MAX_IMAGE_HEIGHT} * ${ratio} + 1rem))`;

  return (
    <div className="mx-auto flex flex-col items-start gap-3" style={{ width: frameWidth, maxWidth: "100%" }}>
      <div className="flex max-w-full items-center gap-2 rounded-md border border-border bg-white px-3 py-1.5 text-xs font-semibold shadow-sm">
        <Bot className="size-3.5 shrink-0 text-primary" aria-hidden="true" />
        <span className="truncate">{step.agentNote}</span>
      </div>

      <div className="w-full rounded-md border border-border bg-[#F6EBCE]/40 p-2 shadow-[0_24px_60px_-30px_rgba(74,58,48,0.4)]">
        {available ? (
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            priority={priority}
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="block h-auto w-full rounded-[4px] object-contain"
            style={{ maxHeight: MAX_IMAGE_HEIGHT }}
          />
        ) : (
          <div
            className="flex w-full flex-col items-center justify-center gap-2 rounded-[4px] border-2 border-dashed border-primary/25 bg-white/70 p-6 text-center"
            style={{ aspectRatio: `${image.width} / ${image.height}` }}
          >
            <ImageIcon className="size-6 text-primary/60" aria-hidden="true" />
            <p className="text-sm font-semibold">{image.alt}</p>
            <code className="break-all text-xs text-muted-foreground">
              public{image.src}
            </code>
            <p className="text-xs text-muted-foreground">
              {image.width}×{image.height}px
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default function AgentLoopScroller({
  steps,
  available,
}: {
  steps: HowItWorksStep[];
  available: boolean[];
}) {
  const [active, setActive] = useState(0);
  const stepRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(Number((entry.target as HTMLElement).dataset.index));
          }
        }
      },
      { rootMargin: "-45% 0px -45% 0px" },
    );

    for (const el of stepRefs.current) if (el) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div className="mt-14 grid gap-10 lg:grid-cols-2 lg:gap-16">
      <div className="relative min-w-0">
        <div
          aria-hidden="true"
          className="absolute left-5 top-2 hidden h-[calc(100%-1rem)] w-px bg-primary/15 lg:block"
        >
          <div
            className="w-full bg-primary transition-all duration-500"
            style={{ height: `${(active / (steps.length - 1)) * 100}%` }}
          />
        </div>

        {steps.map((step, index) => {
          const Icon = STEP_ICONS[index] ?? Bot;
          const isActive = active === index;

          return (
            <article
              key={step.label}
              ref={(el) => {
                stepRefs.current[index] = el;
              }}
              data-index={index}
              data-aos="fade-up"
              className="relative flex flex-col gap-6 pb-14 lg:min-h-[70vh] lg:justify-center lg:pb-0 lg:pl-16"
            >
              <div className="flex items-center gap-3 lg:absolute lg:left-0 lg:top-1/2 lg:-translate-y-1/2">
                <span
                  className={cn(
                    "flex size-10 items-center justify-center rounded-md border-2 transition-colors duration-500",
                    isActive
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-primary/20 bg-white text-primary",
                  )}
                >
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                <span className="text-sm font-semibold uppercase tracking-wider text-primary lg:hidden">
                  {index + 1}. {step.label}
                </span>
              </div>

              <div
                className={cn(
                  "transition-opacity duration-500",
                  isActive ? "lg:opacity-100" : "lg:opacity-35",
                )}
              >
                <p className="hidden text-sm font-semibold uppercase tracking-wider text-primary lg:block">
                  {index + 1}. {step.label}
                </p>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                  {step.title}
                </h3>
                <p className="mt-3 max-w-lg text-base leading-7 text-muted-foreground">
                  {step.body}
                </p>
              </div>

              <div className="lg:hidden">
                <StepVisual step={step} available={available[index]} />
              </div>
            </article>
          );
        })}
      </div>

      <div data-aos="fade-up" data-aos-delay="150" className="hidden lg:block">
        <div className="sticky top-24 h-[calc(100vh-7rem)]">
          <div className="relative h-full">
            {steps.map((step, index) => (
              <div
                key={step.label}
                aria-hidden={active !== index}
                className={cn(
                  "absolute inset-0 flex items-center transition-all duration-700 ease-out",
                  active === index
                    ? "translate-y-0 scale-100 opacity-100"
                    : active > index
                      ? "pointer-events-none -translate-y-6 scale-95 opacity-0"
                      : "pointer-events-none translate-y-6 scale-95 opacity-0",
                )}
              >
                <StepVisual
                  step={step}
                  available={available[index]}
                  priority={index === 0}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
