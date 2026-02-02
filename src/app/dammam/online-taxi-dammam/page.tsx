import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function OnlineTaxiDammam() {
    return (
        <main className="min-h-screen bg-white">
            <Navbar />
            <div className="relative isolate pt-24 pb-12">
                <div className="bg-black py-24 sm:py-32">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">Online Taxi Dammam</h1>
                        <p className="mt-6 text-lg leading-8 text-zinc-300">
                            Professional and reliable online taxi services in Dammam.
                        </p>
                    </div>
                </div>
                <div className="mx-auto max-w-7xl px-6 lg:px-8 py-12">
                    <p className="text-lg text-zinc-600">Discover the best way to travel around Dammam with Noorha Transport.</p>
                </div>
            </div>
            <Footer />
        </main>
    );
}
