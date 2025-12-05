"use client";

import { useMemo, useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PhoneNumberItem, Provider } from "./types";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import Image from "next/image";
import { TransText, useI18n } from "@/i18n";

const COUNTRIES = [
  { code: "US", label: "United States" },
  { code: "GB", label: "United Kingdom" },
  { code: "CA", label: "Canada" },
];

const flagSrc = (code: string) => `https://flagcdn.com/w20/${code.toLowerCase()}.png`;

export function BuyNumberModal({
  open,
  onOpenChange,
  onSave,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  onSave: (item: PhoneNumberItem) => void;
}) {
  const { t } = useI18n();
  const [provider, setProvider] = useState<Provider>("twilio");
  const [country, setCountry] = useState(COUNTRIES[0].code);
  const [search, setSearch] = useState("");
  const [type, setType] = useState<"standard" | "tollfree">("standard");

  const canSave = useMemo(() => provider !== "twilio", [provider]);
  const labelByCode = (code: string) => t(`numbers.country.${code}`);

  const handleSave = () => {
    if (!canSave) return;
    const num = search.trim() || (type === "tollfree" ? "800-555-0100" : "650-555-0100");
    onSave({
      id: crypto.randomUUID(),
      provider,
      number: num,
      country,
      type,
    });
    onOpenChange(false);
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl! rounded-xl">
        <DialogHeader>
          <DialogTitle>
            <TransText k="numbers.buy.title" />
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div className="flex gap-2">
            <button
              onClick={() => setProvider("twilio")}
              className={`flex-1 rounded-md border px-3 py-2 text-sm font-medium ${provider === "twilio" ? "bg-muted" : "bg-background"}`}
            >
              <TransText k="numbers.buy.provider.twilio" />
            </button>
            <button
              onClick={() => setProvider("telnyx")}
              className={`flex-1 rounded-md border px-3 py-2 text-sm font-medium ${provider === "telnyx" ? "bg-muted" : "bg-background"}`}
            >
              <TransText k="numbers.buy.provider.telnyx" />
            </button>
          </div>

          {provider === "twilio" ? (
            <>
              <div className="flex gap-2">
                <Select value={country} onValueChange={setCountry}>
                  <SelectTrigger className="h-9 flex-1">
                    <div className="flex items-center gap-2">
                      <Image src={flagSrc(country)} alt={country} width={20} height={20} />
                      <SelectValue placeholder={t("numbers.buy.country_label")}>
                        {labelByCode(country)}
                      </SelectValue>
                    </div>
                  </SelectTrigger>
                  <SelectContent>
                    {COUNTRIES.map((c) => (
                      <SelectItem key={c.code} value={c.code}>
                        <div className="flex items-center gap-2">
                          <Image src={flagSrc(c.code)} alt={c.code} width={20} height={24} />
                          {labelByCode(c.code)}
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder={t("numbers.buy.search_placeholder")}
                  className="flex-1"
                />
              </div>

              <div className="flex items-center gap-6 text-sm">
                <label className="inline-flex items-center gap-2">
                  <input
                    type="radio"
                    className="accent-foreground"
                    checked={type === "standard"}
                    onChange={() => setType("standard")}
                  />
                  <TransText k="numbers.buy.standard_with_price" />
                </label>
                <label className="inline-flex items-center gap-2">
                  <input
                    type="radio"
                    className="accent-foreground"
                    checked={type === "tollfree"}
                    onChange={() => setType("tollfree")}
                  />
                  <TransText k="numbers.buy.tollfree_with_price" />
                </label>
              </div>

              <div className="border rounded-md h-72 grid place-items-center text-sm text-muted-foreground">
                <TransText k="numbers.buy.payment_required" />
              </div>
            </>
          ) : (
            <>
              <Input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder={t("numbers.buy.search_placeholder")}
              />
              <div className="rounded-md border bg-muted/30 px-3 py-2 text-xs text-muted-foreground">
                <TransText k="numbers.buy.all_standard_priced" />
              </div>
              <div className="border rounded-md h-72 grid place-items-center">
                <div className="h-6 w-6 animate-spin rounded-full border-2 border-border border-t-foreground" />
              </div>
            </>
          )}

          <div className="flex justify-end gap-3 pt-2">
            <Button variant="outline" onClick={() => onOpenChange(false)}>
              <TransText k="numbers.actions.cancel" />
            </Button>
            <Button onClick={handleSave} disabled={!canSave}>
              <TransText k="numbers.actions.save" />
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
