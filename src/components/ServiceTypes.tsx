import { ArrowRight, Clock, MapPin, Plane, Car } from "lucide-react";
import Link from "next/link";

const serviceTypes = [
    {
        title: "City-to-city rides",
        description: "Travel between major cities in Saudi Arabia with comfort and style. Pre-book your intercity transfer.",
        icon: MapPin,
        image: "https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?q=80&w=2070&auto=format&fit=crop",
        link: "/services",
    },
    {
        title: "Airport transfers",
        description: "Seamless pickups and drop-offs at all major airports. We track your flight so you don't have to worry.",
        icon: Plane,
        image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2074&auto=format&fit=crop",
        link: "/services",
    },
    {
        title: "Hourly and full day hire",
        description: "Need a driver for the day? Book our chauffeur service by the hour for business meetings, shopping, or sightseeing.",
        icon: Clock,
        image: "https://images.unsplash.com/photo-1506521781263-d8422e82f27a?q=80&w=2070&auto=format&fit=crop",
        link: "/#quote",
    },
];

export default function ServiceTypes() {
    return (
        <section className="bg-white py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl text-center mb-16">
                    <h2 className="text-base font-semibold leading-7 text-vermilion">Our Services</h2>
                    <p className="mt-2 text-3xl font-bold tracking-tight text-black sm:text-4xl">
                        Effortless travel at your fingertips
                    </p>
                    <p className="mt-6 text-lg leading-8 text-zinc-600">
                        Choose the service that best fits your journey. Premium quality guaranteed.
                    </p>
                </div>

                <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 lg:mx-0 lg:max-w-none lg:grid-cols-3">
                    {serviceTypes.map((service) => (
                        <Link
                            key={service.title}
                            href={service.link}
                            className="group relative flex flex-col overflow-hidden rounded-3xl bg-white shadow-lg transition-all hover:-translate-y-2 hover:shadow-xl"
                        >
                            {/* Image */}
                            <div className="aspect-[16/9] w-full overflow-hidden bg-zinc-200">
                                <img
                                    src={service.image}
                                    alt={service.title}
                                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />

                                {/* Icon Badge */}
                                <div className="absolute top-6 left-6 rounded-full bg-vermilion p-3 text-white shadow-lg">
                                    <service.icon className="h-6 w-6" />
                                </div>
                            </div>

                            {/* Content */}
                            <div className="flex flex-1 flex-col p-8 bg-white">
                                <h3 className="text-2xl font-bold text-black group-hover:text-vermilion transition-colors">
                                    {service.title}
                                </h3>
                                <p className="mt-4 flex-1 text-base leading-7 text-zinc-600">
                                    {service.description}
                                </p>
                                <div className="mt-6 flex items-center text-sm font-semibold text-vermilion">
                                    Learn more <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}
