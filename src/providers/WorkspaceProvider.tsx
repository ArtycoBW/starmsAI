/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"
import { createContext, useContext, useEffect, useState } from "react"
import { useWorkspaces } from "@/hooks/useWorkspaces"

type WorkspaceContextType = {
  activeWorkspace: any | null
  setActiveWorkspace: (ws: any) => void
}

const WorkspaceContext = createContext<WorkspaceContextType>({
  activeWorkspace: null,
  setActiveWorkspace: () => {},
})

export const WorkspaceProvider = ({ children }: { children: React.ReactNode }) => {
  const { data: workspaces } = useWorkspaces()
  const [activeWorkspace, setActiveWorkspace] = useState<any | null>(null)

  useEffect(() => {
    if (workspaces?.length) {
      const savedSlug = localStorage.getItem("active_workspace")
      const found =
        workspaces.find((w: any) => w.slug === savedSlug) || workspaces[0]
      setActiveWorkspace(found)
      localStorage.setItem("active_workspace", found.slug)
    }
  }, [workspaces])

  const handleSetWorkspace = (ws: any) => {
    setActiveWorkspace(ws)
    localStorage.setItem("active_workspace", ws.slug)
  }

  return (
    <WorkspaceContext.Provider
      value={{ activeWorkspace, setActiveWorkspace: handleSetWorkspace }}
    >
      {children}
    </WorkspaceContext.Provider>
  )
}

export const useWorkspace = () => useContext(WorkspaceContext)
