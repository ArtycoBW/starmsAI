"use client"

import { useAgentCalendarIntegrations } from "@/hooks/useCalendarIntegrations"
import GoogleConnectButton from "@/components/agents/calendar/GoogleConnectButton"
import CalendarIntegrationCard from "@/components/agents/calendar/CalendarIntegrationCard"
import { Separator } from "@/components/ui/separator"
import { Button } from "@/components/ui/button"
import { WavyBackground } from "@/components/ui/wavy-background"
import { RefreshCw } from "lucide-react"
import { useWorkspace } from "@/providers/WorkspaceProvider"

const AGENT_ID = "a215ac7e-8f72-4d6e-b182-6b339a59723c"

export default function AgentCalendarIntegrationsPage() {
  const { activeWorkspace } = useWorkspace()
  const workspaceSlug = activeWorkspace?.slug ?? null
  const { data = [], isLoading, refetch, isRefetching } = useAgentCalendarIntegrations(AGENT_ID, workspaceSlug)

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border bg-card">
        <WavyBackground className="rounded-t-2xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-xl font-semibold">Calendar integrations</h1>
              <p className="text-sm text-muted-foreground">Connect Google Calendar to allow the agent to read and manage events.</p>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" onClick={() => refetch()} disabled={isRefetching}>
                <RefreshCw className={`mr-2 h-4 w-4 ${isRefetching ? "animate-spin" : ""}`} />
                Refresh
              </Button>
              <GoogleConnectButton
                agentId={AGENT_ID}
                workspaceSlug={workspaceSlug}
                onUrl={(url) => { window.location.href = url }}
                onDone={() => refetch()}
              />
            </div>
          </div>
        </WavyBackground>
      </div>

      <Separator />

      {!workspaceSlug ? (
        <div className="rounded-xl border bg-card p-6 text-muted-foreground">Select a workspace</div>
      ) : isLoading ? (
        <div className="rounded-xl border bg-card p-6 text-muted-foreground">Loading integrations…</div>
      ) : data.length === 0 ? (
        <div className="flex flex-col items-center justify-center gap-3 rounded-xl border bg-card p-10 text-center">
          <div className="text-lg font-medium">No integrations yet</div>
          <p className="max-w-md text-sm text-muted-foreground">Connect Google Calendar to enable scheduling features for this agent.</p>
          <GoogleConnectButton
            agentId={AGENT_ID}
            workspaceSlug={workspaceSlug}
            onUrl={(url) => { window.location.href = url }}
            onDone={() => refetch()}
          />
        </div>
      ) : (
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {data.map((item) => (
            <CalendarIntegrationCard key={item.id} data={item} workspaceSlug={workspaceSlug} />
          ))}
        </div>
      )}
    </div>
  )
}
