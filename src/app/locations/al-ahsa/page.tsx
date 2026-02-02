import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { ArrowRight, MapPin, Shield, Clock } from "lucide-react";

export const metadata = {
    title: "Taxi Service in Al Ahsa (Hofuf) | Noorha Transport",
    description: "Book reliable taxi service in Al Ahsa and Hofuf. Airport transfers to Dammam & Bahrain, and intercity rides. Professional drivers & premium cars.",
};

export default function AlAhsaLocation() {
    return (
        <main className="min-h-screen bg-white">
            <Navbar />
            {/* Hero Section */}
            <div className="relative isolate pt-24 pb-12 bg-white min-h-[60vh] flex items-center border-b border-zinc-200">
                <div className="absolute inset-0 -z-10 h-full w-full overflow-hidden">
                    <div className="absolute inset-0 bg-white/70 z-10" />
                    <img
                        src="https://images.unsplash.com/photo-1548013146-72479768bada?q=80&w=2076&auto=format&fit=crop"
                        alt="Al Ahsa Oasis"
                        className="h-full w-full object-cover"
                    />
                </div>
                <div className="relative z-20 mx-auto max-w-7xl px-6 lg:px-8 text-center pt-20">
                    <h1 className="text-4xl font-bold tracking-tight text-zinc-900 sm:text-6xl mb-6">
                        Premium Transport in <span className="text-vermilion">Al Ahsa</span>
                    </h1>
                    <p className="mt-4 text-xl text-zinc-600 max-w-2xl mx-auto">
                        Serving Hofuf, Mubarraz, and surrounding areas. Experience reliable luxury transport for your local and intercity needs.
                    </p>
                    <div className="mt-10 flex justify-center gap-4">
                        <Link href="/?from=Al Ahsa" className="rounded-full bg-vermilion px-8 py-3 text-base font-bold text-white shadow-lg hover:bg-[#e64500] transition-all">
                            Book Your Ride
                        </Link>
                    </div>
                </div>
            </div>

            {/* Features */}
            <div className="py-24 sm:py-32">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="mx-auto max-w-2xl text-center">
                        <h2 className="text-3xl font-bold tracking-tight text-black sm:text-4xl">Why Choose Us in Al Ahsa?</h2>
                        <p className="mt-6 text-lg leading-8 text-zinc-600">
                            Connecting the Eastern Province's largest oasis to the rest of the Kingdom.
                        </p>
                    </div>
                    <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
                        <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
                            <div className="flex flex-col">
                                <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-black">
                                    <Shield className="h-5 w-5 flex-none text-vermilion" aria-hidden="true" />
                                    Airport Connect
                                </dt>
                                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-zinc-600">
                                    <p className="flex-auto">Reliable transfers to Al Ahsa International Airport (HOF) and King Fahd International Airport (DMM).</p>
                                </dd>
                            </div>
                            <div className="flex flex-col">
                                <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-black">
                                    <MapPin className="h-5 w-5 flex-none text-vermilion" aria-hidden="true" />
                                    Tourist & Resident Friendly
                                </dt>
                                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-zinc-600">
                                    <p className="flex-auto">Whether visiting Al Qara Hill or commuting from Hofuf, we know the routes perfectly.</p>
                                </dd>
                            </div>
                            <div className="flex flex-col">
                                <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-black">
                                    <Clock className="h-5 w-5 flex-none text-vermilion" aria-hidden="true" />
                                    Long Distance Experts
                                </dt>
                                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-zinc-600">
                                    <p className="flex-auto">Specialized in comfortable long-distance rides to Dammam, Bahrain, and Riyadh.</p>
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
                        <h2 className="text-3xl font-bold tracking-tight text-black sm:text-4xl">Popular Routes from Al Ahsa</h2>
                    </div>
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                        <Link href="/?from=Al Ahsa&to=Bahrain" className="group relative overflow-hidden rounded-2xl bg-white p-6 shadow-sm ring-1 ring-zinc-900/5 transition-all hover:shadow-md hover:ring-vermilion/20">
                            <div className="flex items-center justify-between">
                                <h3 className="text-lg font-bold text-black group-hover:text-vermilion transition-colors">Al Ahsa to Bahrain</h3>
                                <ArrowRight className="h-5 w-5 text-zinc-400 group-hover:text-vermilion" />
                            </div>
                            <p className="mt-2 text-sm text-zinc-500">Direct convenient taxi service to Bahrain & Manama.</p>
                        </Link>
                        <Link href="/?from=Al Ahsa&to=Dammam Airport" className="group relative overflow-hidden rounded-2xl bg-white p-6 shadow-sm ring-1 ring-zinc-900/5 transition-all hover:shadow-md hover:ring-vermilion/20">
                            <div className="flex items-center justify-between">
                                <h3 className="text-lg font-bold text-black group-hover:text-vermilion transition-colors">Al Ahsa to Dammam Airport</h3>
                                <ArrowRight className="h-5 w-5 text-zinc-400 group-hover:text-vermilion" />
                            </div>
                            <p className="mt-2 text-sm text-zinc-500">Reliable airport drop-off service to KFIA (DMM).</p>
                        </Link>
                        <Link href="/?from=Al Ahsa&to=Riyadh" className="group relative overflow-hidden rounded-2xl bg-white p-6 shadow-sm ring-1 ring-zinc-900/5 transition-all hover:shadow-md hover:ring-vermilion/20">
                            <div className="flex items-center justify-between">
                                <h3 className="text-lg font-bold text-black group-hover:text-vermilion transition-colors">Al Ahsa to Riyadh</h3>
                                <ArrowRight className="h-5 w-5 text-zinc-400 group-hover:text-vermilion" />
                            </div>
                            <p className="mt-2 text-sm text-zinc-500">Smooth travel to the Capital city.</p>
                        </Link>
                    </div>
                </div>
            </div>

            <Footer />
        </main>
    );
}
