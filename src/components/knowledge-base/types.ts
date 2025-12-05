export type FileDoc = {
  id: string
  kind: "file"
  title: string
  size?: number
  dataUrl?: string
}

export type UrlDoc = {
  id: string
  kind: "url"
  title: string
  url: string
}

export type TextDoc = {
  id: string
  kind: "text"
  title: string
  content: string
  size?: number
}

export type Doc = FileDoc | UrlDoc | TextDoc

export type KB = {
  id: string
  name: string
  status: "in-progress" | "ready"
  docs: Doc[]
}
