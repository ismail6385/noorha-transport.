export default function LiveMap() {
    return (
        <section className="relative h-[500px] w-full bg-zinc-100 overflow-hidden">
            {/* Placeholder for an interactive map */}
            <div className="absolute inset-0 grayscale opacity-40">
                <img
                    src="https://images.unsplash.com/photo-1524661135-423995f22d0b?q=80&w=2074&auto=format&fit=crop"
                    alt="Map Background"
                    className="h-full w-full object-cover"
                />
            </div>

            <div className="relative z-10 flex h-full items-center justify-center text-center">
                <div className="bg-white/90 backdrop-blur-sm p-8 rounded-3xl shadow-2xl max-w-lg border border-white/20">
                    <h2 className="text-2xl font-bold text-zinc-900 mb-2">Live Map Tracking</h2>
                    <p className="text-zinc-600 mb-6">
                        Watch your driver arrive in real-time. Share your trip status with loved ones for added safety.
                    </p>
                    <div className="relative h-2 rounded-full bg-zinc-200 overflow-hidden">
                        <div className="absolute top-0 left-0 h-full w-1/3 bg-blue-500 animate-[loading_2s_ease-in-out_infinite]" />
                    </div>
                    <div className="mt-4 flex justify-between text-xs text-zinc-500 font-medium">
                        <span>Finding Drivers...</span>
                        <span>Tracking Enabled</span>
                    </div>
                </div>
            </div>

            {/* Decorative pulsating dots representing cars */}
            <div className="absolute top-1/4 left-1/4 h-4 w-4 rounded-full bg-blue-500 animate-ping" />
            <div className="absolute top-1/4 left-1/4 h-4 w-4 rounded-full bg-blue-500 border-2 border-white shadow-lg" />

            <div className="absolute bottom-1/3 right-1/4 h-4 w-4 rounded-full bg-green-500 animate-ping delay-700" />
            <div className="absolute bottom-1/3 right-1/4 h-4 w-4 rounded-full bg-green-500 border-2 border-white shadow-lg" />

            <div className="absolute top-1/2 left-1/2 h-4 w-4 rounded-full bg-blue-500 animate-ping delay-1000" />
            <div className="absolute top-1/2 left-1/2 h-4 w-4 rounded-full bg-blue-500 border-2 border-white shadow-lg" />
        </section>
    );
}
