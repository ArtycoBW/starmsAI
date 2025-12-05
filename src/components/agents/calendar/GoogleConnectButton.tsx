"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { useGoogleOAuthInit } from "@/hooks/useCalendarIntegrations"
import { Calendar, Loader2 } from "lucide-react"

type Props = {
  agentId: string
  workspaceSlug?: string | null
  onDone?: () => void
  onUrl?: (authUrl: string) => void
}

export default function GoogleConnectButton({ agentId, workspaceSlug, onDone, onUrl }: Props) {
  const [clicked, setClicked] = useState(false)

  const init = useGoogleOAuthInit(workspaceSlug ?? null, (url) => {
    if (onUrl) onUrl(url)
    else window.location.assign(url)
  })

  return (
    <Button
      onClick={() => {
        setClicked(true)
        init.mutate({ agent_id: agentId })
      }}
      disabled={init.isPending || clicked}
      variant="default"
    >
      {init.isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Calendar className="mr-2 h-4 w-4" />}
      Connect Google
    </Button>
  )
}
