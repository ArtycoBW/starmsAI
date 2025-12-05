/* eslint-disable @typescript-eslint/no-explicit-any */
import { useMutation, useQueryClient } from "@tanstack/react-query"
import api from "@/library/axios"
import { toast } from "sonner"
import { handleApiError } from "@/library/handleApiError"

const headersWith = (workspaceSlug?: string | null) => {
  const token = localStorage.getItem("access")
  if (!token) throw new Error("No token found")
  const h: Record<string, string> = { Authorization: `JWT ${token}` }
  if (workspaceSlug) h["X-Workspace"] = workspaceSlug
  return h
}

export type VoiceAgentType = "conversation_flow" | "single_prompt" | "multi_prompt" | "custom_llm"

export const useCreateVoiceAgent = (workspaceSlug?: string | null, onSuccess?: (agent: any) => void) => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (payload: { name?: string; type: VoiceAgentType; template?: string; config?: Record<string, any> }) => {
      const { data } = await api.post("/api/agents/", payload, { headers: headersWith(workspaceSlug) })
      return data
    },
    onSuccess: (data) => {
      toast.success("Agent created")
      qc.invalidateQueries({ queryKey: ["agents"] })
      onSuccess?.(data)
    },
    onError: (err) => toast.error(handleApiError(err)),
  })
}
