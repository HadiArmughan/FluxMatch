import { useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import db from '../db';

function RoomManager() {
    const [roomName, setRoomName] = useState('');

    const rooms = useLiveQuery(() => db.rooms.toArray());
    const applianceTypes = useLiveQuery(() => db.applianceTypes.toArray());
    const roomAppliances = useLiveQuery(() => db.roomAppliances.toArray());

    // Build lookup maps
    const typeMap = {};
    if (applianceTypes) applianceTypes.forEach((t) => (typeMap[t.id] = t));

    /* ---- Room CRUD ---- */
    const handleAddRoom = async (e) => {
        e.preventDefault();
        const trimmed = roomName.trim();
        if (!trimmed) return;
        await db.rooms.add({ name: trimmed });
        setRoomName('');
    };

    const handleDeleteRoom = async (id) => {
        await db.roomAppliances.where('roomId').equals(id).delete();
        await db.rooms.delete(id);
    };

    /* ---- Appliance assignment per room ---- */
    const getAppliancesForRoom = (roomId) =>
        roomAppliances ? roomAppliances.filter((ra) => ra.roomId === roomId) : [];

    return (
        <section className="space-y-4">
            <h2 className="text-lg font-bold text-gray-900">🏠 Rooms</h2>

            {/* ---- Add Room Form ---- */}
            <form onSubmit={handleAddRoom} className="flex gap-2">
                <input
                    id="room-name-input"
                    type="text"
                    placeholder="Room name (e.g. Kitchen)"
                    value={roomName}
                    onChange={(e) => setRoomName(e.target.value)}
                    className="flex-1 min-h-[44px] rounded-lg border border-gray-300 px-3 text-sm
                     focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <button
                    id="add-room-btn"
                    type="submit"
                    className="min-h-[44px] min-w-[44px] px-4 rounded-lg bg-blue-600 text-white font-semibold text-sm
                     active:scale-95 transition-transform hover:bg-blue-700"
                >
                    + Add
                </button>
            </form>

            {/* ---- Room List ---- */}
            <div className="space-y-4 max-h-[65vh] overflow-y-auto">
                {rooms === undefined ? (
                    <p className="text-sm text-gray-400 text-center py-4">Loading…</p>
                ) : rooms.length === 0 ? (
                    <p className="text-sm text-gray-400 text-center py-4">
                        No rooms yet. Add your first room above! 👆
                    </p>
                ) : (
                    rooms.map((room) => (
                        <RoomCard
                            key={room.id}
                            room={room}
                            applianceTypes={applianceTypes || []}
                            typeMap={typeMap}
                            assignedAppliances={getAppliancesForRoom(room.id)}
                            onDeleteRoom={handleDeleteRoom}
                        />
                    ))
                )}
            </div>
        </section>
    );
}

/* =================================================================
   Room Card — shows room name + appliance assignments
   ================================================================= */
function RoomCard({ room, applianceTypes, typeMap, assignedAppliances, onDeleteRoom }) {
    const [applianceTypeId, setApplianceTypeId] = useState('');
    const [quantity, setQuantity] = useState('');
    const [startTime, setStartTime] = useState('');
    const [endTime, setEndTime] = useState('');
    const [isAdding, setIsAdding] = useState(false);

    const handleAssign = async (e) => {
        e.preventDefault();
        if (!applianceTypeId || !quantity || !startTime || !endTime) return;

        await db.roomAppliances.add({
            roomId: room.id,
            applianceTypeId: Number(applianceTypeId),
            quantity: Number(quantity),
            startTime,
            endTime,
        });

        setApplianceTypeId('');
        setQuantity('');
        setStartTime('');
        setEndTime('');
        setIsAdding(false);
    };

    const handleRemoveAssignment = async (id) => {
        await db.roomAppliances.delete(id);
    };

    return (
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden">
            {/* Room Header */}
            <div className="flex items-center justify-between px-4 py-3 bg-gray-50 border-b border-gray-100">
                <h3 className="text-sm font-bold text-gray-800">🏠 {room.name}</h3>
                <button
                    id={`delete-room-${room.id}`}
                    onClick={() => onDeleteRoom(room.id)}
                    className="min-h-[44px] min-w-[44px] flex items-center justify-center
                     text-red-500 hover:text-red-700 active:scale-95 transition-transform"
                    aria-label={`Delete ${room.name}`}
                >
                    🗑️
                </button>
            </div>

            {/* Assigned Appliances */}
            <div className="px-4 py-3 space-y-2">
                {assignedAppliances.length === 0 ? (
                    <p className="text-xs text-gray-400 text-center py-2">
                        No appliances assigned to this room yet.
                    </p>
                ) : (
                    assignedAppliances.map((ra) => {
                        const type = typeMap[ra.applianceTypeId];
                        const totalWatts = type ? type.powerWatts * ra.quantity : 0;
                        return (
                            <div
                                key={ra.id}
                                className="flex items-center justify-between bg-blue-50 rounded-lg px-3 py-2"
                            >
                                <div className="min-w-0 flex-1">
                                    <p className="text-sm font-medium text-gray-800 truncate">
                                        {type ? type.name : 'Unknown'} × {ra.quantity}
                                    </p>
                                    <p className="text-xs text-gray-500">
                                        <span className="font-bold">{totalWatts} W</span> total · {ra.startTime}–{ra.endTime}
                                    </p>
                                </div>
                                <button
                                    onClick={() => handleRemoveAssignment(ra.id)}
                                    className="min-h-[44px] min-w-[44px] flex items-center justify-center flex-shrink-0
                             text-red-500 hover:text-red-700 active:scale-95 transition-transform"
                                    aria-label="Remove assignment"
                                >
                                    ✕
                                </button>
                            </div>
                        );
                    })
                )}

                {/* Add Appliance Toggle / Form */}
                {!isAdding ? (
                    <button
                        id={`add-appliance-to-room-${room.id}`}
                        onClick={() => setIsAdding(true)}
                        className="w-full min-h-[44px] rounded-lg border-2 border-dashed border-gray-300
                       text-gray-500 text-sm font-medium hover:border-blue-400 hover:text-blue-500
                       active:scale-[0.98] transition-all"
                    >
                        + Add Appliance
                    </button>
                ) : (
                    <form onSubmit={handleAssign} className="space-y-2 pt-2 border-t border-gray-100">
                        {/* Appliance Type Dropdown */}
                        <select
                            value={applianceTypeId}
                            onChange={(e) => setApplianceTypeId(e.target.value)}
                            className="w-full min-h-[44px] rounded-lg border border-gray-300 px-3 text-sm bg-white
                         focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        >
                            <option value="">Select appliance…</option>
                            {applianceTypes.map((type) => (
                                <option key={type.id} value={type.id}>
                                    {type.name} ({type.powerWatts} W)
                                </option>
                            ))}
                        </select>

                        {/* Quantity */}
                        <div className="relative">
                            <input
                                type="number"
                                min="1"
                                placeholder="Quantity"
                                value={quantity}
                                onChange={(e) => setQuantity(e.target.value)}
                                className="w-full min-h-[44px] rounded-lg border border-gray-300 px-3 pr-14 text-sm
                           focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                            />
                            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-gray-500">
                                units
                            </span>
                        </div>

                        {/* Time Slot */}
                        <div className="grid grid-cols-2 gap-2">
                            <div>
                                <label className="text-xs text-gray-500 mb-1 block">Start</label>
                                <input
                                    type="time"
                                    value={startTime}
                                    onChange={(e) => setStartTime(e.target.value)}
                                    className="w-full min-h-[44px] rounded-lg border border-gray-300 px-3 text-sm
                             focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                />
                            </div>
                            <div>
                                <label className="text-xs text-gray-500 mb-1 block">End</label>
                                <input
                                    type="time"
                                    value={endTime}
                                    onChange={(e) => setEndTime(e.target.value)}
                                    className="w-full min-h-[44px] rounded-lg border border-gray-300 px-3 text-sm
                             focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                                />
                            </div>
                        </div>

                        {/* Actions */}
                        <div className="flex gap-2">
                            <button
                                type="submit"
                                className="flex-1 min-h-[44px] rounded-lg bg-blue-600 text-white font-semibold text-sm
                           active:scale-95 transition-transform hover:bg-blue-700"
                            >
                                Assign
                            </button>
                            <button
                                type="button"
                                onClick={() => setIsAdding(false)}
                                className="min-h-[44px] px-4 rounded-lg bg-gray-200 text-gray-600 font-medium text-sm
                           active:scale-95 transition-transform hover:bg-gray-300"
                            >
                                Cancel
                            </button>
                        </div>
                    </form>
                )}
            </div>
        </div>
    );
}

export default RoomManager;
