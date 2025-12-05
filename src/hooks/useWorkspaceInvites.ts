import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import api from "@/library/axios"
import { handleApiError } from "@/library/handleApiError"
import { toast } from "sonner"
import { WorkspaceUserLite } from "./useWorkspacesUsers"
import { auth } from "@/library/auth"

export type WorkspaceInvite = {
  id: string
  workspace: string
  email: string
  role: string
  token: string
  invited_by: WorkspaceUserLite
  accepted_by?: WorkspaceUserLite | null
  expires_at?: string | null
  revoked_at?: string | null
  created_at?: string
  updated_at?: string
}

export type CreateInvitePayload = {
  workspace: string
  email: string
  role: string
  expires_at?: string | null
  revoked_at?: string | null
}

export type AcceptInvitePayload = {
  token: string
}
export const useWorkspaceInvites = (
  workspaceSlug?: string,
  params?: { ordering?: string; search?: string }
) => {
  return useQuery({
    queryKey: ["ws-invites", workspaceSlug, params?.ordering ?? "", params?.search ?? ""],
    queryFn: async () => {
      if (!workspaceSlug) return [] as WorkspaceInvite[]
      const { data } = await api.get(`/api/workspaces/${workspaceSlug}/invites/`, {
        params,
        headers: auth(),
      })
      return data as WorkspaceInvite[]
    },
    enabled: !!workspaceSlug,
    staleTime: 1000 * 60 * 2,
  })
}

export const useCreateWorkspaceInvite = (workspaceSlug: string, onSuccess?: (i: WorkspaceInvite) => void) => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (payload: CreateInvitePayload) => {
      const { data } = await api.post(`/api/workspaces/${workspaceSlug}/invites/`, payload, {
        headers: auth(),
      })
      return data as WorkspaceInvite
    },
    onSuccess: (res) => {
      toast.success("Invite sent")
      qc.invalidateQueries({ queryKey: ["ws-invites", workspaceSlug] })
      onSuccess?.(res)
    },
    onError: (err) => toast.error(handleApiError(err)),
  })
}

export const useDeleteWorkspaceInvite = (workspaceSlug: string, onSuccess?: () => void) => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (id: string) => {
      await api.delete(`/api/workspaces/${workspaceSlug}/invites/${id}/`, {
        headers: auth(),
      })
      return id
    },
    onSuccess: () => {
      toast.success("Invite revoked")
      qc.invalidateQueries({ queryKey: ["ws-invites", workspaceSlug] })
      onSuccess?.()
    },
    onError: (err) => toast.error(handleApiError(err)),
  })
}

export const useAcceptWorkspaceInvite = (workspaceSlug: string, onSuccess?: (i: WorkspaceInvite) => void) => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (payload: AcceptInvitePayload) => {
      const { data } = await api.post(`/api/workspaces/${workspaceSlug}/invites/accept/`, payload, {
        headers: auth(),
      })
      return data as WorkspaceInvite
    },
    onSuccess: (res) => {
      toast.success("Invite accepted")
      qc.invalidateQueries({ queryKey: ["ws-invites", workspaceSlug] })
      qc.invalidateQueries({ queryKey: ["ws-members", workspaceSlug] })
      onSuccess?.(res)
    },
    onError: (err) => toast.error(handleApiError(err)),
  })
}
