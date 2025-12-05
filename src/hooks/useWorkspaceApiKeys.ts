"use client"

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import api from "@/library/axios"
import { toast } from "sonner"
import { handleApiError } from "@/library/handleApiError"

export type WorkspaceApiKey = {
  id: string
  workspace: string
  name: string
  prefix: string
  secret?: string
  mask?: string
  last_used_at?: string | null
  revoked_at?: string | null
  created_at?: string
  updated_at?: string
}

export type CreateApiKeyPayload = {
  workspace: string
  name: string
  revoked_at?: string | null
}

export type RotateApiKeyPayload = {
  workspace: string
  name?: string
  revoked_at?: string | null
}

const auth = () => {
  const token = localStorage.getItem("access")
  if (!token) throw new Error("No token found")
  return { Authorization: `JWT ${token}` }
}

export const useWorkspaceApiKeys = (
  workspaceSlug?: string,
  params?: { ordering?: string; search?: string }
) => {
  return useQuery({
    queryKey: ["ws-api-keys", workspaceSlug, params?.ordering ?? "", params?.search ?? ""],
    queryFn: async () => {
      if (!workspaceSlug) return [] as WorkspaceApiKey[]
      const { data } = await api.get(`/api/workspaces/${workspaceSlug}/api-keys/`, {
        params,
        headers: auth(),
      })
      return data as WorkspaceApiKey[]
    },
    enabled: !!workspaceSlug,
    staleTime: 1000 * 60 * 2,
  })
}

export const useCreateApiKey = (workspaceSlug: string, onSuccess?: (k: WorkspaceApiKey) => void) => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (payload: CreateApiKeyPayload) => {
      const { data } = await api.post(`/api/workspaces/${workspaceSlug}/api-keys/`, payload, {
        headers: auth(),
      })
      return data as WorkspaceApiKey
    },
    onSuccess: (res) => {
      toast.success("API key created")
      qc.invalidateQueries({ queryKey: ["ws-api-keys", workspaceSlug] })
      onSuccess?.(res)
    },
    onError: (err) => toast.error(handleApiError(err)),
  })
}

export const useDeleteApiKey = (workspaceSlug: string, onSuccess?: () => void) => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (id: string) => {
      await api.delete(`/api/workspaces/${workspaceSlug}/api-keys/${id}/`, {
        headers: auth(),
      })
      return id
    },
    onSuccess: () => {
      toast.success("API key deleted")
      qc.invalidateQueries({ queryKey: ["ws-api-keys", workspaceSlug] })
      onSuccess?.()
    },
    onError: (err) => toast.error(handleApiError(err)),
  })
}

export const useRotateApiKey = (workspaceSlug: string, onSuccess?: (k: WorkspaceApiKey) => void) => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async ({ id, payload }: { id: string; payload: RotateApiKeyPayload }) => {
      const { data } = await api.post(`/api/workspaces/${workspaceSlug}/api-keys/${id}/rotate/`, payload, {
        headers: auth(),
      })
      return data as WorkspaceApiKey
    },
    onSuccess: (res) => {
      toast.success("API key rotated")
      qc.invalidateQueries({ queryKey: ["ws-api-keys", workspaceSlug] })
      onSuccess?.(res)
    },
    onError: (err) => toast.error(handleApiError(err)),
  })
}
