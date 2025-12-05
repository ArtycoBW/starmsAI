/* eslint-disable @typescript-eslint/no-explicit-any */
"use client"

import { useMemo, useState } from "react"
import { Sidebar } from "@/components/sidebar/Sidebar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import {
  Dialog, DialogTrigger, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter, DialogClose,
} from "@/components/ui/dialog"
import {
  Select, SelectTrigger, SelectContent, SelectItem, SelectValue,
} from "@/components/ui/select"
import {
  DropdownMenu, DropdownMenuTrigger, DropdownMenuContent, DropdownMenuItem,
} from "@/components/ui/dropdown-menu"
import { useWorkspace } from "@/providers/WorkspaceProvider"
import {
  useWorkspaceInvites,
  useCreateWorkspaceInvite,
  useDeleteWorkspaceInvite,
  useAcceptWorkspaceInvite,
  WorkspaceInvite,
} from "@/hooks/useWorkspaceInvites"
import { useUser } from "@/hooks/useUser"
import { toast } from "sonner"
import {
  MoreHorizontal, UserPlus2, Loader2, Copy, CheckCircle2, Clock, Ban,
} from "lucide-react"

const ROLE_ITEMS = [
  { value: "admin",     label: "Admin" },
  { value: "developer", label: "Developer" },
  { value: "member",    label: "Member" },
] as const

const roleLabel: Record<string, string> = { admin: "Admin", developer: "Developer", member: "Member" }

function StatusBadge(inv: WorkspaceInvite) {
  if (inv.revoked_at) return <Badge className="border-0 bg-rose-500/15 text-rose-400"><Ban className="mr-1 h-3 w-3" />Revoked</Badge>
  if (inv.accepted_by) return <Badge className="border-0 bg-emerald-500/15 text-emerald-400"><CheckCircle2 className="mr-1 h-3 w-3" />Accepted</Badge>
  return <Badge className="border-0 bg-amber-500/15 text-amber-400"><Clock className="mr-1 h-3 w-3" />Pending</Badge>
}

export default function InvitesPage() {
  const { activeWorkspace } = useWorkspace()
  const slug = activeWorkspace?.slug ?? ""
  const { data: me } = useUser()

  const [search, setSearch] = useState("")
  const [ordering, setOrdering] = useState<string | undefined>(undefined)

  const { data: invites = [], isLoading, isRefetching, refetch } = useWorkspaceInvites(slug, { search, ordering })
  const createInvite = useCreateWorkspaceInvite(slug)
  const deleteInvite = useDeleteWorkspaceInvite(slug, () => refetch())
  const acceptInvite = useAcceptWorkspaceInvite(slug, () => refetch())

  const [open, setOpen] = useState(false)
  const [email, setEmail] = useState("")
  const [role, setRole] = useState<"admin" | "developer" | "member">("developer")

  const canSubmit = useMemo(() => /\S+@\S+\.\S+/.test(email.trim()), [email])

  const copyLink = (token: string) => {
    const link = `${window.location.origin}/accept-invite?token=${token}`
    navigator.clipboard.writeText(link)
    toast.success("Invite link copied")
  }

  return (
    <div className="flex">
      <Sidebar />

      <main className="flex-1 bg-background">
        <div className="flex items-center justify-between px-5 py-3">
          <div className="flex items-center gap-2">
            <UserPlus2 className="h-4 w-4 text-muted-foreground" />
            <div className="text-sm font-semibold text-muted-foreground">Invites</div>
          </div>

          <div className="ml-auto flex items-center gap-2">
            <Input
              placeholder="Search email…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-56"
            />
            <Select value={ordering} onValueChange={(v) => setOrdering(v || undefined)}>
              <SelectTrigger className="w-44"><SelectValue placeholder="Ordering" /></SelectTrigger>
              <SelectContent>
                <SelectItem value="-created_at">Newest</SelectItem>
                <SelectItem value="created_at">Oldest</SelectItem>
                <SelectItem value="email">Email ↑</SelectItem>
                <SelectItem value="-email">Email ↓</SelectItem>
              </SelectContent>
            </Select>

            <Button variant="outline" onClick={() => refetch()}>Refresh</Button>

            <Dialog open={open} onOpenChange={setOpen}>
              <DialogTrigger asChild>
                <Button className="gap-2 bg-[color:var(--brand)] text-[color:var(--brand-foreground)] hover:opacity-90">
                  <UserPlus2 className="h-4 w-4" />
                  New invite
                </Button>
              </DialogTrigger>

              <DialogContent className="sm:max-w-[380px]">
                <DialogHeader>
                  <DialogTitle>Create invite</DialogTitle>
                  <DialogDescription>Send an invitation to join this workspace.</DialogDescription>
                </DialogHeader>

                <div className="grid gap-4">
                  <div className="grid gap-2">
                    <Label>Email</Label>
                    <Input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="user@example.com" autoFocus />
                  </div>

                  <div className="grid gap-2">
                    <Label>Role</Label>
                    <Select value={role} onValueChange={(v: any) => setRole(v)}>
                      <SelectTrigger className="w-full justify-between"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        {ROLE_ITEMS.map(r => (
                          <SelectItem key={r.value} value={r.value}>{r.label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <DialogFooter className="gap-2">
                  <DialogClose asChild><Button variant="outline">Cancel</Button></DialogClose>
                  <Button
                    disabled={!canSubmit || createInvite.isPending}
                    onClick={() => createInvite.mutate({ workspace: slug, email: email.trim(), role })}
                    className="min-w-24 bg-[color:var(--brand)] text-[color:var(--brand-foreground)] hover:opacity-90"
                  >
                    {createInvite.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : "Send"}
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        <Separator />

        <div className="rounded-xl border bg-card m-5 mt-4">
          <div className="grid grid-cols-12 gap-3 px-4 py-3 text-xs text-muted-foreground">
            <div className="col-span-5">Email</div>
            <div className="col-span-2">Role</div>
            <div className="col-span-3">Status</div>
            <div className="col-span-2 text-right">Actions</div>
          </div>
          <Separator />

          {isLoading ? (
            <div className="p-6 text-muted-foreground">Loading invites…</div>
          ) : invites.length === 0 ? (
            <div className="p-6 text-muted-foreground">No invites yet.</div>
          ) : (
            <ul className="divide-y">
              {invites.map(inv => {
                const isMine = inv.email?.toLowerCase() === me?.email?.toLowerCase()
                const canAccept = isMine && !inv.accepted_by && !inv.revoked_at
                return (
                  <li key={inv.id} className="grid grid-cols-12 items-center gap-3 px-4 py-3">
                    <div className="col-span-5">{inv.email}</div>
                    <div className="col-span-2">
                      <Badge className="border-0 bg-muted text-foreground/80">{roleLabel[inv.role as string] ?? inv.role}</Badge>
                    </div>
                    <div className="col-span-3"><StatusBadge {...inv} /></div>
                    <div className="col-span-2 flex items-center justify-end gap-2">
                      <Button size="sm" variant="outline" onClick={() => copyLink(inv.token)}>
                        <Copy className="mr-2 h-4 w-4" /> Copy
                      </Button>
                      {canAccept && (
                        <Button
                          size="sm"
                          onClick={() => acceptInvite.mutate({ token: inv.token })}
                          disabled={acceptInvite.isPending}
                          className="bg-[color:var(--brand)] text-[color:var(--brand-foreground)] hover:opacity-90"
                        >
                          {acceptInvite.isPending ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : null}
                          Accept
                        </Button>
                      )}
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button size="icon" variant="outline" className="h-8 w-8">
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuItem
                            className="text-rose-600 dark:text-rose-400"
                            onClick={() => deleteInvite.mutate(inv.id)}
                          >
                            Revoke
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </div>
                  </li>
                )
              })}
            </ul>
          )}

          {isRefetching && <div className="px-4 py-2 text-right text-xs text-muted-foreground">Refreshing…</div>}
        </div>
      </main>
    </div>
  )
}
