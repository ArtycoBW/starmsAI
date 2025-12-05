import { Sidebar } from "@/components/sidebar/Sidebar";
import { SettingsSelectMenu } from "@/components/settings/SettingsSelectMenu";

export default function SettingsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex">
      <Sidebar />
      <div className="flex h-screen w-full bg-background">
        <SettingsSelectMenu />
        <main className="flex-1 overflow-y-auto p-8">{children}</main>
      </div>
    </div>
  );
}
