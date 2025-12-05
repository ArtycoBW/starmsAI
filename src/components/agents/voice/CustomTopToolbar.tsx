"use client";

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import Image from "next/image";
import { useI18n } from "@/i18n";

export default function VoiceCustomTopToolbar({
  language,
  setLanguage,
}: {
  language: string;
  setLanguage: (v: string) => void;
}) {
  const { t } = useI18n();
  return (
    <div className="flex items-center gap-2 border-b border-border px-3 py-2">
      <Select value={language} onValueChange={setLanguage}>
        <SelectTrigger className="h-8 w-[140px]">
          <div className="flex items-center gap-2">
            <SelectValue placeholder={t("agent.page.language")} />
          </div>
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="en">
            <div className="flex items-center gap-2">
              <Image src="https://flagcdn.com/w20/us.png" alt="en" width={16} height={12} className="rounded-[2px]" />
              {t("lang.english")}
            </div>
          </SelectItem>
          <SelectItem value="ru">
            <div className="flex items-center gap-2">
              <Image src="https://flagcdn.com/w20/ru.png" alt="ru" width={16} height={12} className="rounded-[2px]" />
              {t("lang.russian")}
            </div>
          </SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
