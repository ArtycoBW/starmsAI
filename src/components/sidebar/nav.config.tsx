import {
  Users,
  Book,
  Phone,
  History,
  CreditCard,
  Settings,
  UserPlus2,
  Video,          
} from "lucide-react"

export type NavItem = { labelKey: string; path: string; icon: React.ReactNode }
export type NavSection = { titleKey: string; items: NavItem[] }

export const NAV_SECTIONS: NavSection[] = [
  {
    titleKey: "sections.build",
    items: [
      {
        labelKey: "nav.agents",
        path: "/agents",
        icon: <Users className="w-4 h-4" />,
      },
      {
        labelKey: "nav.knowledge_base",
        path: "/knowledge-base",
        icon: <Book className="w-4 h-4" />,
      },
      {
        labelKey: "nav.video_agent",    
        path: "/video-agent",
        icon: <Video className="w-4 h-4" />,
      },
    ],
  },
  {
    titleKey: "sections.deploy",
    items: [
      {
        labelKey: "nav.phone_numbers",
        path: "/phone-numbers",
        icon: <Phone className="w-4 h-4" />,
      },
    ],
  },
  {
    titleKey: "sections.monitor",
    items: [
      {
        labelKey: "nav.call_history",
        path: "/call-history",
        icon: <History className="w-4 h-4" />,
      },
    ],
  },
  {
    titleKey: "sections.system",
    items: [
      {
        labelKey: "nav.billing",
        path: "/billing",
        icon: <CreditCard className="w-4 h-4" />,
      },
      {
        labelKey: "nav.invites",
        path: "/invites",
        icon: <UserPlus2 className="w-4 h-4" />,
      },
      {
        labelKey: "nav.settings",
        path: "/settings/workspace",
        icon: <Settings className="w-4 h-4" />,
      },
    ],
  },
]
