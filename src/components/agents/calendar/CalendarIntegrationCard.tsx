"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, RefreshCw, Trash2 } from "lucide-react"
import { CalendarIntegration, useValidateCalendarIntegration, useDeleteCalendarIntegration } from "@/hooks/useCalendarIntegrations"

export default function CalendarIntegrationCard({ data, workspaceSlug }: { data: CalendarIntegration; workspaceSlug?: string | null }) {
  const validate = useValidateCalendarIntegration(workspaceSlug)
  const remove = useDeleteCalendarIntegration(workspaceSlug)
  const tone = data.is_valid ? "bg-emerald-500/15 text-emerald-400" : "bg-amber-500/15 text-amber-400"
  const label = data.is_valid ? "Verified" : "Needs validation"

  return (
    <Card className="overflow-hidden">
      <CardHeader className="flex-row items-center justify-between space-y-0">
        <div className="flex items-center gap-2">
          <Calendar className="h-4 w-4 text-muted-foreground" />
          <CardTitle className="text-base">Google Calendar</CardTitle>
        </div>
        <Badge className={`${tone} border-0`}>{label}</Badge>
      </CardHeader>
      <CardContent className="flex items-center justify-between gap-4">
        <div className="text-sm">
          <div className="font-medium">{data.email ?? "Unknown account"}</div>
          <div className="text-muted-foreground">ID: {data.id}</div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" disabled={validate.isPending} onClick={() => validate.mutate(data.id)}>
            <RefreshCw className={`mr-2 h-4 w-4 ${validate.isPending ? "animate-spin" : ""}`} />
            Validate
          </Button>
          <Button variant="destructive" disabled={remove.isPending} onClick={() => remove.mutate(data.id)}>
            <Trash2 className="mr-2 h-4 w-4" />
            Remove
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
