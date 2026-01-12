import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Slider } from "@/components/ui/slider"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Sparkles, Dice5 } from "lucide-react"

interface StartingPointCardProps {
    startingYear: number
    scenario: string
    prompt: string
    intensity: number
    seed: string
    isGenerating: boolean
    canGenerate: boolean
    onYearChange: (year: number) => void
    onScenarioChange: (scenario: string) => void
    onPromptChange: (prompt: string) => void
    onIntensityChange: (intensity: number) => void
    onSeedChange: (seed: string) => void
    onRandomizeSeed: () => void
    onGenerate: () => void
}

export function StartingPointCard({
    startingYear,
    scenario,
    prompt,
    intensity,
    seed,
    isGenerating,
    canGenerate,
    onYearChange,
    onScenarioChange,
    onPromptChange,
    onIntensityChange,
    onSeedChange,
    onRandomizeSeed,
    onGenerate,
}: StartingPointCardProps) {
    return (
        <Card className="rounded-2xl shadow-lg border-border/50 bg-card/80 backdrop-blur-sm">
            <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-base font-semibold">
                    <Sparkles className="h-4 w-4 text-primary" />
                    Starting Point
                </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                        <Label className="text-xs font-medium">Year</Label>
                        <Input
                            type="number"
                            value={startingYear}
                            onChange={(e) => onYearChange(parseInt(e.target.value || "0", 10))}
                            className="rounded-xl bg-background/50"
                        />
                    </div>
                    <div className="space-y-1.5">
                        <Label className="text-xs font-medium">Scenario Type</Label>
                        <Select value={scenario} onValueChange={onScenarioChange}>
                            <SelectTrigger className="rounded-xl bg-background/50">
                                <SelectValue placeholder="Pick" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="Historical Divergence">Historical Divergence</SelectItem>
                                <SelectItem value="Blank Slate">Blank Slate</SelectItem>
                                <SelectItem value="Sci-Fantasy Tech Leap">Sci-Fantasy Tech Leap</SelectItem>
                                <SelectItem value="Post-Imperial Fragmentation">Post-Imperial Fragmentation</SelectItem>
                                <SelectItem value="Alt Geography">Alt Geography</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>

                <div className="space-y-1.5">
                    <Label className="text-xs font-medium">Prompt & Conditions</Label>
                    <Textarea
                        value={prompt}
                        onChange={(e) => onPromptChange(e.target.value)}
                        rows={5}
                        placeholder="Describe the divergence + any constraints…"
                        className="rounded-xl bg-background/50 resize-none"
                    />
                    <p className="text-[10px] text-muted-foreground leading-relaxed">
                        💡 Tip: include constraints like "no nukes", "keep borders similar", "max 8 factions", "focus on naval empires".
                    </p>
                </div>

                <div className="space-y-2">
                    <div className="flex items-center justify-between">
                        <Label className="text-xs font-medium">Chaos / Drama</Label>
                        <Badge variant="secondary" className="text-[10px] font-mono">
                            {intensity}/100
                        </Badge>
                    </div>
                    <Slider
                        value={[intensity]}
                        min={0}
                        max={100}
                        step={1}
                        onValueChange={(v) => onIntensityChange(v[0] ?? 50)}
                        className="py-2"
                    />
                    <div className="flex justify-between text-[10px] text-muted-foreground">
                        <span>Grounded</span>
                        <span>Dramatic</span>
                        <span>Wild</span>
                    </div>
                </div>

                <div className="grid grid-cols-3 gap-2">
                    <div className="col-span-2 space-y-1.5">
                        <Label className="text-xs font-medium">Seed</Label>
                        <Input
                            value={seed}
                            onChange={(e) => onSeedChange(e.target.value)}
                            placeholder="any string"
                            className="rounded-xl bg-background/50 font-mono text-sm"
                        />
                    </div>
                    <div className="flex items-end">
                        <Button
                            variant="secondary"
                            className="w-full rounded-xl"
                            onClick={onRandomizeSeed}
                        >
                            <Dice5 className="mr-2 h-4 w-4" />
                            Roll
                        </Button>
                    </div>
                </div>

                <Button
                    className="w-full rounded-xl bg-gradient-to-r from-primary to-primary/80 hover:from-primary/90 hover:to-primary/70 shadow-md transition-all duration-300"
                    onClick={onGenerate}
                    disabled={!canGenerate || isGenerating}
                >
                    {isGenerating ? (
                        <>
                            <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-background border-t-transparent" />
                            Generating...
                        </>
                    ) : (
                        <>
                            <Sparkles className="mr-2 h-4 w-4" />
                            Generate World
                        </>
                    )}
                </Button>
            </CardContent>
        </Card>
    )
}
