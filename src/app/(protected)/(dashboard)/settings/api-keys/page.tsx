"use client";

import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogClose,
} from "@/components/ui/dialog";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { toast } from "sonner";
import { Plus, MoreVertical, RotateCw, Trash2, Copy, Eye, EyeOff, KeyRound, Globe } from "lucide-react";
import { useWorkspace } from "@/providers/WorkspaceProvider";
import {
  useWorkspaceApiKeys,
  useCreateApiKey,
  useDeleteApiKey,
  useRotateApiKey,
  type WorkspaceApiKey,
} from "@/hooks/useWorkspaceApiKeys";
import { useI18n } from "@/i18n";

const mask = (s?: string) => (s ? "•".repeat(Math.max(12, Math.min(40, s.length))) : "•".repeat(24));

export default function ApiKeysPage() {
  const { t } = useI18n();
  const { activeWorkspace } = useWorkspace();
  const slug = activeWorkspace?.slug ?? null;

  const { data: keys = [], isLoading, isRefetching, refetch } = useWorkspaceApiKeys(slug || undefined);
  const createKey = useCreateApiKey(slug || "");
  const delKey = useDeleteApiKey(slug || "");
  const rotateKey = useRotateApiKey(slug || "");

  const [tab, setTab] = useState<"api" | "public">("api");

  const [openCreateApi, setOpenCreateApi] = useState(false);
  const [newApiName, setNewApiName] = useState("");

  const [openCreatePublic, setOpenCreatePublic] = useState(false);
  const [publicName, setPublicName] = useState("");
  const [domains, setDomains] = useState<string[]>([""]);
  const [showCaptcha, setShowCaptcha] = useState(false);

  const [revealed, setRevealed] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!slug) return;
    refetch();
  }, [slug, refetch]);

  const canCreateApi = useMemo(() => newApiName.trim().length > 1, [newApiName]);

  const handleCreateApi = () => {
    if (!slug) return;
    if (!canCreateApi) return toast.error(t("api_keys.toast.enter_name"));
    createKey.mutate(
      { name: newApiName.trim(), workspace: activeWorkspace?.id as string },
      {
        onSuccess: () => {
          setOpenCreateApi(false);
          setNewApiName("");
        },
      }
    );
  };

  const handleRotate = (k: WorkspaceApiKey) => {
    rotateKey.mutate({
      id: k.id,
      payload: { workspace: activeWorkspace?.id as string, name: k.name, revoked_at: null },
    });
  };

  const handleDelete = (k: WorkspaceApiKey) => {
    delKey.mutate(k.id);
  };

  const copyToClipboard = async (text?: string) => {
    if (!text) return toast.error(t("api_keys.toast.no_key_to_copy"));
    await navigator.clipboard.writeText(text);
    toast.success(t("api_keys.toast.copied"));
  };

  const addDomain = () => setDomains((d) => [...d, ""]);
  const setDomain = (idx: number, v: string) => setDomains((d) => d.map((x, i) => (i === idx ? v : x)));
  const removeDomain = (idx: number) => setDomains((d) => d.filter((_, i) => i !== idx));

  const savePublicKey = () => {
    setOpenCreatePublic(false);
    setPublicName("");
    setDomains(["", ""]);
    setShowCaptcha(false);
    toast.info(t("api_keys.public.not_implemented"));
  };

  if (!slug) {
    return <div className="panel m-6 p-6 text-muted-foreground">{t("api_keys.no_workspace")}</div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-semibold">{t("api_keys.title")}</h1>

        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button className="gap-2 bg-[color:var(--brand)] text-[color:var(--brand-foreground)] hover:opacity-90">
              <Plus className="h-4 w-4" />
              {t("api_keys.add_key")}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-40">
            <DropdownMenuItem onClick={() => setOpenCreateApi(true)}>
              <KeyRound className="mr-2 h-4 w-4" />
              {t("api_keys.item.api_key")}
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => setOpenCreatePublic(true)}>
              <Globe className="mr-2 h-4 w-4" />
              {t("api_keys.item.public_key")}
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>

      <Tabs value={tab} onValueChange={(v) => setTab(v as typeof tab)}>
        <TabsList>
          <TabsTrigger value="api">{t("api_keys.title")}</TabsTrigger>
          <TabsTrigger value="public">{t("api_keys.item.public_key")}</TabsTrigger>
        </TabsList>

        <TabsContent value="api" className="mt-4">
          <div className="rounded-xl border bg-card">
            <div className="grid grid-cols-12 gap-3 px-4 py-3 text-xs text-muted-foreground">
              <div className="col-span-4">{t("api_keys.columns.name")}</div>
              <div className="col-span-5">{t("api_keys.columns.value")}</div>
              <div className="col-span-2">{t("api_keys.columns.created")}</div>
              <div className="col-span-1 text-right"></div>
            </div>
            <Separator />
            {isLoading ? (
              <div className="p-6 text-muted-foreground">{t("api_keys.loading")}</div>
            ) : keys.length === 0 ? (
              <div className="p-6 text-muted-foreground">{t("api_keys.empty")}</div>
            ) : (
              <ul className="divide-y">
                {keys.map((k) => {
                  const isRevoked = !!k.revoked_at;
                  const show = revealed[k.id];
                  return (
                    <li key={k.id} className="grid grid-cols-12 items-center gap-3 px-4 py-3">
                      <div className="col-span-4 flex items-center gap-2">
                        <span className="font-medium">{k.name || t("api_keys.secret_fallback")}</span>
                        {isRevoked ? (
                          <Badge variant="secondary" className="border-0 bg-rose-500/15 text-rose-400">
                            {t("api_keys.badge.revoked")}
                          </Badge>
                        ) : (
                          <Badge variant="secondary" className="border-0 bg-emerald-500/15 text-emerald-400">
                            {t("api_keys.badge.active")}
                          </Badge>
                        )}
                      </div>

                      <div className="col-span-5 flex items-center gap-2">
                        <code className="select-none rounded-md bg-muted px-2 py-1 text-sm w-3/5">
                          {show ? k.secret || "" : mask(k.secret)}
                        </code>
                        <Button
                          size="icon"
                          variant="ghost"
                          className="h-8 w-8"
                          onClick={() => setRevealed((r) => ({ ...r, [k.id]: !r[k.id] }))}
                        >
                          {show ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                        </Button>
                        <Button size="icon" variant="ghost" className="h-8 w-8" onClick={() => copyToClipboard(k.secret)}>
                          <Copy className="h-4 w-4" />
                        </Button>
                      </div>

                      <div className="col-span-2 text-sm text-muted-foreground">
                        {k.created_at ? new Date(k.created_at).toLocaleDateString() : "—"}
                      </div>

                      <div className="col-span-1 flex justify-end">
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              <MoreVertical className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="w-36">
                            <DropdownMenuItem onClick={() => handleRotate(k)}>
                              <RotateCw className="mr-2 h-4 w-4" />
                              {t("api_keys.action.rotate")}
                            </DropdownMenuItem>
                            <DropdownMenuItem className="text-rose-500" onClick={() => handleDelete(k)}>
                              <Trash2 className="mr-2 h-4 w-4" />
                              {t("api_keys.action.delete")}
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </li>
                  );
                })}
                {isRefetching && <li className="px-4 py-3 text-right text-xs text-muted-foreground">{t("api_keys.refreshing")}</li>}
              </ul>
            )}
          </div>
        </TabsContent>

        <TabsContent value="public" className="mt-4">
          <div className="rounded-xl border bg-card">
            <div className="p-6 text-muted-foreground">{t("api_keys.public.not_implemented")}</div>
          </div>
        </TabsContent>
      </Tabs>

      <Dialog open={openCreateApi} onOpenChange={setOpenCreateApi}>
        <DialogContent className="sm:max-w-[420px]">
          <DialogHeader>
            <DialogTitle>{t("api_keys.dialog.add_api.title")}</DialogTitle>
            <DialogDescription>{t("api_keys.dialog.add_api.desc")}</DialogDescription>
          </DialogHeader>
          <div className="grid gap-3">
            <Label>{t("api_keys.form.name")}</Label>
            <Input placeholder={t("api_keys.form.name.placeholder")} value={newApiName} onChange={(e) => setNewApiName(e.target.value)} />
          </div>
          <DialogFooter className="gap-2">
            <DialogClose asChild>
              <Button variant="outline">{t("api_keys.btn.cancel")}</Button>
            </DialogClose>
            <Button
              disabled={!canCreateApi || createKey.isPending}
              onClick={handleCreateApi}
              className="min-w-24 bg-[color:var(--brand)] text-[color:var(--brand-foreground)] hover:opacity-90"
            >
              {createKey.isPending ? t("api_keys.btn.creating") : t("api_keys.btn.create")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <Dialog open={openCreatePublic} onOpenChange={setOpenCreatePublic}>
        <DialogContent className="sm:max-w-[540px]">
          <DialogHeader>
            <DialogTitle>{t("api_keys.dialog.add_public.title")}</DialogTitle>
          </DialogHeader>

          <div className="space-y-4">
            <div className="grid gap-2">
              <Label>{t("api_keys.form.pub.name")}</Label>
              <Input
                placeholder={t("api_keys.form.pub.name.placeholder")}
                value={publicName}
                onChange={(e) => setPublicName(e.target.value)}
              />
            </div>

            <div className="space-y-2">
              <Label>{t("api_keys.form.domains")}</Label>
              <div className="space-y-2">
                {domains.map((d, i) => (
                  <div key={i} className="flex items-center gap-2">
                    <Input placeholder={t("api_keys.form.domain.placeholder")} value={d} onChange={(e) => setDomain(i, e.target.value)} />
                    <Button variant="outline" size="icon" onClick={() => removeDomain(i)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                ))}
              </div>
              <Button variant="outline" onClick={addDomain} className="mt-1">
                <Plus className="mr-2 h-4 w-4" />
                {t("api_keys.btn.add")}
              </Button>
            </div>

            <div className="space-y-2">
              <Label>{t("api_keys.form.captcha")}</Label>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setShowCaptcha((v) => !v)}
                  className="inline-flex h-6 w-11 items-center rounded-full border border-border bg-muted p-0.5"
                >
                  <span
                    className="h-5 w-5 rounded-full transition-transform"
                    style={{ background: "var(--brand)", transform: `translateX(${showCaptcha ? "20px" : "0px"})` }}
                  />
                </button>
                <span className="text-sm text-muted-foreground">{t("api_keys.form.captcha.note")}</span>
              </div>
            </div>
          </div>

          <DialogFooter className="gap-2">
            <DialogClose asChild>
              <Button variant="outline">{t("api_keys.btn.cancel")}</Button>
            </DialogClose>
            <Button
              onClick={savePublicKey}
              className="min-w-24 bg-[color:var(--brand)] text-[color:var(--brand-foreground)] hover:opacity-90"
            >
              {t("api_keys.btn.save")}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
