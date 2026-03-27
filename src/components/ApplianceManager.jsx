import { useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import db from '../db';

function ApplianceManager() {
    const [name, setName] = useState('');
    const [powerWatts, setPowerWatts] = useState('');

    const applianceTypes = useLiveQuery(() => db.applianceTypes.toArray());

    const handleAdd = async (e) => {
        e.preventDefault();
        const trimmedName = name.trim();
        if (!trimmedName || !powerWatts) return;

        await db.applianceTypes.add({
            name: trimmedName,
            powerWatts: Number(powerWatts),
        });

        setName('');
        setPowerWatts('');
    };

    const handleDelete = async (id) => {
        // Also remove any room assignments using this appliance type
        await db.roomAppliances.where('applianceTypeId').equals(id).delete();
        await db.applianceTypes.delete(id);
    };

    return (
        <section className="space-y-4">
            <h2 className="text-lg font-bold text-gray-900">⚡ Appliance Catalog</h2>
            <p className="text-xs text-gray-500">
                Define your appliance types here, then assign them to rooms in the Rooms tab.
            </p>

            {/* ---- Add Form ---- */}
            <form onSubmit={handleAdd} className="space-y-3">
                <input
                    id="appliance-name-input"
                    type="text"
                    placeholder="Appliance name (e.g. AC Unit)"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full min-h-[44px] rounded-lg border border-gray-300 px-3 text-sm
                     focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />

                <div className="relative">
                    <input
                        id="appliance-watts-input"
                        type="number"
                        min="1"
                        placeholder="Power consumption"
                        value={powerWatts}
                        onChange={(e) => setPowerWatts(e.target.value)}
                        className="w-full min-h-[44px] rounded-lg border border-gray-300 px-3 pr-16 text-sm
                       focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-gray-500">
                        Watts
                    </span>
                </div>

                <button
                    id="add-appliance-btn"
                    type="submit"
                    className="w-full min-h-[44px] rounded-lg bg-blue-600 text-white font-semibold text-sm
                     active:scale-95 transition-transform hover:bg-blue-700"
                >
                    + Add to Catalog
                </button>
            </form>

            {/* ---- Appliance Type List ---- */}
            <div className="max-h-60 overflow-y-auto space-y-2">
                {applianceTypes === undefined ? (
                    <p className="text-sm text-gray-400 text-center py-4">Loading…</p>
                ) : applianceTypes.length === 0 ? (
                    <p className="text-sm text-gray-400 text-center py-4">
                        No appliance types yet. Add your first one above! 👆
                    </p>
                ) : (
                    applianceTypes.map((type) => (
                        <div
                            key={type.id}
                            className="flex items-center justify-between bg-white border border-gray-200 rounded-lg px-3 py-2 shadow-sm"
                        >
                            <div className="min-w-0 flex-1">
                                <p className="text-sm font-semibold text-gray-800 truncate">{type.name}</p>
                                <p className="text-xs text-gray-500">
                                    <span className="font-bold">{type.powerWatts} W</span> per unit
                                </p>
                            </div>
                            <button
                                id={`delete-type-${type.id}`}
                                onClick={() => handleDelete(type.id)}
                                className="min-h-[44px] min-w-[44px] flex items-center justify-center flex-shrink-0
                           text-red-500 hover:text-red-700 active:scale-95 transition-transform"
                                aria-label={`Delete ${type.name}`}
                            >
                                🗑️
                            </button>
                        </div>
                    ))
                )}
            </div>
        </section>
    );
}

export default ApplianceManager;
