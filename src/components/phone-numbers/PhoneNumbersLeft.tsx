"use client";

import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { ArrowRightLeft, Plus } from "lucide-react";
import { Separator } from "../ui/separator";
import { TransText } from "@/i18n";

export function PhoneNumbersLeft({
  onBuy,
  onSip,
}: {
  onBuy: () => void;
  onSip: () => void;
}) {
  return (
    <aside className="w-72 shrink-0 border-r border-border bg-card/50 p-4">
      <div className="flex items-center justify-between">
        <p className="text-sm font-semibold text-muted-foreground">
          <TransText k="numbers.title" />
        </p>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button size="icon" variant="outline" className="h-7 w-7">
              <Plus className="h-4 w-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-80">
            <DropdownMenuItem onClick={onBuy}>
              <Plus className="h-4 w-4" />
              <span className="ml-2"><TransText k="numbers.menu.buy_new" /></span>
            </DropdownMenuItem>
            <DropdownMenuItem onClick={onSip}>
              <ArrowRightLeft className="h-4 w-4" />
              <span className="ml-2"><TransText k="numbers.menu.connect_sip" /></span>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
      <Separator orientation="horizontal" className="h-4 w-[1px] bg-border my-3" />
    </aside>
  );
}
