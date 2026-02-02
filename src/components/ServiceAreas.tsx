import { MapPin, ArrowRight } from "lucide-react";
import Link from "next/link";

const serviceAreas = [
    {
        title: "Makkah To Medina Taxi",
        description: "Direct transfers between the Holy Cities",
        price: "From SR 350",
        image: "https://images.unsplash.com/photo-1564507592333-e366fd2d3989?q=80&w=500&auto=format&fit=crop",
        link: "/services/makkah-to-madinah-taxi",
        featured: true,
    },
    {
        title: "Jeddah Airport to Makkah",
        description: "Airport pickup & drop-off service",
        price: "From SR 150",
        image: "https://images.unsplash.com/photo-1565611231652-9599d14ddc26?q=80&w=500&auto=format&fit=crop",
        link: "/services/jeddah-to-makkah-taxi",
        featured: true,
    },
    {
        title: "Umrah Taxi Service",
        description: "Complete Umrah transportation",
        price: "Custom Packages",
        image: "https://images.unsplash.com/photo-1591604129939-f1efa4d9f7fa?q=80&w=500&auto=format&fit=crop",
        link: "/locations/makkah",
        featured: false,
    },
    {
        title: "Medina To Makkah Taxi",
        description: "Comfortable intercity transfers",
        price: "From SR 350",
        image: "https://images.unsplash.com/photo-1565611231652-9599d14ddc26?q=80&w=500&auto=format&fit=crop",
        link: "/services/makkah-to-madinah-taxi",
        featured: false,
    },
    {
        title: "Jeddah Taxi Service",
        description: "City tours & local transfers",
        price: "From SR 100/hr",
        image: "https://images.unsplash.com/photo-1598463953538-6677f54c9354?q=80&w=500&auto=format&fit=crop",
        link: "/locations/jeddah",
        featured: false,
    },
    {
        title: "Airport Transfer Service",
        description: "All major airports covered",
        price: "From SR 100",
        image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=500&auto=format&fit=crop",
        link: "/services",
        featured: false,
    },
    {
        title: "Medina Airport Transfer",
        description: "Hotel pickup & drop-off",
        price: "From SR 80",
        image: "https://images.unsplash.com/photo-1464037866556-6812c9d1c72e?q=80&w=500&auto=format&fit=crop",
        link: "/locations/madinah",
        featured: false,
    },
    {
        title: "Makkah Hotel Transfers",
        description: "Between hotels and Haram",
        price: "From SR 50",
        image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=500&auto=format&fit=crop",
        link: "/locations/makkah",
        featured: false,
    },
    {
        title: "Dammam to Bahrain",
        description: "Cross-border taxi service",
        price: "From SR 200",
        image: "https://images.unsplash.com/photo-1549140600-78c9b8275e0e?q=80&w=500&auto=format&fit=crop",
        link: "/services/dammam-to-bahrain-taxi",
        featured: true,
    },
    {
        title: "Khobar to Bahrain",
        description: "Quick causeway transfers",
        price: "From SR 180",
        image: "https://images.unsplash.com/photo-1551041777-ed02d7ef14fa?q=80&w=500&auto=format&fit=crop",
        link: "/services/khobar-to-bahrain-taxi",
        featured: false,
    },
];

export default function ServiceAreas() {
    return (
        <section className="bg-white py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                {/* Header */}
                <div className="mx-auto max-w-2xl text-center mb-16">
                    <h2 className="text-base font-semibold leading-7 text-vermilion">Where We Serve</h2>
                    <p className="mt-2 text-3xl font-bold tracking-tight text-black sm:text-4xl">
                        Our Service Areas
                    </p>
                    <p className="mt-6 text-lg leading-8 text-zinc-600">
                        Serving all major business & travel hubs across Saudi Arabia and Bahrain
                    </p>
                </div>

                {/* Service Areas Grid */}
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
                    {serviceAreas.map((area, index) => (
                        <Link
                            key={index}
                            href={area.link}
                            className={`group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-zinc-200 transition-all hover:-translate-y-1 hover:shadow-lg ${area.featured ? 'sm:col-span-2 lg:col-span-2' : ''
                                }`}
                        >
                            {/* Image */}
                            <div className={`relative overflow-hidden bg-zinc-100 ${area.featured ? 'aspect-[16/9]' : 'aspect-[4/3]'}`}>
                                <img
                                    src={area.image}
                                    alt={area.title}
                                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                                {area.featured && (
                                    <div className="absolute top-4 right-4 bg-vermilion text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
                                        FEATURED
                                    </div>
                                )}
                            </div>

                            {/* Content */}
                            <div className="flex flex-1 flex-col p-6">
                                <div className="flex items-start gap-2 mb-2">
                                    <MapPin className="h-5 w-5 text-vermilion flex-shrink-0 mt-0.5" />
                                    <h3 className="text-lg font-bold text-zinc-900 group-hover:text-vermilion transition-colors">
                                        {area.title}
                                    </h3>
                                </div>
                                <p className="text-sm text-zinc-600 mb-4 flex-1">
                                    {area.description}
                                </p>
                                <div className="flex items-center justify-between mt-auto pt-4 border-t border-zinc-100">
                                    <span className="text-sm font-bold text-vermilion">
                                        {area.price}
                                    </span>
                                    <ArrowRight className="h-5 w-5 text-zinc-400 group-hover:text-zinc-900 group-hover:translate-x-1 transition-all" />
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>

                {/* Bottom CTA */}
                <div className="mt-16 text-center">
                    <p className="text-base text-zinc-600 mb-6">
                        Can't find your route? We cover all cities across Saudi Arabia!
                    </p>
                    <Link
                        href="/services"
                        className="inline-flex items-center gap-2 rounded-full bg-vermilion px-8 py-3 text-base font-bold text-white shadow-lg hover:bg-[#e64500] transition-all"
                    >
                        View All Services & Routes
                        <ArrowRight className="h-5 w-5" />
                    </Link>
                </div>
            </div>
        </section>
    );
}
