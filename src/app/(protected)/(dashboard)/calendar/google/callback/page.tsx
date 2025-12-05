"use client"

import { useSearchParams } from "next/navigation"
import { useEffect } from "react"
import { useGoogleOAuthCallback } from "@/hooks/useCalendarIntegrations"
import { useWorkspace } from "@/providers/WorkspaceProvider"

export default function GoogleCallbackPage() {
  const sp = useSearchParams()
  const code = sp.get("code") ?? ""
  const state = sp.get("state") ?? ""
  const { activeWorkspace } = useWorkspace()
  const cb = useGoogleOAuthCallback(activeWorkspace?.slug ?? undefined)

  useEffect(() => {
    if (!code) return
    cb.mutate(
      { code, state },
      {
        onSuccess: () => {
          window.opener?.postMessage({ type: "GOOGLE_CALENDAR_OAUTH_DONE" }, window.location.origin)
          window.close()
        },
      }
    )
  }, [code, state]) // eslint-disable-line

  return (
    <div className="flex h-screen items-center justify-center text-sm text-muted-foreground">
      Finishing Google connection…
    </div>
  )
}
