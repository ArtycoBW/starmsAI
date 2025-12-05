/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import api from "@/library/axios"
import { handleApiError } from "@/library/handleApiError"
import { toast } from "sonner"

export type KnowledgeDocument = {
  id: string
  knowledge_base: string
  source_type: "file" | "url" | "sitemap"
  title: string
  file_url?: string
  file_ext?: string
  size?: number | string
  original_url?: string
  sitemap_url?: string
  metadata?: string
  status?: string
  errors?: string
  created_at?: string
  updated_at?: string
}

type DocPayload = {
  knowledge_base: string
  source_type: "file" | "url" | "sitemap"
  title: string
  file?: File | Blob | null
  original_url?: string | null
  sitemap_url?: string | null
  metadata?: string | Record<string, any> | null
}

const toFormData = (payload: Partial<DocPayload>) => {
  const fd = new FormData()
  if (payload.knowledge_base) fd.append("knowledge_base", payload.knowledge_base)
  if (payload.source_type) fd.append("source_type", payload.source_type)
  if (payload.title) fd.append("title", payload.title)
  if (payload.file) fd.append("file", payload.file as Blob)
  if (payload.original_url) fd.append("original_url", payload.original_url)
  if (payload.sitemap_url) fd.append("sitemap_url", payload.sitemap_url)
  if (payload.metadata != null) {
    const v = typeof payload.metadata === "string" ? payload.metadata : JSON.stringify(payload.metadata)
    fd.append("metadata", v)
  }
  return fd
}

export const useKnowledgeDocuments = (params?: { ordering?: string; search?: string }) => {
  return useQuery({
    queryKey: ["kb-docs", params?.ordering ?? "", params?.search ?? ""],
    queryFn: async () => {
      const token = localStorage.getItem("access")
      if (!token) throw new Error("No token found")
      const { data } = await api.get("/api/knowledge/documents/", {
        params,
        headers: { Authorization: `JWT ${token}` },
      })
      return data as KnowledgeDocument[]
    },
    staleTime: 1000 * 60 * 2,
  })
}

export const useKnowledgeDocument = (id?: string) => {
  return useQuery({
    queryKey: ["kb-doc", id],
    queryFn: async () => {
      const token = localStorage.getItem("access")
      if (!token) throw new Error("No token found")
      const { data } = await api.get(`/api/knowledge/documents/${id}/`, {
        headers: { Authorization: `JWT ${token}` },
      })
      return data as KnowledgeDocument
    },
    enabled: !!id,
  })
}

export const useCreateKnowledgeDocument = (onSuccess?: (res: KnowledgeDocument) => void) => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async (payload: DocPayload) => {
      const token = localStorage.getItem("access")
      if (!token) throw new Error("No token found")
      const form = toFormData(payload)
      const { data } = await api.post("/api/knowledge/documents/", form, {
        headers: { Authorization: `JWT ${token}` },
      })
      return data as KnowledgeDocument
    },
    onSuccess: (res) => {
      toast.success("Document created")
      qc.invalidateQueries({ queryKey: ["kb-docs"] })
      qc.invalidateQueries({ queryKey: ["kb-base", res.knowledge_base] })
      onSuccess?.(res)
    },
    onError: (err) => toast.error(handleApiError(err)),
  })
}

export const usePatchKnowledgeDocument = (onSuccess?: (res: KnowledgeDocument) => void) => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async ({ id, payload }: { id: string; payload: Partial<DocPayload> }) => {
      const token = localStorage.getItem("access")
      if (!token) throw new Error("No token found")
      const form = toFormData(payload)
      const { data } = await api.patch(`/api/knowledge/documents/${id}/`, form, {
        headers: { Authorization: `JWT ${token}` },
      })
      return data as KnowledgeDocument
    },
    onSuccess: (res) => {
      toast.success("Document updated")
      qc.invalidateQueries({ queryKey: ["kb-docs"] })
      qc.invalidateQueries({ queryKey: ["kb-doc", res.id] })
      qc.invalidateQueries({ queryKey: ["kb-base", res.knowledge_base] })
      onSuccess?.(res)
    },
    onError: (err) => toast.error(handleApiError(err)),
  })
}

export const usePutKnowledgeDocument = (onSuccess?: (res: KnowledgeDocument) => void) => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async ({ id, payload }: { id: string; payload: DocPayload }) => {
      const token = localStorage.getItem("access")
      if (!token) throw new Error("No token found")
      const form = toFormData(payload)
      const { data } = await api.put(`/api/knowledge/documents/${id}/`, form, {
        headers: { Authorization: `JWT ${token}` },
      })
      return data as KnowledgeDocument
    },
    onSuccess: (res) => {
      toast.success("Document replaced")
      qc.invalidateQueries({ queryKey: ["kb-docs"] })
      qc.invalidateQueries({ queryKey: ["kb-doc", res.id] })
      qc.invalidateQueries({ queryKey: ["kb-base", res.knowledge_base] })
      onSuccess?.(res)
    },
    onError: (err) => toast.error(handleApiError(err)),
  })
}

export const useDeleteKnowledgeDocument = (onSuccess?: () => void) => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: async ({ id, baseId }: { id: string; baseId: string }) => {
      const token = localStorage.getItem("access")
      if (!token) throw new Error("No token found")
      await api.delete(`/api/knowledge/documents/${id}/`, {
        headers: { Authorization: `JWT ${token}` },
      })
      return { id, baseId }
    },
    onSuccess: ({ baseId }) => {
      toast.success("Document deleted")
      qc.invalidateQueries({ queryKey: ["kb-docs"] })
      qc.invalidateQueries({ queryKey: ["kb-base", baseId] })
      onSuccess?.()
    },
    onError: (err) => toast.error(handleApiError(err)),
  })
}
