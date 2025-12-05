"use client";

import { MenuContainer } from "./MenuContainer";
import { FeatureItem } from "./MenuCommon";
import { FileText, Activity } from "lucide-react";
import { useI18n } from "@/i18n";

export function ResourcesMenu() {
  const { t } = useI18n();

  return (
    <MenuContainer>
      <div className="grid grid-cols-2 gap-6 text-sm">
        <FeatureItem
            icon={<FileText className="h-5 w-5" />}
            label={t("nav.media_menu.item_video_generator")}
            desc={t("nav.media_menu.item_video_generator_desc")}
          />
        <FeatureItem
          icon={<Activity className="h-5 w-5" />}
          label={t("nav.media_menu.item_audio_bot")}
          desc={t("nav.media_menu.item_audio_bot_desc")}
        />
      </div>
    </MenuContainer>
  );
}