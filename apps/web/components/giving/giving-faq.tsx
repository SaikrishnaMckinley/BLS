"use client";

import type { GivingContent } from "@blsa/types";
import { cn } from "@blsa/ui";
import { Minus, Plus } from "lucide-react";
import { Accordion } from "radix-ui";

import { Section, SectionHeader } from "@/components/site/section";

export function GivingFaq({ faq }: { faq: GivingContent["faq"] }) {
  return (
    <Section id="faq" tone="white" labelledBy="giving-faq-title" spacing="tight">
      <div className="container-page max-w-3xl">
        <SectionHeader id="giving-faq-title" eyebrow={faq.eyebrow} title={faq.title} align="center" />
        <Accordion.Root type="single" collapsible className="mt-12">
          {faq.items.map((item, index) => (
            <Accordion.Item key={item.question} value={`faq-${index}`} className="border-b border-line">
              <Accordion.Header>
                <Accordion.Trigger
                  className={cn(
                    "group flex w-full items-start justify-between gap-4 py-5 text-left",
                    "font-display text-lg text-purple-deep transition-colors hocus:text-purple",
                  )}
                >
                  <span>{item.question}</span>
                  <span className="mt-1 shrink-0 text-gold">
                    <Plus className="size-5 group-data-[state=open]:hidden" aria-hidden />
                    <Minus className="hidden size-5 group-data-[state=open]:block" aria-hidden />
                  </span>
                </Accordion.Trigger>
              </Accordion.Header>
              <Accordion.Content className="accordion-content overflow-hidden">
                <p className="pb-5 text-sm leading-relaxed text-stone-strong sm:text-[0.9375rem]">{item.answer}</p>
              </Accordion.Content>
            </Accordion.Item>
          ))}
        </Accordion.Root>
      </div>
    </Section>
  );
}