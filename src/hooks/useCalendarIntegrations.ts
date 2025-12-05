/* eslint-disable @typescript-eslint/no-explicit-any */
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import api from "@/library/axios"
import { toast } from "sonner"
import { handleApiError } from "@/library/handleApiError"

export type CalendarProvider = "google"
export interface CalendarIntegration {
  id: string
  agent_id: string
  provider: CalendarProvider
  email?: string
  is_valid?: boolean
  created_at?: string
  updated_at?: string
  [k: string]: any
}

const headersWith = (workspaceSlug?: string | null) => {
  const token = localStorage.getItem("access")
  if (!token) throw new Error("No token found")
  const h: Record<string, string> = { Authorization: `JWT ${token}` }
  if (workspaceSlug) h["X-Workspace"] = workspaceSlug
  return h
}

export const useAgentCalendarIntegrations = (agentId?: string | null, workspaceSlug?: string | null) =>
  useQuery({
    queryKey: ["calendarIntegrations", agentId, workspaceSlug],
    enabled: !!agentId && !!workspaceSlug,
    queryFn: async () => {
      const { data } = await api.get(
        `/api/calendar/agents/${agentId}/integrations/`,
        { headers: headersWith(workspaceSlug) }
      )
      return (Array.isArray(data) ? data : []) as CalendarIntegration[]
    },
    staleTime: 60_000,
  })

export const useCalendarIntegration = (integrationId?: string | null, workspaceSlug?: string | null) =>
  useQuery({
    queryKey: ["calendarIntegration", integrationId, workspaceSlug],
    enabled: !!integrationId && !!workspaceSlug,
    queryFn: async () => {
      const { data } = await api.get(
        `/api/calendar/integrations/${integrationId}/`,
        { headers: headersWith(workspaceSlug) }
      )
      return data as CalendarIntegration
    },
  })

export const useUpdateCalendarIntegration = (workspaceSlug?: string | null, onSuccess?: () => void) => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (args: { integrationId: string; payload: Partial<CalendarIntegration> & Record<string, any> }) => {
      const { integrationId, payload } = args
      const { data } = await api.put(
        `/api/calendar/integrations/${integrationId}/`,
        payload,
        { headers: headersWith(workspaceSlug) }
      )
      return data as CalendarIntegration
    },
    onSuccess: (_d, { integrationId }) => {
      toast.success("Integration updated")
      qc.invalidateQueries({ queryKey: ["calendarIntegration", integrationId, workspaceSlug] })
      qc.invalidateQueries({ queryKey: ["calendarIntegrations"] })
      onSuccess?.()
    },
    onError: (err) => toast.error(handleApiError(err)),
  })
}

export const useDeleteCalendarIntegration = (workspaceSlug?: string | null, onSuccess?: () => void) => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (integrationId: string) => {
      await api.delete(`/api/calendar/integrations/${integrationId}/`, {
        headers: headersWith(workspaceSlug),
      })
    },
    onSuccess: () => {
      toast.success("Integration deleted")
      qc.invalidateQueries({ queryKey: ["calendarIntegrations"] })
      onSuccess?.()
    },
    onError: (err) => toast.error(handleApiError(err)),
  })
}

export const useValidateCalendarIntegration = (workspaceSlug?: string | null, onSuccess?: () => void) => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (integrationId: string) => {
      const { data } = await api.post(
        `/api/calendar/integrations/${integrationId}/validate/`,
        {},
        { headers: headersWith(workspaceSlug) }
      )
      return data as { ok?: boolean; [k: string]: any }
    },
    onSuccess: () => {
      toast.success("Validation requested")
      qc.invalidateQueries({ queryKey: ["calendarIntegrations"] })
      onSuccess?.()
    },
    onError: (err) => toast.error(handleApiError(err)),
  })
}

export const useGoogleOAuthInit = (workspaceSlug?: string | null, onUrl?: (authUrl: string) => void) => {
  return useMutation({
    mutationFn: async (params: Record<string, string>) => {
      const { data } = await api.get("/api/calendar/google/oauth/init/", {
        headers: headersWith(workspaceSlug),
        params,
      })
      const url: string = data?.auth_url ?? data?.url ?? data?.redirect_url ?? ""
      if (!url) throw new Error("Auth URL not provided by server")
      return url
    },
    onSuccess: (url) => onUrl?.(url),
    onError: (err) => toast.error(handleApiError(err)),
  })
}

export const useGoogleOAuthCallback = (workspaceSlug?: string | null, agentIdToRefresh?: string, onSuccess?: (data: any) => void) => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (params: Record<string, string>) => {
      const { data } = await api.get("/api/calendar/google/oauth/callback/", {
        headers: headersWith(workspaceSlug),
        params,
      })
      return data
    },
    onSuccess: (data) => {
      toast.success("Google OAuth completed")
      if (agentIdToRefresh) {
        qc.invalidateQueries({ queryKey: ["calendarIntegrations", agentIdToRefresh, workspaceSlug] })
      }
      onSuccess?.(data)
    },
    onError: (err) => toast.error(handleApiError(err)),
  })
}
