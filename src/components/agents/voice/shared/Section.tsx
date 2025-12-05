"use client";

import { AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export default function Section({
  title,
  icon,
  children,
}: {
  title: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
}) {
  const key = title.toLowerCase().replace(/\s+/g, "-");
  return (
    <AccordionItem value={key} className="border-b border-border last:border-b-0">
      <AccordionTrigger className="px-4 py-3 hover:no-underline">
        <div className="flex items-center gap-2 text-sm font-medium">
          {icon}
          {title}
        </div>
      </AccordionTrigger>
      <AccordionContent className="px-4 pb-4">{children}</AccordionContent>
    </AccordionItem>
  );
}
