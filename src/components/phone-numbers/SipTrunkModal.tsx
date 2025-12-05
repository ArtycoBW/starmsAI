"use client";

import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PhoneNumberItem } from "./types";
import { TransText, useI18n } from "@/i18n";

export function SipTrunkModal({
  open,
  onOpenChange,
  onSave,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  onSave: (item: PhoneNumberItem) => void;
}) {
  const { t } = useI18n();
  const [number, setNumber] = useState("");
  const [uri, setUri] = useState("");
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [nick, setNick] = useState("");

  const canSave = number.trim() && uri.trim();

  const handle = () => {
    onSave({
      id: crypto.randomUUID(),
      provider: "sip",
      number: number.trim(),
      nickname: nick.trim() || undefined,
      sip: { terminationUri: uri.trim(), username: user || undefined, password: pass || undefined },
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md! rounded-xl">
        <DialogHeader>
          <DialogTitle>
            <TransText k="numbers.sip.title" />
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6 mt-3">
          <div>
            <p className="text-sm mb-1"><TransText k="numbers.sip.phone_number" /></p>
            <Input
              placeholder={t("numbers.input.enter_phone")}
              value={number}
              onChange={(e) => setNumber(e.target.value)}
            />
          </div>
          <div>
            <p className="text-sm mb-1"><TransText k="numbers.sip.termination_uri" /></p>
            <Input
              placeholder={t("numbers.input.enter_uri")}
              value={uri}
              onChange={(e) => setUri(e.target.value)}
            />
          </div>
          <div>
            <p className="text-sm mb-1"><TransText k="numbers.sip.username_optional" /></p>
            <Input
              placeholder={t("numbers.input.enter_username")}
              value={user}
              onChange={(e) => setUser(e.target.value)}
            />
          </div>
          <div>
            <p className="text-sm mb-1"><TransText k="numbers.sip.password_optional" /></p>
            <Input
              placeholder={t("numbers.input.enter_password")}
              value={pass}
              onChange={(e) => setPass(e.target.value)}
            />
          </div>
          <div>
            <p className="text-sm mb-1">
              <TransText k="numbers.sip.nickname" />{" "}
              <span className="text-muted-foreground">
                <TransText k="numbers.label.optional" />
              </span>
            </p>
            <Input
              placeholder={t("numbers.input.enter_nickname")}
              value={nick}
              onChange={(e) => setNick(e.target.value)}
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              <TransText k="numbers.actions.cancel" />
            </Button>
            <Button disabled={!canSave} onClick={handle}>
              <TransText k="numbers.actions.save" />
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
