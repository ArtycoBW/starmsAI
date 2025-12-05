 
"use client"

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import api from "@/library/axios"
import { handleApiError } from "@/library/handleApiError"
import { toast } from "sonner"
import { auth } from "@/library/auth"

export type WorkspaceUserLite = {
  id: string | number
  email: string
  first_name?: string
  last_name?: string
}

export type WorkspaceMember = {
  id: string
  workspace: string
  user: WorkspaceUserLite
  role: string
  is_active: boolean
  created_at?: string
  updated_at?: string
}

export type CreateMemberPayload = {
  workspace: string
  user_id: string | number
  role: string
  is_active?: boolean
}

export type PatchMemberPayload = Partial<CreateMemberPayload>

export type ChangeRolePayload = {
  workspace: string
  user_id: string | number
  role: string
  is_active?: boolean
}

export const useWorkspaceMembers = (
  workspaceSlug?: string,
  params?: { ordering?: string; search?: string }
) => {
  return useQuery({
    queryKey: ["ws-members", workspaceSlug, params?.ordering ?? "", params?.search ?? ""],
    queryFn: async () => {
      if (!workspaceSlug) return [] as WorkspaceMember[]
      const { data } = await api.get(`/api/workspaces/${workspaceSlug}/members/`, {
        params,
        headers: auth(),
      })
      return data as WorkspaceMember[]
    },
    enabled: !!workspaceSlug,
    staleTime: 1000 * 60 * 2,
  })
}

export const useCreateWorkspaceMember = (workspaceSlug: string, onSuccess?: (m: WorkspaceMember) => void) => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (payload: CreateMemberPayload) => {
      const { data } = await api.post(`/api/workspaces/${workspaceSlug}/members/`, payload, {
        headers: auth(),
      })
      return data as WorkspaceMember
    },
    onSuccess: (res) => {
      toast.success("Member added")
      qc.invalidateQueries({ queryKey: ["ws-members", workspaceSlug] })
      onSuccess?.(res)
    },
    onError: (err) => toast.error(handleApiError(err)),
  })
}

export const usePatchWorkspaceMember = (workspaceSlug: string, onSuccess?: (m: WorkspaceMember) => void) => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async ({ id, payload }: { id: string; payload: PatchMemberPayload }) => {
      const { data } = await api.patch(`/api/workspaces/${workspaceSlug}/members/${id}/`, payload, {
        headers: auth(),
      })
      return data as WorkspaceMember
    },
    onSuccess: (res) => {
      toast.success("Member updated")
      qc.invalidateQueries({ queryKey: ["ws-members", workspaceSlug] })
      onSuccess?.(res)
    },
    onError: (err) => toast.error(handleApiError(err)),
  })
}

export const useDeleteWorkspaceMember = (workspaceSlug: string, onSuccess?: () => void) => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (id: string) => {
      await api.delete(`/api/workspaces/${workspaceSlug}/members/${id}/`, {
        headers: auth(),
      })
      return id
    },
    onSuccess: () => {
      toast.success("Member removed")
      qc.invalidateQueries({ queryKey: ["ws-members", workspaceSlug] })
      onSuccess?.()
    },
    onError: (err) => toast.error(handleApiError(err)),
  })
}

export const useChangeWorkspaceMemberRole = (workspaceSlug: string, onSuccess?: (m: WorkspaceMember) => void) => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (payload: ChangeRolePayload) => {
      const { data } = await api.post(`/api/workspaces/${workspaceSlug}/members/change-role/`, payload, {
        headers: auth(),
      })
      return data as WorkspaceMember
    },
    onSuccess: (res) => {
      toast.success("Role updated")
      qc.invalidateQueries({ queryKey: ["ws-members", workspaceSlug] })
      onSuccess?.(res)
    },
    onError: (err) => toast.error(handleApiError(err)),
  })
}
