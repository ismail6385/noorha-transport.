const destinations = [
    { name: "Makkah", image: "https://images.unsplash.com/photo-1565611231652-9599d14ddc26?q=80&w=2070&auto=format&fit=crop" },
    { name: "Madinah", image: "https://images.unsplash.com/photo-1564507592333-e366fd2d3989?q=80&w=2070&auto=format&fit=crop" },
    { name: "Riyadh", image: "https://images.unsplash.com/photo-1561577555-5246c59b9643?q=80&w=2070&auto=format&fit=crop" },
    { name: "Jeddah", image: "https://images.unsplash.com/photo-1598463953538-6677f54c9354?q=80&w=2070&auto=format&fit=crop" },
    { name: "Dammam", image: "https://images.unsplash.com/photo-1584964646738-4e0568c04910?q=80&w=2070&auto=format&fit=crop" },
    { name: "Al Khobar", image: "https://images.unsplash.com/photo-1551041777-ed02d7ef14fa?q=80&w=2070&auto=format&fit=crop" },
    { name: "Al Ula", image: "https://images.unsplash.com/photo-1629831517457-3f33dd912b7a?q=80&w=2070&auto=format&fit=crop" },
    { name: "Abha", image: "https://images.unsplash.com/photo-1698664426569-80b727464010?q=80&w=2070&auto=format&fit=crop" },
    { name: "Taif", image: "https://images.unsplash.com/photo-1610960537096-7355030e461b?q=80&w=2070&auto=format&fit=crop" },
    { name: "Tabuk", image: "https://images.unsplash.com/photo-1606828575034-7a98ebc040d9?q=80&w=2070&auto=format&fit=crop" },
    { name: "Jubail", image: "https://images.unsplash.com/photo-1588691884449-33b6664d4c1b?q=80&w=2070&auto=format&fit=crop" },
    { name: "Yanbu", image: "https://images.unsplash.com/photo-1579781354186-012b7e661644?q=80&w=2070&auto=format&fit=crop" },
];

export default function Destinations() {
    return (
        <section className="bg-white py-24">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl text-center mb-16">
                    <h2 className="text-3xl font-bold tracking-tight text-black sm:text-4xl">
                        Covering all major cities in Saudi Arabia
                    </h2>
                    <p className="mt-4 text-lg text-zinc-600">
                        Reliable transfers across the Kingdom, from the holy cities to the business hubs.
                    </p>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
                    {destinations.map((country) => (
                        <div key={country.name} className="group relative rounded-xl bg-zinc-50 cursor-pointer overflow-hidden hover:shadow-lg transition-all">
                            <div className="aspect-square overflow-hidden">
                                <img
                                    src={country.image}
                                    alt={country.name}
                                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                            </div>
                            <div className="p-4 text-center border-t border-zinc-100">
                                <h3 className="text-sm font-bold text-zinc-900 group-hover:text-vermilion transition-colors">{country.name}</h3>
                            </div>
                        </div>
                    ))}
                </div>

                <div className="mt-12 text-center">
                    <button className="rounded-full border border-black bg-white px-8 py-3 text-sm font-bold text-black shadow-sm hover:bg-black hover:text-white transition-all">
                        View All Destinations
                    </button>
                </div>
            </div>
        </section>
    );
}
