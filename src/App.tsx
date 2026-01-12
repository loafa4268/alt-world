import { useEffect, useMemo, useState, useCallback } from "react"
import { feature } from "topojson-client"
import type { Topology, GeometryCollection } from "topojson-specification"
import type { GeneratedWorld, Faction } from "@/types"
import { mockGenerate } from "@/lib/worldGenerator"
import { WorldMap } from "@/components/WorldMap"
import { StartingPointCard } from "@/components/StartingPointCard"
import { FactionList } from "@/components/FactionList"
import { Timeline } from "@/components/Timeline"
import { ThemeToggle } from "@/components/ThemeToggle"
import { Badge } from "@/components/ui/badge"
import { Map as MapIcon, Github, Sparkles } from "lucide-react"

const WORLD_TOPOJSON = "https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json"

export default function App() {
  // Map data
  const [geos, setGeos] = useState<GeoJSON.Feature[] | null>(null)
  const [isLoadingMap, setIsLoadingMap] = useState(true)

  // Starting point inputs
  const [startingYear, setStartingYear] = useState(1914)
  const [scenario, setScenario] = useState("Historical Divergence")
  const [prompt, setPrompt] = useState(
    "A different outcome at Sarajevo leads to a cautious détente instead of total war. Colonial empires strain but do not collapse; revolutionary movements reorganize into a pan-continental league."
  )
  const [intensity, setIntensity] = useState(55)
  const [seed, setSeed] = useState("copenhagen")

  // Generated world
  const [world, setWorld] = useState<GeneratedWorld | null>(null)
  const [selectedFactionId, setSelectedFactionId] = useState<string | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)

  // Derived data
  const countryIds = useMemo(() => {
    if (!geos) return []
    return geos.map((g) => String((g as unknown as { id: string }).id))
  }, [geos])

  const factionsById = useMemo(() => {
    const m = new Map<string, Faction>()
    for (const f of world?.factions || []) m.set(f.id, f)
    return m
  }, [world])

  // Load map data
  useEffect(() => {
    let alive = true
      ; (async () => {
        try {
          setIsLoadingMap(true)
          const res = await fetch(WORLD_TOPOJSON)
          const topo = (await res.json()) as Topology<{ countries: GeometryCollection }>
          const fc = feature(topo, topo.objects.countries)
          if (!alive) return
          if (fc.type === "FeatureCollection") {
            setGeos(fc.features)
          }
        } catch (error) {
          console.error("Failed to load map:", error)
        } finally {
          if (alive) setIsLoadingMap(false)
        }
      })()
    return () => {
      alive = false
    }
  }, [])

  // Generate world
  const handleGenerate = useCallback(() => {
    if (!countryIds.length) return

    setIsGenerating(true)

    // Simulate async generation (could be replaced with LLM call)
    setTimeout(() => {
      const generated = mockGenerate({
        prompt,
        startingYear,
        scenario,
        intensity,
        seed,
        countryIds,
      })
      setWorld(generated)
      setSelectedFactionId(generated.factions?.[0]?.id ?? null)
      setIsGenerating(false)
    }, 800)
  }, [countryIds, prompt, startingYear, scenario, intensity, seed])

  const handleRandomizeSeed = useCallback(() => {
    const s = Math.floor(Math.random() * 1e9).toString(16)
    setSeed(s)
  }, [])

  const handleSelectFaction = useCallback((id: string | null) => {
    setSelectedFactionId(id)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/30">
      {/* Decorative background elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-1/2 -right-1/2 w-full h-full bg-gradient-to-br from-primary/5 via-transparent to-transparent rounded-full blur-3xl" />
        <div className="absolute -bottom-1/2 -left-1/2 w-full h-full bg-gradient-to-tr from-primary/5 via-transparent to-transparent rounded-full blur-3xl" />
      </div>

      <div className="relative mx-auto max-w-7xl p-4 md:p-6">
        {/* Header */}
        <header className="mb-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary to-primary/80 shadow-lg">
              <MapIcon className="h-5 w-5 text-primary-foreground" />
            </div>
            <div>
              <h1 className="flex items-center gap-2 text-xl font-bold tracking-tight">
                Alt History World
                <Sparkles className="h-4 w-4 text-primary" />
              </h1>
              <p className="text-xs text-muted-foreground">
                Generate alternate timelines with procedural factions and events
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Badge variant="outline" className="hidden sm:flex">
              v0.1 Prototype
            </Badge>
            <ThemeToggle />
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-9 w-9 items-center justify-center rounded-xl text-muted-foreground hover:bg-muted hover:text-foreground transition-colors"
            >
              <Github className="h-4 w-4" />
            </a>
          </div>
        </header>

        {/* Main content */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-[380px_1fr]">
          {/* Sidebar */}
          <div className="space-y-4">
            <StartingPointCard
              startingYear={startingYear}
              scenario={scenario}
              prompt={prompt}
              intensity={intensity}
              seed={seed}
              isGenerating={isGenerating}
              canGenerate={countryIds.length > 0}
              onYearChange={setStartingYear}
              onScenarioChange={setScenario}
              onPromptChange={setPrompt}
              onIntensityChange={setIntensity}
              onSeedChange={setSeed}
              onRandomizeSeed={handleRandomizeSeed}
              onGenerate={handleGenerate}
            />

            <FactionList
              factions={world?.factions || []}
              selectedFactionId={selectedFactionId}
              onSelectFaction={handleSelectFaction}
            />
          </div>

          {/* Main area */}
          <div className="space-y-4">
            <WorldMap
              geos={geos}
              isLoading={isLoadingMap}
              world={world}
              selectedFactionId={selectedFactionId}
              onSelectFaction={handleSelectFaction}
              factionsById={factionsById}
            />

            <Timeline
              events={world?.events || []}
              summary={world?.summary || ""}
              factionsById={factionsById}
              onSelectFaction={handleSelectFaction}
            />
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-8 text-center text-xs text-muted-foreground">
          <p>
            Built with React, Tailwind CSS, and react-simple-maps.
            Replace <code className="rounded bg-muted px-1 py-0.5">mockGenerate()</code> with an LLM for richer narratives.
          </p>
        </footer>
      </div>
    </div>
  )
}
