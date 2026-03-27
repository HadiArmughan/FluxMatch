import { useState } from 'react';
import RoomManager from './components/RoomManager';
import ApplianceManager from './components/ApplianceManager';
import GeneratorManager from './components/GeneratorManager';
import ReloadPrompt from './components/ReloadPrompt';

const CONFIG_TABS = [
    { key: 'appliances', label: '⚡ Appliances' },
    { key: 'rooms', label: '🏠 Rooms' },
    { key: 'generators', label: '🔋 Generators' },
];

function App() {
    const [activeTab, setActiveTab] = useState('appliances');

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            {/* ---- Sticky Header ---- */}
            <header className="bg-[#1e3a5f] text-white p-4 text-center sticky top-0 z-50 shadow-md">
                <h1 className="text-xl font-bold">⚡ Load & Generator Planner</h1>
            </header>

            {/* ---- Config Tab Bar ---- */}
            <nav className="sticky top-[56px] z-40 bg-white border-b border-gray-200 shadow-sm">
                <div className="flex max-w-md mx-auto">
                    {CONFIG_TABS.map((tab) => (
                        <button
                            key={tab.key}
                            id={`tab-${tab.key}`}
                            onClick={() => setActiveTab(tab.key)}
                            className={`flex-1 min-h-[44px] text-sm font-medium transition-colors
                ${activeTab === tab.key
                                    ? 'text-blue-600 border-b-2 border-blue-600'
                                    : 'text-gray-500 hover:text-gray-700'
                                }`}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>
            </nav>

            {/* ---- Main Content ---- */}
            <main className="flex-1 p-4 max-w-md mx-auto w-full">
                {activeTab === 'appliances' && <ApplianceManager />}
                {activeTab === 'rooms' && <RoomManager />}
                {activeTab === 'generators' && <GeneratorManager />}
            </main>

            {/* ---- PWA Update Banner ---- */}
            <ReloadPrompt />
        </div>
    );
}

export default App;
