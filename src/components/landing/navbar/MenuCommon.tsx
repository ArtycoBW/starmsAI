"use client";

import { ReactNode } from "react";

type FeatureItemProps = {
  icon: ReactNode;
  label: string;
  desc: string;
};

export function FeatureItem({ icon, label, desc }: FeatureItemProps) {
  return (
    <div className="flex gap-3 cursor-pointer rounded-lg p-2 transition-colors hover:bg-accent">
      <div className="inline-flex h-10 w-15 items-center justify-center rounded-lg bg-muted text-muted-foreground">
        {icon}
      </div>
      <div>
        <p className="text-[14px] font-medium text-foreground">{label}</p>
        <p className="text-[14px] text-muted-foreground">{desc}</p>
      </div>
    </div>
  );
}

type ListItem = {
  label: string;
  icon?: ReactNode;
};

type ListColumnProps = {
  title: string;
  items: ListItem[];
};

export function ListColumn({ title, items }: ListColumnProps) {
  return (
    <div>
      <p className="mb-3 pl-2 text-base font-semibold tracking-[0.16em] text-muted-foreground">
        {title.toUpperCase()}
      </p>
      <ul className="space-y-1 text-[13px] text-foreground/80">
        {items.map((item) => (
          <li
            key={item.label}
            className="group flex cursor-pointer items-center gap-2 rounded-md p-3 text-base transition-all hover:translate-x-0.5 hover:bg-accent hover:text-accent-foreground"
          >
            {item.icon && (
              <span className="flex h-7 w-7 items-center justify-center rounded-md bg-muted text-muted-foreground transition-colors group-hover:bg-[var(--brand-soft)] group-hover:text-[var(--brand)]">
                {item.icon}
              </span>
            )}
            <span>{item.label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function ShieldIcon() {
  return (
    <div className="relative h-4 w-4">
      <span className="absolute inset-0 rounded-sm border border-foreground/70" />
      <span className="absolute inset-1 rounded-sm bg-foreground/80" />
    </div>
  );
}
