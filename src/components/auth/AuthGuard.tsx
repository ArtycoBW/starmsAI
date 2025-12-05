"use client"

import { usePathname, useRouter } from "next/navigation"
import { useEffect, useState } from "react"

export default function AuthGuard({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const pathname = usePathname()
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const check = () => {
      const token = typeof window !== "undefined" ? localStorage.getItem("access") : null
      if (!token) {
        router.replace(`/login?next=${encodeURIComponent(pathname)}`)
        return
      }
      setReady(true)
    }
    check()
    const onStorage = (e: StorageEvent) => {
      if (e.key === "access") check()
    }
    window.addEventListener("storage", onStorage)
    return () => window.removeEventListener("storage", onStorage)
  }, [router, pathname])

  if (!ready) return null
  return <>{children}</>
}
