import { Shield, UserCheck, Lock, AlertCircle, Headphones, MapPin } from "lucide-react";

const safetyFeatures = [
    {
        name: "Licensed & Insured",
        description: "All our vehicles are fully licensed and comprehensively insured for your peace of mind.",
        icon: Shield,
    },
    {
        name: "Verified Drivers",
        description: "Every driver undergoes thorough background checks and professional training programs.",
        icon: UserCheck,
    },
    {
        name: "Secure Payments",
        description: "Your payment information is encrypted and secure. Multiple payment options available.",
        icon: Lock,
    },
    {
        name: "GPS Tracking",
        description: "Track your ride in real-time and share your trip details with loved ones instantly.",
        icon: MapPin,
    },
    {
        name: "24/7 Support",
        description: "Our customer support team is always available to assist you whenever you need help.",
        icon: Headphones,
    },
    {
        name: "Safety Protocol",
        description: "Strict adherence to traffic regulations and regular vehicle maintenance checks.",
        icon: AlertCircle,
    },
];

export default function SafetyFirst() {
    return (
        <section className="relative bg-zinc-50 py-24 sm:py-32 overflow-hidden border-t border-zinc-200">
            {/* Background Pattern - Simplified or Light */}
            <div className="absolute inset-0 opacity-[0.03]">
                <div className="absolute inset-0" style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
                }}></div>
            </div>

            <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl text-center">
                    <h2 className="text-base font-semibold leading-7 text-vermilion">Safety First</h2>
                    <p className="mt-2 text-3xl font-bold tracking-tight text-black sm:text-4xl">
                        Your security is our priority
                    </p>
                    <p className="mt-6 text-lg leading-8 text-zinc-600">
                        Travel with confidence knowing that every aspect of your journey is designed with your safety in mind.
                    </p>
                </div>

                <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
                    <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
                        {safetyFeatures.map((feature) => (
                            <div key={feature.name} className="flex flex-col group p-6 rounded-2xl transition-all hover:bg-white hover:shadow-lg">
                                <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-zinc-900">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-vermilion text-white shadow-lg group-hover:scale-110 transition-transform">
                                        <feature.icon className="h-6 w-6" aria-hidden="true" />
                                    </div>
                                    <span className="group-hover:text-vermilion transition-colors">{feature.name}</span>
                                </dt>
                                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-zinc-600">
                                    <p className="flex-auto">{feature.description}</p>
                                </dd>
                            </div>
                        ))}
                    </dl>
                </div>

                {/* Trust Badge */}
                <div className="mt-16 flex justify-center">
                    <div className="inline-flex items-center gap-4 rounded-full bg-white px-8 py-4 border border-zinc-200 shadow-md">
                        <Shield className="h-8 w-8 text-vermilion" />
                        <div className="text-left">
                            <div className="text-sm font-semibold text-black">Trusted by 2.5M+ riders</div>
                            <div className="text-xs text-zinc-500">Licensed by Saudi Transport Authority</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
