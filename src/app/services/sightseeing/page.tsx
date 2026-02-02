import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Contact from "@/components/Contact";
import FAQ from "@/components/FAQ";
import { Camera, Map, Sun, Users } from "lucide-react";

export default function SightseeingPage() {
    return (
        <main className="min-h-screen bg-white">
            <Navbar />

            {/* Hero Section */}
            <div className="relative pt-32 pb-20 sm:pt-40 sm:pb-24 overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <img
                        src="/images/dest-dhahran.png"
                        alt="Sightseeing in Saudi Arabia"
                        className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />
                </div>
                <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="max-w-2xl">
                        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl mb-6">
                            Sightseeing & Tours
                        </h1>
                        <p className="text-lg leading-8 text-white/90">
                            Explore the rich culture and stunning landmarks of the Eastern Province with our customizable private tours.
                        </p>
                    </div>
                </div>
            </div>

            {/* Popular Spots Grid */}
            <section className="py-24 bg-white">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold tracking-tight text-black sm:text-4xl">
                            Popular Destinations
                        </h2>
                        <p className="mt-4 text-lg text-zinc-600">
                            Discover the must-see spots in the region.
                        </p>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {/* Ithra */}
                        <div className="group rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all">
                            <div className="h-64 overflow-hidden">
                                <img src="/images/dest-dhahran.png" alt="Ithra Center" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                            </div>
                            <div className="p-6 bg-white">
                                <h3 className="text-xl font-bold mb-2">Ithra (King Abdulaziz Center)</h3>
                                <p className="text-zinc-600 mb-4">A world-class cultural center featuring museums, libraries, and stunning architecture.</p>
                                <span className="text-vermilion font-semibold text-sm uppercase tracking-wide">Dhahran</span>
                            </div>
                        </div>

                        {/* Corniche */}
                        <div className="group rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all">
                            <div className="h-64 overflow-hidden">
                                <img src="/images/dest-khobar.png" alt="Khobar Corniche" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                            </div>
                            <div className="p-6 bg-white">
                                <h3 className="text-xl font-bold mb-2">Khobar Water Tower & Corniche</h3>
                                <p className="text-zinc-600 mb-4">Enjoy beautiful sea views, parks, and the iconic water tower landmark.</p>
                                <span className="text-vermilion font-semibold text-sm uppercase tracking-wide">Al Khobar</span>
                            </div>
                        </div>

                        {/* Heritage Village */}
                        <div className="group rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all">
                            <div className="h-64 overflow-hidden">
                                <img src="/images/dest-dammam.png" alt="Heritage Village" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                            </div>
                            <div className="p-6 bg-white">
                                <h3 className="text-xl font-bold mb-2">Heritage Village</h3>
                                <p className="text-zinc-600 mb-4">Experience traditional Saudi architecture, history, and cuisine in one place.</p>
                                <span className="text-vermilion font-semibold text-sm uppercase tracking-wide">Dammam</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features List */}
            <section className="bg-zinc-50 py-24">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div className="order-2 lg:order-1">
                            <h2 className="text-3xl font-bold tracking-tight text-black mb-6">
                                Why Tour With Us?
                            </h2>
                            <div className="space-y-8">
                                <div className="flex gap-4">
                                    <div className="flex-shrink-0">
                                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-vermilion/10 text-vermilion">
                                            <Users className="h-6 w-6" />
                                        </div>
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold">Local Expert Drivers</h3>
                                        <p className="mt-2 text-zinc-600">Our drivers know the history and best photo spots, acting as your personal guide.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <div className="flex-shrink-0">
                                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-vermilion/10 text-vermilion">
                                            <Sun className="h-6 w-6" />
                                        </div>
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold">Flexible Itineraries</h3>
                                        <p className="mt-2 text-zinc-600">Stop whenever you want. Spend more time at places you love. It's your private tour.</p>
                                    </div>
                                </div>
                                <div className="flex gap-4">
                                    <div className="flex-shrink-0">
                                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-vermilion/10 text-vermilion">
                                            <Camera className="h-6 w-6" />
                                        </div>
                                    </div>
                                    <div>
                                        <h3 className="text-lg font-bold">Comfort & Style</h3>
                                        <p className="mt-2 text-zinc-600">Tour in modern, clean, air-conditioned vehicles. Perfect for the hot climate.</p>
                                    </div>
                                </div>
                            </div>
                            <div className="mt-10">
                                <a
                                    href="/contact-us"
                                    className="inline-block bg-white border-2 border-vermilion text-vermilion font-bold py-4 px-8 rounded-lg hover:bg-vermilion hover:text-white transition-all"
                                >
                                    Customize Your Tour
                                </a>
                            </div>
                        </div>
                        <div className="order-1 lg:order-2">
                            <img
                                src="/images/customer-jeff.png"
                                alt="Happy tourist"
                                className="rounded-2xl shadow-xl w-full object-cover aspect-[4/3]"
                            />
                        </div>
                    </div>
                </div>
            </section>

            <Contact />
            <Footer />
        </main>
    );
}
