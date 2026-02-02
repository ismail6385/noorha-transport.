export default function ServiceHero() {
    return (
        <div className="relative pt-32 pb-20 sm:pt-40 sm:pb-24 overflow-hidden">
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <img
                    src="/images/dest-riyadh.png"
                    alt="Premium Transport Services Saudi Arabia"
                    className="h-full w-full object-cover"
                />
                {/* Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
            </div>

            <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
                <div className="max-w-2xl">
                    <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl mb-6">
                        Our Services
                    </h1>
                    <p className="text-lg leading-8 text-white/90">
                        Reliable, comfortable, and professional transportation solutions tailored to your needs. Whether you're traveling for business or leisure, we ensure a smooth journey across Saudi Arabia and Bahrain.
                    </p>
                </div>
            </div>
        </div>
    );
}
