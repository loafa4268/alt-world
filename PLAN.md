# Alt History World - Project Plan & Status

An alternate history world generator that creates fictional factions, assigns them to countries on an interactive map, and generates a timeline of divergent world events.

## 🚀 Current Status: **Phase 3 (UI/UX) - 80% Complete**

The project has been successfully initialized with a modern tech stack. Core procedural generation logic is implemented, and the main UI components are built and integrated. The app is currently functional using a `mockGenerate()` engine, with an Anthropic API key available for future LLM integration.

---

## ✅ Completed Tasks

### Phase 1: Project Setup & Infrastructure
- [x] Install Node.js v24 (Portable/MSI)
- [x] Initialize Vite + React + TypeScript project
- [x] Install core dependencies:
    - `react-simple-maps`, `topojson-client` (Map visualization)
    - `framer-motion` (Animations)
    - `lucide-react` (Icons)
    - `tailwindcss` v4 (Styling)
    - `shadcn/ui` (Component library)
- [x] Configure path aliases (`@/*` -> `src/*`)
- [x] Set up Tailwind v4 with shadcn-compatible CSS variables and Dark Mode support

### Phase 2: Core Logic & Architecture
- [x] Defined TypeScript types for Factions, Events, and World State
- [x] Implemented utility library (PRNG, Hashing, Color conversions)
- [x] Developed robust SVG Flag Generator with 5 layouts and 8 emblem types
- [x] Ported and improved procedural World Generation logic

### Phase 3: UI Component Development
- [x] **WorldMap**: Interactive map with zoom/pan, hover tooltips, and faction filtering
- [x] **StartingPointCard**: Controls for year, scenario, prompt, intensity, and seed
- [x] **FactionList**: Visual list of kingdoms with flags and selection states
- [x] **Timeline**: Animated world event history with faction associations
- [x] **ThemeToggle**: Dark/Light mode switcher with localStorage persistence
- [x] **App Shell**: Integrated responsive layout with global state management

---

## 🛠️ Remaining Tasks

### Phase 3: UI/UX Polish (Immediate)
- [ ] Add country labels or more detailed tooltips on map
- [ ] Implement loading skeleton screens for generation
- [ ] Refine responsive layout for ultra-wide and mobile screens

### Phase 4: Core Features
- [ ] **Region Locking**: UI controls to "lock" specific continents from changing during generation
- [ ] **Data Persistence**: Save/Load generated worlds from `localStorage`
- [ ] **Map Export**: Implement PNG export for the current map view
- [ ] **Timeline Export**: Implement PDF/Text export for the generated history

### Phase 5: LLM Integration (Claude)
- [ ] Set up API client for Anthropic (using key in `.env.local`)
- [ ] Design robust prompt for structured JSON output (Factions + Timeline)
- [ ] Implement fallback to `mockGenerate()` if API fails

### Phase 6: Advanced Features (Optional)
- [ ] **Border Editing**: Tools to manually reassign countries to factions
- [ ] **Custom Emblems**: Allow users to upload or choose specific flag emblems
- [ ] **Multi-era generation**: Generate multiple divergence points in sequence

---

## 💻 Tech Stack
- **Framework**: React 19 + Vite (Rolldown)
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4 + shadcn/ui
- **Icons**: Lucide React
- **Animations**: Framer Motion
- **Map**: React Simple Maps (TopoJSON)
- **Storage**: Browser LocalStorage (planned)
- **AI**: Anthropic Claude API (planned)

---

## 📝 Notes & Configuration
- **Path Alias**: Use `@/` for imports from the `src` directory.
- **Environment**: Anthropic API key is stored in `.env.local`.
- **Peer Dependencies**: `react-simple-maps` requires `--legacy-peer-deps` with React 19.
