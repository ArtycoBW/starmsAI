/* eslint-disable @typescript-eslint/no-explicit-any */
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import api from "@/library/axios"
import { handleApiError } from "@/library/handleApiError"
import { toast } from "sonner"

export const useWorkspaces = () => {
  return useQuery({
    queryKey: ["workspaces"],
    queryFn: async () => {
      const token = localStorage.getItem("access")
      if (!token) throw new Error("No token found")
      const { data } = await api.get("/api/workspaces/", {
        headers: { Authorization: `JWT ${token}` },
      })
      return data
    },
    staleTime: 1000 * 60 * 2,
  })
}

export const useCreateWorkspace = (onSuccess?: () => void) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (payload: {
      name: string
      description?: string
      is_active?: boolean
      settings?: {
        allow_public_invites?: boolean
        default_role?: string
        config?: string
      }
    }) => {
      const token = localStorage.getItem("access")
      if (!token) throw new Error("No token found")
      const { data } = await api.post("/api/workspaces/", payload, {
        headers: { Authorization: `JWT ${token}` },
      })
      return data
    },
    onSuccess: () => {
      toast.success("Workspace created successfully!")
      queryClient.invalidateQueries({ queryKey: ["workspaces"] })
      onSuccess?.()
    },
    onError: (err) => {
      toast.error(handleApiError(err))
    },
  })
}

export const useWorkspaceBySlug = (slug: string) => {
  return useQuery({
    queryKey: ["workspace", slug],
    queryFn: async () => {
      const token = localStorage.getItem("access")
      if (!token) throw new Error("No token found")
      const { data } = await api.get(`/api/workspaces/${slug}/`, {
        headers: { Authorization: `JWT ${token}` },
      })
      return data
    },
    enabled: !!slug,
  })
}

export const useUpdateWorkspace = (onSuccess?: () => void) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async ({
      slug,
      payload,
    }: {
      slug: string
      payload: Record<string, any>
    }) => {
      const token = localStorage.getItem("access")
      if (!token) throw new Error("No token found")
      const { data } = await api.patch(`/api/workspaces/${slug}/`, payload, {
        headers: { Authorization: `JWT ${token}` },
      })
      return data
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["workspaces"] })
      onSuccess?.()
    },
  })
}

export const useDeleteWorkspace = (onSuccess?: () => void) => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: async (slug: string) => {
      const token = localStorage.getItem("access")
      if (!token) throw new Error("No token found")

      await api.delete(`/api/workspaces/${slug}/`, {
        headers: { Authorization: `JWT ${token}` },
      })
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["workspaces"] })
      onSuccess?.()
    },
  })
}