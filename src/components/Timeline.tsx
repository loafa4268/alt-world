import { motion } from "framer-motion"
import type { Faction, WorldEvent } from "@/types"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { ScrollText } from "lucide-react"

interface TimelineProps {
    events: WorldEvent[]
    summary: string
    factionsById: Map<string, Faction>
    onSelectFaction: (id: string) => void
}

export function Timeline({
    events,
    summary,
    factionsById,
    onSelectFaction,
}: TimelineProps) {
    const hasEvents = events.length > 0

    return (
        <Card className="rounded-2xl shadow-lg border-border/50 bg-card/80 backdrop-blur-sm">
            <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-base font-semibold">
                    <ScrollText className="h-4 w-4 text-primary" />
                    World Events
                </CardTitle>
            </CardHeader>
            <CardContent>
                {!hasEvents ? (
                    <div className="flex h-[320px] items-center justify-center">
                        <p className="text-sm text-muted-foreground text-center">
                            Events will appear here after generation.
                        </p>
                    </div>
                ) : (
                    <div className="space-y-3">
                        {/* Summary */}
                        <div className="rounded-xl bg-gradient-to-r from-primary/5 to-primary/10 p-4 border border-primary/10">
                            <div className="font-medium text-sm text-primary">Summary</div>
                            <div className="mt-1 text-sm text-muted-foreground leading-relaxed">
                                {summary}
                            </div>
                        </div>

                        <Separator className="bg-border/50" />

                        {/* Timeline */}
                        <ScrollArea className="h-[260px] pr-3">
                            <div className="relative space-y-3 pl-4">
                                {/* Timeline line */}
                                <div className="absolute left-[7px] top-2 bottom-2 w-0.5 bg-gradient-to-b from-primary/50 via-primary/30 to-primary/10" />

                                {events.map((event, idx) => (
                                    <motion.div
                                        key={`${event.year}-${idx}`}
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ duration: 0.3, delay: idx * 0.05 }}
                                        className="relative"
                                    >
                                        {/* Timeline dot */}
                                        <div className="absolute -left-4 top-3 h-2.5 w-2.5 rounded-full bg-primary ring-2 ring-background" />

                                        <div className="rounded-2xl border border-border/50 bg-background/50 p-3 hover:bg-muted/30 transition-colors">
                                            <div className="flex items-center justify-between gap-3">
                                                <Badge variant="outline" className="font-mono text-xs shrink-0">
                                                    {event.year}
                                                </Badge>
                                                <div className="min-w-0 flex-1 truncate text-sm font-medium">
                                                    {event.title}
                                                </div>
                                            </div>
                                            <div className="mt-2 text-xs text-muted-foreground leading-relaxed">
                                                {event.details}
                                            </div>
                                            {event.involvedFactionIds?.length > 0 && (
                                                <div className="mt-2 flex flex-wrap gap-1.5">
                                                    {event.involvedFactionIds.map((fid) => {
                                                        const faction = factionsById.get(fid)
                                                        if (!faction) return null
                                                        return (
                                                            <Badge
                                                                key={fid}
                                                                variant="secondary"
                                                                className="gap-1.5 cursor-pointer hover:bg-secondary/80 text-[10px]"
                                                                onClick={() => onSelectFaction(fid)}
                                                            >
                                                                <span
                                                                    className="inline-block h-2 w-2 rounded-full"
                                                                    style={{ background: faction.color }}
                                                                />
                                                                {faction.name.split(" ")[0]}
                                                            </Badge>
                                                        )
                                                    })}
                                                </div>
                                            )}
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </ScrollArea>
                    </div>
                )}
            </CardContent>
        </Card>
    )
}
