import Link from "next/link";
import { ArrowRight, Plane, Map, Building2 } from "lucide-react";

const services = [
    {
        title: "Airport and port transfers",
        description: "Seamless pickups and drop-offs at all major airports and ports. We track delays so you don't have to worry.",
        icon: Plane,
        image: "/images/hero-bg.png",
        link: "/services/airport-transfers",
    },
    {
        title: "Sightseeing rides",
        description: "Discover the city's hidden gems with our curated sightseeing tours driven by local experts.",
        icon: Map,
        image: "/images/dest-dhahran.png",
        link: "/services/sightseeing",
    },
    {
        title: "In-city rides",
        description: "Navigate the city with ease. Perfect for business meetings, shopping trips, or just getting around.",
        icon: Building2,
        image: "/images/benefit-relaxed.png",
        link: "/services/in-city-rides",
    },
];

export default function Services() {
    return (
        <section id="services" className="bg-white py-24">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl text-center">
                    <h2 className="text-base font-semibold leading-7 text-vermilion">Our Expertise</h2>
                    <p className="mt-2 text-3xl font-bold tracking-tight text-black sm:text-4xl">
                        Everything you need for your trip
                    </p>
                    <p className="mt-6 text-lg leading-8 text-zinc-600">
                        Personalized services designed to make your travel experience smooth and memorable.
                    </p>
                </div>

                <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-12 lg:mx-0 lg:max-w-none lg:grid-cols-3">
                    {services.map((service) => (
                        <div key={service.title} className="group relative flex flex-col overflow-hidden rounded-2xl bg-white shadow-lg transition-transform hover:-translate-y-2 border border-zinc-100">
                            <div className="aspect-[16/9] w-full overflow-hidden bg-zinc-200 sm:aspect-[3/2] lg:aspect-[4/3]">
                                <img
                                    src={service.image}
                                    alt={service.title}
                                    className="h-full w-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
                                />
                                <div className="absolute top-4 left-4 rounded-full bg-white/90 p-2 text-vermilion shadow-sm backdrop-blur-sm">
                                    <service.icon className="h-6 w-6" />
                                </div>
                            </div>
                            <div className="flex flex-1 flex-col p-6">
                                <h3 className="mt-2 text-2xl font-bold text-black">
                                    <Link href={service.link}>
                                        <span className="absolute inset-0" />
                                        {service.title}
                                    </Link>
                                </h3>
                                <p className="mt-3 flex-1 text-base leading-7 text-zinc-600">
                                    {service.description}
                                </p>
                                <div className="mt-6 flex items-center text-sm font-semibold text-vermilion group-hover:text-[#e64500]">
                                    Book Now <ArrowRight className="ml-2 h-4 w-4" />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Rewards Sub-section */}
                <div className="mt-24 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:gap-16">
                    <div className="relative overflow-hidden rounded-3xl bg-vermilion px-6 py-24 shadow-sm border border-vermilion sm:px-12 lg:py-16">
                        <div className="relative mx-auto max-w-2xl lg:mx-0">
                            <h3 className="text-2xl font-bold tracking-tight text-white mb-4">Welcome Rewards</h3>
                            <p className="text-lg leading-8 text-white/90">
                                Join our loyalty program and earn points on every ride. Unlock exclusive discounts and priority support.
                            </p>
                            <button className="mt-6 rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-vermilion hover:bg-zinc-50 transition-colors">
                                Join Now
                            </button>
                        </div>
                    </div>
                    <div className="relative overflow-hidden rounded-3xl bg-zinc-50 px-6 py-24 shadow-sm border border-zinc-200 sm:px-12 lg:py-16">
                        <div className="relative mx-auto max-w-2xl lg:mx-0">
                            <h3 className="text-2xl font-bold tracking-tight text-black mb-4">Refer & Earn</h3>
                            <p className="text-lg leading-8 text-zinc-600">
                                Invite your friends to Noorha Transport. They get a discount on their first ride, and you get ride credits!
                            </p>
                            <button className="mt-6 rounded-full bg-zinc-900 px-6 py-2.5 text-sm font-semibold text-white hover:bg-black transition-colors">
                                Start Referring
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
