import Dexie from 'dexie';

/**
 * Local IndexedDB database for the Load & Generator Planner PWA.
 *
 * Stores (v2 — redesigned):
 *  - applianceTypes  → catalog of appliance templates (name + wattage)
 *  - rooms           → distinct areas in the building
 *  - roomAppliances  → links appliance types to rooms with quantity & time slots
 *  - generators      → available power sources and their max output
 */

const db = new Dexie('LoadGeneratorDB');

// Version 1 — original schema (kept for migration path)
db.version(1).stores({
    rooms: '++id, name',
    appliances: '++id, roomId, name, startTime, endTime',
    generators: '++id, name, capacityWatts',
});

// Version 2 — redesigned: appliance catalog + room-based assignment
db.version(2).stores({
    // Catalog of appliance types (templates)
    // Non-indexed (still stored): powerWatts
    applianceTypes: '++id, name',

    // Rooms — unchanged
    rooms: '++id, name',

    // Linking table: which appliance type, in which room, how many, when
    // Non-indexed (still stored): quantity
    roomAppliances: '++id, roomId, applianceTypeId, startTime, endTime',

    // Generators — unchanged
    generators: '++id, name, capacityWatts',

    // Remove old appliances store
    appliances: null,
}).upgrade(tx => {
    // Clean migration: old appliances table is dropped (set to null above)
    // No data migration needed since this is a schema redesign
});

export default db;
