export interface Faction {
    id: string
    name: string
    color: string
    secondary: string
    motto: string
    flagSvg: string
}

export interface WorldEvent {
    year: number
    title: string
    details: string
    involvedFactionIds: string[]
}

export interface GeneratedWorld {
    factions: Faction[]
    countryToFaction: Record<string, string>
    events: WorldEvent[]
    summary: string
}

export interface GenerateParams {
    prompt: string
    startingYear: number
    scenario: string
    intensity: number
    seed: string
    countryIds: string[]
}
