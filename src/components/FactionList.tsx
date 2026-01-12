import type { Faction } from "@/types"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Flag } from "lucide-react"

interface FactionListProps {
    factions: Faction[]
    selectedFactionId: string | null
    onSelectFaction: (id: string | null) => void
}

export function FactionList({
    factions,
    selectedFactionId,
    onSelectFaction,
}: FactionListProps) {
    return (
        <Card className="rounded-2xl shadow-lg border-border/50 bg-card/80 backdrop-blur-sm">
            <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-base font-semibold">
                    <Flag className="h-4 w-4 text-primary" />
                    Kingdoms & Flags
                </CardTitle>
            </CardHeader>
            <CardContent>
                {factions.length === 0 ? (
                    <div className="flex h-[280px] items-center justify-center">
                        <p className="text-sm text-muted-foreground text-center">
                            Generate a world to see factions.
                        </p>
                    </div>
                ) : (
                    <ScrollArea className="h-[280px] pr-3">
                        <div className="space-y-2">
                            {factions.map((faction) => {
                                const isSelected = faction.id === selectedFactionId
                                return (
                                    <button
                                        key={faction.id}
                                        onClick={() => onSelectFaction(isSelected ? null : faction.id)}
                                        className={`w-full rounded-2xl border p-3 text-left transition-all duration-200 hover:bg-muted/40 hover:shadow-md ${isSelected
                                                ? "border-primary/40 bg-primary/5 shadow-sm ring-1 ring-primary/20"
                                                : "border-border/50 hover:border-border"
                                            }`}
                                    >
                                        <div className="flex items-start gap-3">
                                            <div className="relative">
                                                <img
                                                    alt={`${faction.name} flag`}
                                                    src={faction.flagSvg}
                                                    className="h-12 w-12 rounded-lg border border-border/50 shadow-sm object-cover"
                                                />
                                                <div
                                                    className="absolute -bottom-1 -right-1 h-4 w-4 rounded-full border-2 border-background shadow-sm"
                                                    style={{ backgroundColor: faction.color }}
                                                />
                                            </div>
                                            <div className="min-w-0 flex-1">
                                                <div className="flex items-center gap-2">
                                                    <div className="truncate font-medium text-sm">
                                                        {faction.name}
                                                    </div>
                                                </div>
                                                <div className="mt-1 truncate text-xs text-muted-foreground italic">
                                                    "{faction.motto}"
                                                </div>
                                            </div>
                                            <Badge
                                                variant={isSelected ? "default" : "secondary"}
                                                className="shrink-0 text-[10px]"
                                            >
                                                {isSelected ? "Selected" : "Filter"}
                                            </Badge>
                                        </div>
                                    </button>
                                )
                            })}
                        </div>
                    </ScrollArea>
                )}
            </CardContent>
        </Card>
    )
}
