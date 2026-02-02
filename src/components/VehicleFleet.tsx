import { Car, Users, Briefcase, Wind } from "lucide-react";

const vehicles = [
    {
        name: "Toyota Camry",
        subtitle: "4 Seater",
        price: "100",
        image: "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fb?q=80&w=2070&auto=format&fit=crop",
        features: {
            ac: true,
            seats: 4,
            bags: 3,
        },
    },
    {
        name: "Hyundai Sonata",
        subtitle: "4 Seater",
        price: "100",
        image: "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?q=80&w=2070&auto=format&fit=crop",
        features: {
            ac: true,
            seats: 4,
            bags: 3,
        },
    },
    {
        name: "Hyundai Staria",
        subtitle: "7 Seater",
        price: "150",
        image: "https://images.unsplash.com/photo-1664574654529-b60630f33fdb?q=80&w=2070&auto=format&fit=crop",
        features: {
            ac: true,
            seats: 7,
            bags: 5,
        },
        popular: true,
    },
    {
        name: "Hyundai H1",
        subtitle: "7 Seater",
        price: "150",
        image: "https://images.unsplash.com/photo-1619642751034-765dfdf7c58e?q=80&w=2070&auto=format&fit=crop",
        features: {
            ac: true,
            seats: 7,
            bags: 5,
        },
    },
    {
        name: "GMC Yukon",
        subtitle: "7 Seater",
        price: "200",
        image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?q=80&w=2071&auto=format&fit=crop",
        features: {
            ac: true,
            seats: 7,
            bags: 5,
        },
        popular: true,
    },
    {
        name: "Chevrolet Suburban",
        subtitle: "7 Seater",
        price: "200",
        image: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?q=80&w=2070&auto=format&fit=crop",
        features: {
            ac: true,
            seats: 7,
            bags: 5,
        },
    },
    {
        name: "Toyota Hiace",
        subtitle: "10 Seater",
        price: "180",
        image: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?q=80&w=2070&auto=format&fit=crop",
        features: {
            ac: true,
            seats: 10,
            bags: 10,
        },
    },
    {
        name: "Toyota Coaster",
        subtitle: "17 Seater",
        price: "350",
        image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?q=80&w=2069&auto=format&fit=crop",
        features: {
            ac: true,
            seats: 17,
            bags: 20,
        },
    },
];

export default function VehicleFleet() {
    return (
        <section className="bg-white py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                {/* Header */}
                <div className="mx-auto max-w-2xl text-center mb-16">
                    <h4 className="text-base font-semibold leading-7 text-vermilion">Premium Fleet</h4>
                    <h2 className="mt-2 text-4xl font-bold tracking-tight text-black sm:text-5xl">
                        Vehicles Available For Eastern Province Travel
                    </h2>
                    <p className="mt-6 text-lg leading-8 text-zinc-600">
                        Providing Premium Taxi Services in Dammam, Khobar, Jubail & Cross-Border to Bahrain
                    </p>
                </div>

                {/* Vehicle Grid */}
                <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
                    {vehicles.map((vehicle) => (
                        <div
                            key={vehicle.name}
                            className="group relative flex flex-col overflow-hidden rounded-2xl bg-white shadow-lg ring-1 ring-zinc-900/5 transition-all hover:-translate-y-2 hover:shadow-xl hover:ring-vermilion/20"
                        >
                            {/* Popular Badge */}
                            {vehicle.popular && (
                                <div className="absolute top-4 right-4 z-10 rounded-full bg-vermilion px-3 py-1 text-xs font-bold text-white shadow-lg">
                                    POPULAR
                                </div>
                            )}

                            {/* Vehicle Image */}
                            <div className="aspect-[4/3] w-full overflow-hidden bg-zinc-100">
                                <img
                                    src={vehicle.image}
                                    alt={vehicle.name}
                                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                            </div>

                            {/* Content */}
                            <div className="flex flex-1 flex-col p-6">
                                {/* Vehicle Name */}
                                <h3 className="text-xl font-bold text-black mb-1 group-hover:text-vermilion transition-colors">
                                    {vehicle.name}
                                </h3>
                                <p className="text-sm text-zinc-500 mb-4">{vehicle.subtitle}</p>

                                {/* Features */}
                                <div className="space-y-3 mb-6">
                                    <div className="flex items-center gap-2 text-sm text-zinc-600">
                                        <Wind className="h-4 w-4 text-vermilion" />
                                        <span>AC/Heater</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm text-zinc-600">
                                        <Users className="h-4 w-4 text-vermilion" />
                                        <span>{vehicle.features.seats} Seater</span>
                                    </div>
                                    <div className="flex items-center gap-2 text-sm text-zinc-600">
                                        <Briefcase className="h-4 w-4 text-vermilion" />
                                        <span>{vehicle.features.bags} Bags</span>
                                    </div>
                                </div>

                                {/* Book Button */}
                                <button className="mt-auto w-full rounded-lg bg-vermilion px-4 py-3 text-sm font-bold text-white transition-all hover:bg-[#e64500]">
                                    Book {vehicle.name}
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Bottom CTA */}
                <div className="mt-16 text-center">
                    <h2 className="text-2xl font-bold text-black mb-4">
                        #1 Eastern Province Taxi Services
                    </h2>
                    <div className="flex flex-wrap justify-center gap-6 mb-8">
                        <div className="flex items-center gap-2 text-zinc-600">
                            <svg className="h-5 w-5 text-vermilion" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
                            </svg>
                            <span className="font-medium">Cross-Border to Bahrain</span>
                        </div>
                        <div className="flex items-center gap-2 text-zinc-600">
                            <svg className="h-5 w-5 text-vermilion" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
                            </svg>
                            <span className="font-medium">Dammam Airport Transfers</span>
                        </div>
                        <div className="flex items-center gap-2 text-zinc-600">
                            <svg className="h-5 w-5 text-vermilion" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z" clipRule="evenodd" />
                            </svg>
                            <span className="font-medium">Intercity to Riyadh</span>
                        </div>
                    </div>
                    <a
                        href="/#quote"
                        className="inline-flex items-center gap-2 rounded-full bg-vermilion px-8 py-3 text-base font-bold text-white shadow-lg hover:bg-[#e64500] transition-all"
                    >
                        <Car className="h-5 w-5" />
                        View Price List & Book Now
                    </a>
                </div>
            </div>
        </section>
    );
}
