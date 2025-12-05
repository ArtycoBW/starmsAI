/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { useMemo, useState } from "react";
import { useWorkspace } from "@/providers/WorkspaceProvider";
import {
  useWorkspaceMembers,
  useChangeWorkspaceMemberRole,
  useDeleteWorkspaceMember,
} from "@/hooks/useWorkspacesUsers";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";
import {
  Select,
  SelectTrigger,
  SelectContent,
  SelectItem,
  SelectValue,
} from "@/components/ui/select";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Separator } from "@/components/ui/separator";
import { Loader2, MoreHorizontal, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { useCreateWorkspaceInvite } from "@/hooks/useWorkspaceInvites";
import { TransText, useI18n } from "@/i18n";

type WorkspaceRole = "admin" | "developer" | "member";

function RoleBadge({ role }: { role: WorkspaceRole }) {
  const { t } = useI18n();
  const tone =
    role === "admin"
      ? "bg-orange-500/15 text-orange-400"
      : role === "developer"
      ? "bg-sky-500/15 text-sky-400"
      : "bg-emerald-500/15 text-emerald-400";
  const label =
    role === "admin"
      ? t("ws.users.role.admin")
      : role === "developer"
      ? t("ws.users.role.developer")
      : t("ws.users.role.member");
  return <Badge className={`${tone} border-0`}>{label}</Badge>;
}

export default function SettingsUsersPage() {
  const { t } = useI18n();
  const { activeWorkspace } = useWorkspace();
  const slug = activeWorkspace?.slug ?? null;

  const [ordering, setOrdering] = useState<string | undefined>(undefined);
  const [search, setSearch] = useState<string>("");
  const { data: members = [], isLoading, isRefetching, refetch } = useWorkspaceMembers(slug ?? undefined, {
    ordering,
    search,
  });

  const [inviteOpen, setInviteOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [role, setRole] = useState<WorkspaceRole>("developer");

  const sendInvite = useCreateWorkspaceInvite(slug ?? "", () => {
    setInviteOpen(false);
    setEmail("");
    setRole("developer");
  });
  const changeRole = useChangeWorkspaceMemberRole(slug ?? "", () => {});
  const removeMember = useDeleteWorkspaceMember(slug ?? "", () => {});

  const canSubmit = useMemo(
    () => /\S+@\S+\.\S+/.test(email.trim()) && !!role && !!slug,
    [email, role, slug]
  );

  if (!slug) {
    return <div className="panel m-6 p-6 text-muted-foreground"><TransText k="ws.common.no_workspace" /></div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <h1 className="text-xl font-semibold"><TransText k="ws.users.title" /></h1>
        <div className="flex w-full items-center gap-2 sm:w-auto">
          {/* <Input
            placeholder={t("ws.users.search_placeholder")}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="sm:w-64"
          /> */}
          <Select value={ordering} onValueChange={(v) => setOrdering(v || undefined)}>
            <SelectTrigger className="w-40">
              <SelectValue placeholder={t("ws.users.ordering")} />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="user__email">{t("ws.users.order.email_asc")}</SelectItem>
              <SelectItem value="-user__email">{t("ws.users.order.email_desc")}</SelectItem>
              <SelectItem value="role">{t("ws.users.order.role_asc")}</SelectItem>
              <SelectItem value="-role">{t("ws.users.order.role_desc")}</SelectItem>
              <SelectItem value="-created_at">{t("ws.users.order.newest")}</SelectItem>
              <SelectItem value="created_at">{t("ws.users.order.oldest")}</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline" onClick={() => refetch()}>{t("ws.users.btn.refresh")}</Button>
          <Dialog open={inviteOpen} onOpenChange={setInviteOpen}>
            <DialogTrigger asChild>
              <Button className="gap-2 bg-[color:var(--brand)] text-[color:var(--brand-foreground)] hover:opacity-90">
                <Plus className="h-4 w-4" />
                {t("ws.users.invite.open")}
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[380px]">
              <DialogHeader>
                <DialogTitle>{t("ws.users.invite.title")}</DialogTitle>
                <DialogDescription>{t("ws.users.invite.desc")}</DialogDescription>
              </DialogHeader>
              <div className="grid gap-4">
                <div className="grid gap-2">
                  <Label>{t("ws.users.invite.email")}</Label>
                  <Input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={t("ws.users.invite.email_placeholder")}
                    autoFocus
                  />
                </div>
                <div className="grid gap-2">
                  <Label>{t("ws.users.invite.role")}</Label>
                  <Select value={role} onValueChange={(v: WorkspaceRole) => setRole(v)}>
                    <SelectTrigger className="w-full justify-between">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent className="sm:max-w-[330px]" defaultValue={role}>
                      <SelectItem value="admin" className="py-3">
                        <div className="flex flex-col gap-0.5">
                          <span className="font-medium">{t("ws.users.role.admin")}</span>
                          <span className="text-xs text-muted-foreground">{t("ws.users.role.admin.desc")}</span>
                        </div>
                      </SelectItem>
                      <SelectItem value="developer" className="py-3">
                        <div className="flex flex-col gap-0.5">
                          <span className="font-medium">{t("ws.users.role.developer")}</span>
                          <span className="text-xs text-muted-foreground">{t("ws.users.role.developer.desc")}</span>
                        </div>
                      </SelectItem>
                      <SelectItem value="member" className="py-3">
                        <div className="flex flex-col gap-0.5">
                          <span className="font-medium">{t("ws.users.role.member")}</span>
                          <span className="text-xs text-muted-foreground">{t("ws.users.role.member.desc")}</span>
                        </div>
                      </SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <DialogFooter className="gap-2">
                <DialogClose asChild>
                  <Button variant="outline">{t("ws.users.invite.btn.cancel")}</Button>
                </DialogClose>
                <Button
                  disabled={!canSubmit || sendInvite.isPending}
                  onClick={() => {
                    if (!canSubmit) return toast.error(t("ws.users.toast.invalid"));
                    sendInvite.mutate({
                      workspace: activeWorkspace!.id ?? activeWorkspace!.slug,
                      email: email.trim(),
                      role,
                    });
                  }}
                  className="min-w-24 bg-[color:var(--brand)] text-[color:var(--brand-foreground)] hover:opacity-90"
                >
                  {sendInvite.isPending ? <Loader2 className="h-4 w-4 animate-spin" /> : t("ws.users.invite.btn.send")}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <Separator />

      <div className="rounded-xl border bg-card">
        <div className="grid grid-cols-12 gap-3 px-4 py-3 text-xs text-muted-foreground">
          <div className="col-span-6"><TransText k="ws.users.table.email" /></div>
          <div className="col-span-3"><TransText k="ws.users.table.role" /></div>
          <div className="col-span-3 text-right"><TransText k="ws.users.table.actions" /></div>
        </div>
        <Separator />
        {isLoading ? (
          <div className="p-6 text-muted-foreground"><TransText k="ws.users.loading" /></div>
        ) : members.length === 0 ? (
          <div className="p-6 text-muted-foreground"><TransText k="ws.users.empty" /></div>
        ) : (
          <ul className="divide-y">
            {members.map((m: any) => {
              const roleValue = (m.role ?? "member").toString().toLowerCase() as WorkspaceRole;
              return (
                <li key={m.id} className="grid grid-cols-12 items-center gap-3 px-4 py-3">
                  <div className="col-span-6 flex items-center gap-2">
                    <span className="truncate">{m.user?.email ?? m.email}</span>
                    {m.is_you && <Badge variant="secondary"><TransText k="ws.users.badge.you" /></Badge>}
                  </div>
                  <div className="col-span-3">
                    <div className="flex items-center gap-2">
                      <RoleBadge role={roleValue} />
                      <Select
                        value={roleValue}
                        onValueChange={(v: WorkspaceRole) =>
                          changeRole.mutate({
                            workspace: activeWorkspace!.id ?? activeWorkspace!.slug,
                            user_id: m.user?.id ?? m.user_id,
                            role: v,
                          })
                        }
                      >
                        <SelectTrigger className="h-8 w-36">
                          <SelectValue placeholder={t("ws.users.change_role")} />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="admin">{t("ws.users.role.admin")}</SelectItem>
                          <SelectItem value="developer">{t("ws.users.role.developer")}</SelectItem>
                          <SelectItem value="member">{t("ws.users.role.member")}</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div className="col-span-3 flex items-center justify-end gap-2">
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button size="icon" variant="outline" className="h-8 w-8">
                          <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuItem
                          className="text-red-600 dark:text-red-400"
                          onClick={() => removeMember.mutate(m.id)}
                        >
                          <Trash2 className="mr-2 h-4 w-4" />
                          {t("ws.users.action.remove")}
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </div>
                </li>
              );
            })}
          </ul>
        )}
        {isRefetching && <div className="px-4 py-2 text-right text-xs text-muted-foreground"><TransText k="ws.users.refreshing" /></div>}
      </div>
    </div>
  );
}
