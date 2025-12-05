"use client";

type Ext = "pdf" | "html" | "docx"

const META: Record<Ext, { label: string; badge: string }> = {
  pdf:  { label: "PDF",  badge: "bg-[#ef4444]" },
  html:   { label: "HTML",   badge: "bg-[#fb923c]" },
  docx: { label: "DOCX", badge: "bg-[#fb923c]" },
};

export function FileThumb({ ext }: { ext: Ext }) {
  const meta = META[ext] ?? META.docx;

  return (
    <div className="relative grid h-9 w-9 place-items-center rounded-md border border-border bg-white dark:bg-card shadow-sm">
      <svg viewBox="0 0 24 24" className="h-5 w-5 text-gray-400">
        <path
          d="M14 2H7a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7z"
          fill="currentColor" fillOpacity="0.15"
        />
        <path d="M14 2v5a2 2 0 0 0 2 2h5" stroke="currentColor" strokeWidth="1.0" fill="none"/>
      </svg>
      <span
        className={`absolute -bottom-1 left-1 rounded px-1.5 py-[2px] text-[10px] font-semibold leading-none text-white ${meta.badge}`}
      >
        {meta.label}
      </span>
    </div>
  );
}

export function pickExt(name: string): Ext {
  const raw = name.split(".").pop()?.toLowerCase() || "txt";
  if (raw === "pdf") return "pdf";
  if (raw === "html") return "html";
  if (raw === "docx" || raw === "doc") return "docx";
  return "docx";
}
