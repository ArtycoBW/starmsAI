/* eslint-disable @typescript-eslint/no-explicit-any */
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import api from "@/library/axios"
import { toast } from "sonner"
import { handleApiError } from "@/library/handleApiError"

const BASE = "/api/agents/"

export type PromptType = "single_prompt" | "multi_prompt" | "conversation_flow" | string
export type AgentStatus = "active" | "inactive" | string

export type Agent = {
  id: string
  workspace: string
  name: string
  type: string
  is_active: boolean
  prompt_type: PromptType
  config_json?: string
  llm_provider?: string
  llm_model?: string
  temperature?: number
  system_prompt?: string
  business_name?: string
  business_type?: string
  business_description?: string
  business_info?: string
  tools?: string | string[]
  elevenlabs_voice_id?: string
  elevenlabs_model_id?: string
  primary_language?: string
  supported_languages?: string | string[]
  twilio_phone_number?: string
  created_at?: string
  updated_at?: string
}

export type AgentCreatePayload = {
  workspace: string
  name: string
  type: string
  is_active?: boolean
  prompt_type?: PromptType
  config_json?: string
  llm_provider?: string
  llm_model?: string
  temperature?: number
  system_prompt?: string
  business_name?: string
  business_type?: string
  business_description?: string
  business_info?: string
  tools?: string | string[]
  elevenlabs_voice_id?: string
  elevenlabs_model_id?: string
  primary_language?: string
  supported_languages?: string | string[]
  twilio_phone_number?: string
}

export type AgentCreateInput = Omit<AgentCreatePayload, "workspace"> & {
  workspace?: string
}

export type AgentUpdatePayload = Partial<AgentCreatePayload>

export type AgentListQuery = {
  ordering?: string
  search?: string
}

export type FlowsListQuery = {
  ordering?: string
  search?: string
}

export type ToolsListQuery = {
  ordering?: string
  search?: string
}

const authHeaders = () => {
  const token = localStorage.getItem("access")
  if (!token) throw new Error("No token found")
  return { Authorization: `JWT ${token}` }
}

const notUndefined = (v: unknown) => v !== undefined && v !== null && v !== ""
const compactParams = (p: Record<string, unknown>) =>
  Object.fromEntries(Object.entries(p).filter(([, v]) => notUndefined(v)))

const getActiveWorkspace = () => localStorage.getItem("active_workspace") || ""

export const agentsKeys = {
  all: ["agents"] as const,
  list: (q?: AgentListQuery) => ["agents", "list", q ?? {}] as const,
  detail: (id: string | null | undefined) => ["agents", "detail", id] as const,
  business: (id: string | null | undefined) => ["agents", "business", id] as const,
  flows: (id: string | null | undefined, q?: FlowsListQuery) => ["agents", "flows", id, q ?? {}] as const,
  tools: (id: string | null | undefined, q?: ToolsListQuery) => ["agents", "tools", id, q ?? {}] as const,
}

export const useAgents = (query?: AgentListQuery) => {
  return useQuery({
    queryKey: agentsKeys.list(query),
    queryFn: async () => {
      const { data } = await api.get<Agent[]>(BASE, {
        params: compactParams(query ?? {}),
        headers: authHeaders(),
      })
      return data
    },
    staleTime: 1000 * 60 * 2,
  })
}

export const useAgentById = (id?: string | null) => {
  return useQuery({
    queryKey: agentsKeys.detail(id ?? null),
    queryFn: async () => {
      const { data } = await api.get<Agent>(`${BASE}${id}/`, {
        headers: authHeaders(),
      })
      return data
    },
    enabled: !!id,
  })
}

export const useCreateAgent = (onSuccess?: (a: Agent) => void) => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (payload: AgentCreateInput) => {
      const ws = payload.workspace ?? getActiveWorkspace()
      if (!ws) throw new Error("No active workspace")

      const body: AgentCreatePayload = { ...payload, workspace: ws }
      const { data } = await api.post<Agent>(BASE, body, { headers: authHeaders() })
      return data
    },
    onSuccess: (a) => {
      toast.success("Agent created")
      qc.invalidateQueries({ queryKey: agentsKeys.all })
      onSuccess?.(a)
    },
    onError: (err) => toast.error(handleApiError(err)),
  })
}

export const useUpdateAgentPatch = (onSuccess?: (a: Agent) => void) => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async ({ id, payload }: { id: string; payload: AgentUpdatePayload }) => {
      const { data } = await api.patch<Agent>(`${BASE}${id}/`, payload, {
        headers: authHeaders(),
      })
      return data
    },
    onSuccess: (a) => {
      toast.success("Agent updated")
      qc.invalidateQueries({ queryKey: agentsKeys.detail(a.id) })
      qc.invalidateQueries({ queryKey: agentsKeys.all })
      onSuccess?.(a)
    },
    onError: (err) => toast.error(handleApiError(err)),
  })
}

export const useUpdateAgentPut = (onSuccess?: (a: Agent) => void) => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async ({ id, payload }: { id: string; payload: AgentCreatePayload }) => {
      const { data } = await api.put<Agent>(`${BASE}${id}/`, payload, {
        headers: authHeaders(),
      })
      return data
    },
    onSuccess: (a) => {
      toast.success("Agent replaced")
      qc.invalidateQueries({ queryKey: agentsKeys.detail(a.id) })
      qc.invalidateQueries({ queryKey: agentsKeys.all })
      onSuccess?.(a)
    },
    onError: (err) => toast.error(handleApiError(err)),
  })
}

export const useDeleteAgent = (onSuccess?: () => void) => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (id: string) => {
      await api.delete(`${BASE}${id}/`, {
        headers: authHeaders(),
      })
    },
    onSuccess: () => {
      toast.success("Agent deleted")
      qc.invalidateQueries({ queryKey: agentsKeys.all })
      onSuccess?.()
    },
    onError: (err) => toast.error(handleApiError(err)),
  })
}

export const useAgentBusiness = (id?: string | null) => {
  return useQuery({
    queryKey: agentsKeys.business(id ?? null),
    queryFn: async () => {
      const { data } = await api.get<any>(`${BASE}${id}/business/`, {
        headers: authHeaders(),
      })
      return data
    },
    enabled: !!id,
  })
}

export const useAgentFlows = (id?: string | null, query?: FlowsListQuery) => {
  return useQuery({
    queryKey: agentsKeys.flows(id ?? null, query),
    queryFn: async () => {
      const { data } = await api.get<any[]>(`${BASE}${id}/flows/`, {
        params: compactParams(query ?? {}),
        headers: authHeaders(),
      })
      return data
    },
    enabled: !!id,
    staleTime: 1000 * 60,
  })
}

export const useAgentTools = (id?: string | null, query?: ToolsListQuery) => {
  return useQuery({
    queryKey: agentsKeys.tools(id ?? null, query),
    queryFn: async () => {
      const { data } = await api.get<any[]>(`${BASE}${id}/tools/`, {
        params: compactParams(query ?? {}),
        headers: authHeaders(),
      })
      return data
    },
    enabled: !!id,
    staleTime: 1000 * 60,
  })
}
