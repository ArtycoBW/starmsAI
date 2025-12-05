"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mic, Settings2 } from "lucide-react";

export default function TestAudioPanel() {
  return (
    <Card className="min-h-0 overflow-hidden">
      <div className="flex items-center justify-between border-b border-border px-3 py-2">
        <div className="flex items-center gap-2">
          <Button size="sm" variant="outline" className="gap-2">
            <Mic className="h-4 w-4" /> Test Audio
          </Button>
          <Button size="sm" variant="ghost" className="text-muted-foreground">Test Chat</Button>
        </div>
        <Button variant="ghost" size="icon" className="h-8 w-8">
          <Settings2 className="h-4 w-4" />
        </Button>
      </div>

      <div className="flex h-full flex-col items-center justify-center p-6 text-center text-muted-foreground">
        <div className="rounded-full border p-6 mb-4">
          <Mic className="h-8 w-8" />
        </div>
        <div className="text-sm mb-3">Test your agent</div>
        <Button size="sm">Test</Button>
      </div>
    </Card>
  );
}
