import type { Faction, WorldEvent, GeneratedWorld, GenerateParams } from "@/types"
import { clamp, mulberry32, hashSeed, hslToHex, pick } from "./utils"
import { makeFlagSvg } from "./flagGenerator"

function uniqueNames(rnd: () => number, count: number): string[] {
    const a = [
        "Auric", "Verdant", "Sable", "Azure", "Crimson", "Ivory", "Iron", "Amber",
        "Cobalt", "Obsidian", "Silver", "Umber", "Jade", "Scarlet", "Onyx", "Pearl"
    ]
    const b = [
        "Crown", "League", "Dominion", "Thalassocracy", "March", "Republic", "Empire",
        "Confederacy", "Kingdom", "Caliphate", "Hegemony", "Principality", "Union", "Covenant"
    ]
    const c = [
        "of the North", "of the Sapphire Coast", "of Three Rivers", "of the High Plains",
        "of the Inner Sea", "of a Hundred Isles", "of the Dawn", "of the Red Steppe",
        "of the Western Marches", "of the Sunlit Vale", "of the Ashen Peaks", "of New Carthage",
        "of the Frozen Wastes", "of the Golden Delta", "of the Twin Moons", "of the Jade Mountains"
    ]

    const used = new Set<string>()
    const names: string[] = []
    while (names.length < count) {
        const name = `${pick(a, rnd)} ${pick(b, rnd)} ${pick(c, rnd)}`
        if (!used.has(name)) {
            used.add(name)
            names.push(name)
        }
    }
    return names
}

const mottos = [
    "By oath and tide",
    "Order from ember",
    "No coast uncharted",
    "Steel remembers",
    "Law above kings",
    "A thousand banners, one cause",
    "The sun never yields",
    "Let rivers decide",
    "From ashes, glory",
    "Unity through strength",
    "The stars guide us",
    "Blood and honor",
    "Fortune favors the bold",
    "In shadow we prosper",
    "The tide turns for none",
    "Victory or death"
]

const verbs = [
    "seizes", "fortifies", "shatters", "unifies", "annexes", "brokers",
    "outlaws", "crowns", "liberates", "betrays", "blockades", "colonizes"
]

const nouns = [
    "trade routes", "the borderlands", "the old dynasties", "the sea lanes",
    "the grain belt", "the holy cities", "the sky ports", "the telegraph network",
    "the oil fields", "the mountain passes", "the coastal fortresses", "the merchant guilds"
]

const twists = [
    "after a disputed succession",
    "following a volcanic winter",
    "under the banner of a new faith",
    "via an audacious coup",
    "after a failed peace congress",
    "through a debt revolt",
    "with mercenary airships",
    "during a prolonged drought",
    "after a royal assassination",
    "through diplomatic marriage",
    "following a plague outbreak",
    "in the wake of a devastating earthquake"
]

export function mockGenerate(params: GenerateParams): GeneratedWorld {
    const { prompt, startingYear, scenario, intensity, seed, countryIds } = params
    const rnd = mulberry32(hashSeed(`${seed}|${startingYear}|${scenario}|${prompt}`))

    const factionCount = clamp(Math.round(3 + intensity * 0.06), 3, 10)
    const names = uniqueNames(rnd, factionCount)

    const factions: Faction[] = names.map((name, idx) => {
        const hue = Math.floor(rnd() * 360)
        const color = hslToHex(hue, 70, 48)
        const secondary = hslToHex((hue + 180 + Math.floor(rnd() * 40)) % 360, 70, 46)
        const id = `f${idx + 1}`
        const motto = pick(mottos, rnd)
        const flagSvg = makeFlagSvg({
            primary: color,
            secondary,
            seed: Math.floor(rnd() * 1e9),
        })
        return { id, name, color, secondary, motto, flagSvg }
    })

    // Assign each country to a faction
    const countryToFaction: Record<string, string> = {}
    for (const id of countryIds) {
        const f = factions[Math.floor(rnd() * factions.length)]
        countryToFaction[String(id)] = f.id
    }

    // Make events timeline
    const steps = clamp(Math.round(6 + intensity * 0.08), 6, 16)
    const events: WorldEvent[] = []
    let y = startingYear

    for (let i = 0; i < steps; i++) {
        y += 1 + Math.floor(rnd() * 6)
        const a = factions[Math.floor(rnd() * factions.length)]
        const b = factions[Math.floor(rnd() * factions.length)]
        const title = `${a.name.split(" ")[0]} ${pick(verbs, rnd)} ${pick(nouns, rnd)}`
        const details = `${a.name} reshapes the balance of power ${pick(twists, rnd)}. ${b.name} responds with counter-alliances and embargoes.`
        events.push({ year: y, title, details, involvedFactionIds: [a.id, b.id] })
    }

    const toneName = intensity < 34 ? "grounded" : intensity < 67 ? "dramatic" : "wild"
    const summary = `Starting in ${startingYear} (${scenario}), the world diverges: ${factions
        .slice(0, 3)
        .map((f) => f.name)
        .join(", ")} rise as the dominant claimants. Tone: ${toneName}.`

    return { factions, countryToFaction, events, summary }
}
