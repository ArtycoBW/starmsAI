"use client";

import { motion } from "framer-motion";
import { SidebarHeader } from "./SidebarHeader";
import { SidebarNav } from "./SidebarNav";
import { SidebarFooter } from "./SidebarFooter";

export function Sidebar() {
  return (
    <motion.aside
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className="w-[260px] bg-sidebar text-sidebar-foreground border-r border-sidebar-border flex flex-col justify-between h-screen p-4 pr-3"
      data-tour="sidebar.container"
    >
      <div>
        <SidebarHeader />
        <SidebarNav />
      </div>
      <SidebarFooter />
    </motion.aside>
  );
}
