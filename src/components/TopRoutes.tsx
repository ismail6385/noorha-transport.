import Link from "next/link";

const destinations = [
    {
        name: "Bahrain",
        image: "/images/dest-bahrain.png",
        link: "/locations/bahrain",
        size: "large",
    },
    {
        name: "Riyadh",
        image: "/images/dest-riyadh.png",
        link: "/locations/riyadh",
        size: "small",
    },
    {
        name: "Dammam",
        image: "/images/dest-dammam.png",
        link: "/locations/dammam",
        size: "small",
    },
    {
        name: "Al Khobar",
        image: "/images/dest-khobar.png",
        link: "/locations/al-khobar",
        size: "small",
    },
    {
        name: "Jubail",
        image: "/images/dest-jubail.png",
        link: "/locations/jubail",
        size: "small",
    },
    {
        name: "Dhahran",
        image: "/images/dest-dhahran.png",
        link: "/locations/dhahran",
        size: "large",
    },
];

export default function TopRoutes() {
    return (
        <section className="bg-white py-16 sm:py-24">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mb-12">
                    <h2 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
                        The Eastern Province's best travel destinations
                    </h2>
                    <p className="mt-4 text-lg text-zinc-600 max-w-2xl">
                        Explore our most popular routes across Saudi Arabia and beyond.
                    </p>
                </div>

                {/* Image Grid - Masonry Style */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {destinations.map((dest, index) => (
                        <Link
                            key={dest.name}
                            href={dest.link}
                            className={`group relative overflow-hidden rounded-xl ${dest.size === "large" ? "col-span-2 row-span-2" : "col-span-1"
                                }`}
                        >
                            <div className={`${dest.size === "large" ? "h-80 sm:h-96" : "h-40 sm:h-48"}`}>
                                <img
                                    src={dest.image}
                                    alt={dest.name}
                                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                                {/* Overlay */}
                                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />

                                {/* Title */}
                                <div className="absolute bottom-4 left-4 transform translate-y-0 transition-transform group-hover:-translate-y-2">
                                    <h3 className={`font-bold text-white ${dest.size === "large" ? "text-2xl sm:text-3xl" : "text-lg sm:text-xl"}`}>
                                        {dest.name}
                                    </h3>
                                    <div className="h-0.5 w-0 bg-vermilion mt-2 group-hover:w-full transition-all duration-300" />
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>

                {/* View All Link */}
                <div className="mt-8 text-center">
                    <Link
                        href="/locations"
                        className="inline-flex items-center gap-2 text-base font-semibold text-vermilion hover:text-zinc-900 transition-colors"
                    >
                        View all destinations
                        <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                        </svg>
                    </Link>
                </div>
            </div>
        </section>
    );
}
