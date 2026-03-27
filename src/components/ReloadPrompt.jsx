import { useRegisterSW } from 'virtual:pwa-register/react';

function ReloadPrompt() {
    const {
        needRefresh: [needRefresh],
        updateServiceWorker,
    } = useRegisterSW({
        onRegisteredSW(swUrl, registration) {
            console.log(`Service Worker registered: ${swUrl}`);
        },
        onRegisterError(error) {
            console.error('SW registration error:', error);
        },
    });

    if (!needRefresh) return null;

    return (
        <div className="fixed bottom-0 left-0 right-0 bg-[#1e3a5f] text-white p-4 flex items-center justify-between shadow-lg z-50">
            <span className="text-sm font-medium">
                🔄 A new version is available.
            </span>
            <button
                onClick={() => updateServiceWorker(true)}
                className="bg-white text-[#1e3a5f] font-semibold text-sm px-4 py-2 rounded-lg active:scale-95 transition-transform min-h-[44px]"
            >
                Update Now
            </button>
        </div>
    );
}

export default ReloadPrompt;
