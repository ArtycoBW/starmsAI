"use client"

import { Gauge, KeyRound, Webhook, UserSquare2 } from "lucide-react"
import type { NavItem } from "./nav.config"

export const SETTINGS_ITEMS: NavItem[] = [
  // { labelKey: "settings.limits",    path: "/settings/limits",    icon: <Gauge className="w-4 h-4" /> },
  { labelKey: "settings.api_keys",  path: "/settings/api-keys",  icon: <KeyRound className="w-4 h-4" /> },
  // { labelKey: "settings.webhooks",  path: "/settings/webhooks",  icon: <Webhook className="w-4 h-4" /> },
  { labelKey: "settings.workspace", path: "/settings/workspace", icon: <UserSquare2 className="w-4 h-4" /> },
]
