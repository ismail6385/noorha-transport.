import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { ArrowRight, MapPin, Shield, Star, Clock } from "lucide-react";

export default function BahrainLocation() {
    return (
        <main className="min-h-screen bg-white">
            <Navbar />
            {/* Hero Section */}
            <div className="relative isolate pt-24 pb-12 bg-white min-h-[60vh] flex items-center border-b border-zinc-200">
                <div className="absolute inset-0 -z-10 h-full w-full overflow-hidden">
                    <div className="absolute inset-0 bg-white/70 z-10" />
                    <img
                        src="https://images.unsplash.com/photo-1549140600-78c9b8275e0e?q=80&w=2070&auto=format&fit=crop"
                        alt="Bahrain"
                        className="h-full w-full object-cover"
                    />
                </div>
                <div className="relative z-20 mx-auto max-w-7xl px-6 lg:px-8 text-center pt-20">
                    <h1 className="text-4xl font-bold tracking-tight text-zinc-900 sm:text-6xl mb-6">
                        Cross-Border Taxi to <span className="text-vermilion">Bahrain</span>
                    </h1>
                    <p className="mt-4 text-xl text-zinc-600 max-w-2xl mx-auto">
                        The most reliable way to travel between Khobar/Dammam and Bahrain. We handle the causeway so you can relax.
                    </p>
                    <div className="mt-10 flex justify-center gap-4">
                        <Link href="/services/dammam-to-bahrain-taxi" className="rounded-full bg-vermilion px-8 py-3 text-base font-bold text-white shadow-lg hover:bg-[#e64500] transition-all">
                            Book Transfer
                        </Link>
                    </div>
                </div>
            </div>

            {/* Features */}
            <div className="py-24 sm:py-32">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="mx-auto max-w-2xl text-center">
                        <h2 className="text-3xl font-bold tracking-tight text-black sm:text-4xl">Seamless Border Crossing</h2>
                        <p className="mt-6 text-lg leading-8 text-zinc-600">
                            Traveling to Bahrain? We make the journey effortless.
                        </p>
                    </div>
                    <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
                        <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
                            <div className="flex flex-col">
                                <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-black">
                                    <Shield className="h-5 w-5 flex-none text-vermilion" aria-hidden="true" />
                                    Causeway Experts
                                </dt>
                                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-zinc-600">
                                    <p className="flex-auto">Our drivers are experienced with King Fahd Causeway procedures to minimize wait times.</p>
                                </dd>
                            </div>
                            <div className="flex flex-col">
                                <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-black">
                                    <Star className="h-5 w-5 flex-none text-vermilion" aria-hidden="true" />
                                    VIP Standards
                                </dt>
                                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-zinc-600">
                                    <p className="flex-auto">Enjoy leather seats, climate control, and privacy on your international journey.</p>
                                </dd>
                            </div>
                            <div className="flex flex-col">
                                <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-black">
                                    <Clock className="h-5 w-5 flex-none text-vermilion" aria-hidden="true" />
                                    24/7 Availability
                                </dt>
                                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-zinc-600">
                                    <p className="flex-auto">Late-night flight? Early morning meeting? We are ready when you are.</p>
                                </dd>
                            </div>
                        </dl>
                    </div>
                </div>
            </div>

            {/* Popular Routes */}
            <div className="bg-zinc-50 py-24 sm:py-32 border-t border-zinc-100">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="mx-auto max-w-2xl text-center mb-16">
                        <h2 className="text-3xl font-bold tracking-tight text-black sm:text-4xl">Popular Bahrain Routes</h2>
                    </div>
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-2">
                        <Link href="/services/dammam-to-bahrain-taxi" className="group relative overflow-hidden rounded-2xl bg-white p-8 shadow-sm ring-1 ring-zinc-900/5 transition-all hover:shadow-md hover:ring-vermilion/20">
                            <div className="flex items-center justify-between">
                                <h3 className="text-xl font-bold text-black group-hover:text-vermilion transition-colors">Dammam to Bahrain</h3>
                                <ArrowRight className="h-6 w-6 text-zinc-400 group-hover:text-vermilion" />
                            </div>
                            <p className="mt-4 text-base text-zinc-600">
                                The definitive route for business and leisure travelers. Door-to-door service from Dammam to Manama.
                            </p>
                        </Link>
                        <Link href="/services/khobar-to-bahrain-taxi" className="group relative overflow-hidden rounded-2xl bg-white p-8 shadow-sm ring-1 ring-zinc-900/5 transition-all hover:shadow-md hover:ring-vermilion/20">
                            <div className="flex items-center justify-between">
                                <h3 className="text-xl font-bold text-black group-hover:text-vermilion transition-colors">Khobar to Bahrain</h3>
                                <ArrowRight className="h-6 w-6 text-zinc-400 group-hover:text-vermilion" />
                            </div>
                            <p className="mt-4 text-base text-zinc-600">
                                Quick and convenient. Just a short drive across the causeway with our premium chauffeurs.
                            </p>
                        </Link>
                    </div>
                </div>
            </div>

            <Footer />
        </main>
    );
}
