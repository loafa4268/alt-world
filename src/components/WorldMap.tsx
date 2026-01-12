import { useState, useCallback, useMemo } from "react"
import { ComposableMap, Geographies, Geography, ZoomableGroup } from "react-simple-maps"
import type { Faction, GeneratedWorld } from "@/types"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Map as MapIcon, ZoomIn, ZoomOut, RotateCcw } from "lucide-react"

interface WorldMapProps {
    geos: GeoJSON.Feature[] | null
    isLoading: boolean
    world: GeneratedWorld | null
    selectedFactionId: string | null
    onSelectFaction: (id: string | null) => void
    factionsById: Map<string, Faction>
}

export function WorldMap({
    geos,
    isLoading,
    world,
    selectedFactionId,
    onSelectFaction,
    factionsById,
}: WorldMapProps) {
    const [hoveredName, setHoveredName] = useState<string | null>(null)
    const [position, setPosition] = useState({ coordinates: [0, 20] as [number, number], zoom: 1 })

    const handleZoomIn = useCallback(() => {
        if (position.zoom >= 6) return
        setPosition((pos) => ({ ...pos, zoom: pos.zoom * 1.5 }))
    }, [position.zoom])

    const handleZoomOut = useCallback(() => {
        if (position.zoom <= 1) return
        setPosition((pos) => ({ ...pos, zoom: pos.zoom / 1.5 }))
    }, [position.zoom])

    const handleReset = useCallback(() => {
        setPosition({ coordinates: [0, 20], zoom: 1 })
    }, [])

    const handleMoveEnd = useCallback((pos: { coordinates: [number, number]; zoom: number }) => {
        setPosition(pos)
    }, [])

    const selectedFaction = selectedFactionId ? factionsById.get(selectedFactionId) : null

    const mapFillForGeo = useCallback(
        (geo: GeoJSON.Feature) => {
            if (!world?.countryToFaction) return "#cbd5e1" // slate-300
            const geoId = (geo as unknown as { id: string }).id
            const fid = world.countryToFaction[String(geoId)]
            const faction = factionsById.get(fid)
            if (!faction) return "#cbd5e1"

            if (selectedFactionId && fid === selectedFactionId) return faction.color
            if (selectedFactionId && fid !== selectedFactionId) return "#94a3b8" // slate-400
            return faction.color
        },
        [world, factionsById, selectedFactionId]
    )

    const handleGeoClick = useCallback(
        (geo: GeoJSON.Feature) => {
            if (!world?.countryToFaction) return
            const geoId = (geo as unknown as { id: string }).id
            const fid = world.countryToFaction[String(geoId)]
            onSelectFaction(selectedFactionId === fid ? null : fid)
        },
        [world, selectedFactionId, onSelectFaction]
    )

    const geoJsonData = useMemo(() => {
        if (!geos) return { type: "FeatureCollection" as const, features: [] }
        return { type: "FeatureCollection" as const, features: geos }
    }, [geos])

    return (
        <Card className="rounded-2xl shadow-lg border-border/50 bg-card/80 backdrop-blur-sm">
            <CardHeader className="pb-2">
                <CardTitle className="flex items-center gap-2 text-base font-semibold">
                    <MapIcon className="h-4 w-4 text-primary" />
                    World Map
                </CardTitle>
            </CardHeader>
            <CardContent>
                {isLoading ? (
                    <div className="flex h-[420px] items-center justify-center">
                        <div className="flex flex-col items-center gap-3">
                            <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
                            <span className="text-sm text-muted-foreground">Loading map...</span>
                        </div>
                    </div>
                ) : (
                    <div className="relative rounded-2xl border border-border/50 bg-gradient-to-br from-slate-100 to-slate-200 dark:from-slate-800 dark:to-slate-900 p-2 overflow-hidden">
                        {/* Zoom controls */}
                        <div className="absolute top-4 right-4 z-10 flex flex-col gap-1">
                            <Button
                                variant="secondary"
                                size="icon"
                                className="h-8 w-8 rounded-lg shadow-md"
                                onClick={handleZoomIn}
                                disabled={position.zoom >= 6}
                            >
                                <ZoomIn className="h-4 w-4" />
                            </Button>
                            <Button
                                variant="secondary"
                                size="icon"
                                className="h-8 w-8 rounded-lg shadow-md"
                                onClick={handleZoomOut}
                                disabled={position.zoom <= 1}
                            >
                                <ZoomOut className="h-4 w-4" />
                            </Button>
                            <Button
                                variant="secondary"
                                size="icon"
                                className="h-8 w-8 rounded-lg shadow-md"
                                onClick={handleReset}
                            >
                                <RotateCcw className="h-4 w-4" />
                            </Button>
                        </div>

                        {/* Hover tooltip */}
                        {hoveredName && (
                            <div className="absolute top-4 left-4 z-10">
                                <Badge variant="secondary" className="bg-background/90 backdrop-blur-sm shadow-md">
                                    {hoveredName}
                                </Badge>
                            </div>
                        )}

                        <ComposableMap
                            projectionConfig={{ scale: 150, center: [0, 20] }}
                            className="h-[420px] w-full"
                        >
                            <ZoomableGroup
                                zoom={position.zoom}
                                center={position.coordinates}
                                onMoveEnd={handleMoveEnd}
                                minZoom={1}
                                maxZoom={6}
                            >
                                <Geographies geography={geoJsonData}>
                                    {({ geographies }: { geographies: any[] }) =>
                                        geographies.map((geo: any) => (
                                            <Geography
                                                key={geo.rsmKey}
                                                geography={geo}
                                                onMouseEnter={() => {
                                                    const name = geo.properties?.name as string | undefined
                                                    setHoveredName(name || null)
                                                }}
                                                onMouseLeave={() => setHoveredName(null)}
                                                onClick={() => handleGeoClick(geo)}
                                                style={{
                                                    default: {
                                                        fill: mapFillForGeo(geo),
                                                        outline: "none",
                                                        stroke: "rgba(0,0,0,0.15)",
                                                        strokeWidth: 0.4,
                                                        transition: "fill 0.3s ease",
                                                    },
                                                    hover: {
                                                        fill: mapFillForGeo(geo),
                                                        outline: "none",
                                                        stroke: "rgba(0,0,0,0.3)",
                                                        strokeWidth: 0.8,
                                                        cursor: world ? "pointer" : "default",
                                                    },
                                                    pressed: {
                                                        fill: mapFillForGeo(geo),
                                                        outline: "none",
                                                    },
                                                }}
                                            />
                                        ))
                                    }
                                </Geographies>
                            </ZoomableGroup>
                        </ComposableMap>

                        <div className="mt-3 flex flex-wrap items-center gap-2">
                            <Badge variant="secondary" className="text-xs">
                                Click countries to select their kingdom
                            </Badge>
                            {selectedFaction ? (
                                <Badge className="gap-2 bg-primary/90">
                                    <span
                                        className="inline-block h-2 w-2 rounded-full"
                                        style={{ background: selectedFaction.color }}
                                    />
                                    {selectedFaction.name}
                                </Badge>
                            ) : (
                                <Badge variant="outline" className="text-xs">
                                    No kingdom selected
                                </Badge>
                            )}
                            {world && (
                                <Button
                                    variant="ghost"
                                    size="sm"
                                    className="ml-auto rounded-xl text-xs"
                                    onClick={() => onSelectFaction(null)}
                                >
                                    Clear filter
                                </Button>
                            )}
                        </div>
                    </div>
                )}
            </CardContent>
        </Card>
    )
}
