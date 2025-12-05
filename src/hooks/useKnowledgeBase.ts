/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import api from "@/library/axios"
import { handleApiError } from "@/library/handleApiError"
import { toast } from "sonner"

export type KnowledgeBase = {
  id: string
  workspace: string
  name: string
  description?: string
  status: string
  documents?: any[]
  created_at?: string
  updated_at?: string
}

export const useKnowledgeBases = (params?: { ordering?: string; search?: string }) => {
  return useQuery({
    queryKey: ["kb-bases", params?.ordering ?? "", params?.search ?? ""],
    queryFn: async () => {
      const token = localStorage.getItem("access")
      if (!token) throw new Error("No token found")
      const { data } = await api.get("/api/knowledge/bases/", {
        params,
        headers: { Authorization: `JWT ${token}` },
      })
      return data as KnowledgeBase[]
    },
    staleTime: 1000 * 60 * 2,
  })
}

export const useKnowledgeBase = (id?: string) => {
  return useQuery({
    queryKey: ["kb-base", id],
    queryFn: async () => {
      const token = localStorage.getItem("access")
      if (!token) throw new Error("No token found")
      const { data } = await api.get(`/api/knowledge/bases/${id}/`, {
        headers: { Authorization: `JWT ${token}` },
      })
      return data as KnowledgeBase
    },
    enabled: !!id,
  })
}

export const useCreateKnowledgeBase = (onSuccess?: (res: KnowledgeBase) => void) => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (payload: { workspace: string; name: string; description?: string; status?: string }) => {
      const token = localStorage.getItem("access")
      if (!token) throw new Error("No token found")
      const { data } = await api.post("/api/knowledge/bases/", payload, {
        headers: { Authorization: `JWT ${token}` },
      })
      return data as KnowledgeBase
    },
    onSuccess: (res) => {
      toast.success("Knowledge base created")
      qc.invalidateQueries({ queryKey: ["kb-bases"] })
      qc.invalidateQueries({ queryKey: ["kb-base", res.id] })
      onSuccess?.(res)
    },
    onError: (err) => toast.error(handleApiError(err)),
  })
}

export const usePatchKnowledgeBase = (onSuccess?: (res: KnowledgeBase) => void) => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async ({ id, payload }: { id: string; payload: Record<string, any> }) => {
      const token = localStorage.getItem("access")
      if (!token) throw new Error("No token found")
      const { data } = await api.patch(`/api/knowledge/bases/${id}/`, payload, {
        headers: { Authorization: `JWT ${token}` },
      })
      return data as KnowledgeBase
    },
    onSuccess: (res) => {
      toast.success("Knowledge base updated")
      qc.invalidateQueries({ queryKey: ["kb-bases"] })
      qc.invalidateQueries({ queryKey: ["kb-base", res.id] })
      onSuccess?.(res)
    },
    onError: (err) => toast.error(handleApiError(err)),
  })
}

export const usePutKnowledgeBase = (onSuccess?: (res: KnowledgeBase) => void) => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async ({ id, payload }: { id: string; payload: { workspace?: string; name: string; description?: string; status?: string } }) => {
      const token = localStorage.getItem("access")
      if (!token) throw new Error("No token found")
      const { data } = await api.put(`/api/knowledge/bases/${id}/`, payload, {
        headers: { Authorization: `JWT ${token}` },
      })
      return data as KnowledgeBase
    },
    onSuccess: (res) => {
      toast.success("Knowledge base replaced")
      qc.invalidateQueries({ queryKey: ["kb-bases"] })
      qc.invalidateQueries({ queryKey: ["kb-base", res.id] })
      onSuccess?.(res)
    },
    onError: (err) => toast.error(handleApiError(err)),
  })
}

export const useDeleteKnowledgeBase = (onSuccess?: () => void) => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (id: string) => {
      const token = localStorage.getItem("access")
      if (!token) throw new Error("No token found")
      await api.delete(`/api/knowledge/bases/${id}/`, {
        headers: { Authorization: `JWT ${token}` },
      })
      return id
    },
    onSuccess: (deletedId) => {
      toast.success("Knowledge base deleted")
      qc.invalidateQueries({ queryKey: ["kb-bases"] })
      qc.removeQueries({ queryKey: ["kb-base", deletedId] })
      qc.invalidateQueries({ queryKey: ["kb-docs"] })
      onSuccess?.()
    },
    onError: (err) => toast.error(handleApiError(err)),
  })
}
