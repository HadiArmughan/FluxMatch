import { useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import db from '../db';

function GeneratorManager() {
    const [name, setName] = useState('');
    const [capacityWatts, setCapacityWatts] = useState('');

    const generators = useLiveQuery(() => db.generators.toArray());

    const handleAdd = async (e) => {
        e.preventDefault();
        const trimmedName = name.trim();
        if (!trimmedName || !capacityWatts) return;

        await db.generators.add({
            name: trimmedName,
            capacityWatts: Number(capacityWatts),
        });

        // Clear form immediately
        setName('');
        setCapacityWatts('');
    };

    const handleDelete = async (id) => {
        await db.generators.delete(id);
    };

    return (
        <section className="space-y-4">
            <h2 className="text-lg font-bold text-gray-900">🔋 Generators</h2>

            {/* ---- Add Form ---- */}
            <form onSubmit={handleAdd} className="space-y-3">
                <input
                    id="generator-name-input"
                    type="text"
                    placeholder="Generator name (e.g. Honda 5kW)"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full min-h-[44px] rounded-lg border border-gray-300 px-3 text-sm
                     focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />

                <div className="relative">
                    <input
                        id="generator-capacity-input"
                        type="number"
                        min="1"
                        placeholder="Max capacity"
                        value={capacityWatts}
                        onChange={(e) => setCapacityWatts(e.target.value)}
                        className="w-full min-h-[44px] rounded-lg border border-gray-300 px-3 pr-16 text-sm
                       focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-gray-500">
                        Watts
                    </span>
                </div>

                <button
                    id="add-generator-btn"
                    type="submit"
                    className="w-full min-h-[44px] rounded-lg bg-blue-600 text-white font-semibold text-sm
                     active:scale-95 transition-transform hover:bg-blue-700"
                >
                    + Add Generator
                </button>
            </form>

            {/* ---- Generator List ---- */}
            <div className="max-h-48 overflow-y-auto space-y-2">
                {generators === undefined ? (
                    <p className="text-sm text-gray-400 text-center py-4">Loading…</p>
                ) : generators.length === 0 ? (
                    <p className="text-sm text-gray-400 text-center py-4">
                        No generators yet. Add your available generators above! 👆
                    </p>
                ) : (
                    generators.map((gen) => (
                        <div
                            key={gen.id}
                            className="flex items-center justify-between bg-white border border-gray-200 rounded-lg px-3 py-2 shadow-sm"
                        >
                            <div className="min-w-0 flex-1">
                                <p className="text-sm font-semibold text-gray-800 truncate">{gen.name}</p>
                                <p className="text-xs text-gray-500">
                                    Capacity: <span className="font-bold">{gen.capacityWatts} W</span>
                                </p>
                            </div>
                            <button
                                id={`delete-generator-${gen.id}`}
                                onClick={() => handleDelete(gen.id)}
                                className="min-h-[44px] min-w-[44px] flex items-center justify-center flex-shrink-0
                           text-red-500 hover:text-red-700 active:scale-95 transition-transform"
                                aria-label={`Delete ${gen.name}`}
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

export default GeneratorManager;
