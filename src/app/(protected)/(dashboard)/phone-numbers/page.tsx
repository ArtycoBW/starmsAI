"use client";

import { useMemo, useState } from "react";
import { Sidebar } from "@/components/sidebar/Sidebar";
import { PhoneNumbersLeft } from "@/components/phone-numbers/PhoneNumbersLeft";
import { BuyNumberModal } from "@/components/phone-numbers/BuyNumberModal";
import { SipTrunkModal } from "@/components/phone-numbers/SipTrunkModal";
import { PhoneNumberItem } from "@/components/phone-numbers/types";
import { Phone } from "lucide-react";
import { TransText } from "@/i18n";

export default function PhoneNumbersPage() {
  const [items, setItems] = useState<PhoneNumberItem[]>([]);
  const [buyOpen, setBuyOpen] = useState(false);
  const [sipOpen, setSipOpen] = useState(false);

  const hasItems = useMemo(() => items.length > 0, [items]);

  return (
    <div className="flex">
      <Sidebar />
      <div className="flex h-screen w-full bg-background">
        <PhoneNumbersLeft onBuy={() => setBuyOpen(true)} onSip={() => setSipOpen(true)} />

        <main className="flex-1 overflow-hidden">
          {!hasItems ? (
            <div className="grid h-full place-items-center">
              <div className="text-center">
                <div className="mx-auto mb-3 grid h-8 w-8 place-items-center rounded-md border text-muted-foreground">
                  <Phone className="h-4 w-4" />
                </div>
                <p className="text-sm text-muted-foreground">
                  <TransText k="numbers.empty" />
                </p>
              </div>
            </div>
          ) : (
            <div className="p-6">
              <div className="rounded-lg border">
                <table className="w-full text-sm">
                  <thead className="bg-muted/40">
                    <tr>
                      <th className="px-4 py-2 text-left font-medium"><TransText k="numbers.table.number" /></th>
                      <th className="px-4 py-2 text-left font-medium"><TransText k="numbers.table.provider" /></th>
                      <th className="px-4 py-2 text-left font-medium"><TransText k="numbers.table.type" /></th>
                      <th className="px-4 py-2 text-left font-medium"><TransText k="numbers.table.nickname" /></th>
                    </tr>
                  </thead>
                  <tbody>
                    {items.map((n) => (
                      <tr key={n.id} className="border-t">
                        <td className="px-4 py-2">{n.number}</td>
                        <td className="px-4 py-2">
                          <TransText k={`numbers.provider.${n.provider}`} />
                        </td>
                        <td className="px-4 py-2">
                          {n.type ? <TransText k={`numbers.type.${n.type}`} /> : "-"}
                        </td>
                        <td className="px-4 py-2">{n.nickname || "-"}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </main>
      </div>

      <BuyNumberModal
        open={buyOpen}
        onOpenChange={setBuyOpen}
        onSave={(item) => {
          setItems((prev) => [item, ...prev]);
        }}
      />

      <SipTrunkModal
        open={sipOpen}
        onOpenChange={setSipOpen}
        onSave={(item) => {
          setItems((prev) => [item, ...prev]);
        }}
      />
    </div>
  );
}
