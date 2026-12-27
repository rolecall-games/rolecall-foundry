// Mirrors the JSON contract served by RoleCall's GET /api/v1/foundry/scenes
// (rolecall-meta contracts/foundry-scenes.md; the producer is rolecall-ex's
// `RoleCallWeb.Api.FoundryScenesJSON`).

export interface NpcPayload {
  id: string;
  name: string;
  race: string | null;
  archetype: string | null;
  attitude: string | null;
  goals: string | null;
  quirks: string | null;
  lore_note: string | null;
  stats: Record<string, unknown> | null;
}

export interface EncounterPayload {
  id: string;
  name: string;
  encounter_type: string | null;
  notes: string | null;
  details: Record<string, unknown> | null;
}

export interface LootCachePayload {
  id: string;
  description: string | null;
  currency: string | null;
  notes: string | null;
}

export interface MagicItemPayload {
  id: string;
  name: string;
  rarity: string | null;
  item_type: string | null;
  attunement: boolean;
  description: string | null;
  notes: string | null;
}

// The place a scene is set in. `establishment_type` is what kind of
// establishment it is — "tavern", "shop", "temple", "guildhall", "stronghold" —
// or null for a plain place. Added in sync_version 4, and optional on the wire
// so this build still parses a v3 server's response. RoleCall's list can grow
// without a bump, so it is a string here, never a closed union.
export interface LocationPayload {
  id: string;
  name: string;
  description: string | null;
  establishment_type?: string | null;
}

export interface ScenePayload {
  id: string;
  name: string;
  position: number;
  read_aloud: string | null;
  gm_notes: string | null;
  chapter: { id: string; title: string } | null;
  location: LocationPayload | null;
  npcs: NpcPayload[];
  encounters: EncounterPayload[];
  loot_caches: LootCachePayload[];
  magic_items: MagicItemPayload[];
}

// Campaign-level, not per-scene: lore belongs to the world rather than to any
// one night. Added in sync_version 3. DEPRECATED: always `[]` since 2026-10
// (a campaign's lore became GM notes under `GM/Lore/` in Campaign Notes —
// rolecall-meta contracts/foundry-scenes.md). Still sent at sync_version 4:
// taking it out breaks a v2 or v3 reader, so it waits for min_sync_version.
export interface LoreNotePayload {
  id: string;
  title: string;
  body: string | null;
  position: number;
}

export interface ScenesResponse {
  sync_version: number;
  game: { id: string; name: string };
  scenes: ScenePayload[];
  // Optional on the wire so a v3 client still parses a v2 server's response
  // rather than throwing on a missing key.
  lore_notes?: LoreNotePayload[];
}
