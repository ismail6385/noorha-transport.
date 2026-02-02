import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export default function OnlineTaxiServiceInSaudiArabia() {
    return (
        <main className="min-h-screen bg-white">
            <Navbar />
            <div className="relative isolate pt-24 pb-12">
                <div className="bg-black py-24 sm:py-32">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <h1 className="text-4xl font-bold tracking-tight text-white sm:text-6xl">Online Taxi Service in Saudi Arabia</h1>
                        <p className="mt-6 text-lg leading-8 text-zinc-300">
                            Connecting cities across the Kingdom with premium transport.
                        </p>
                    </div>
                </div>
                <div className="mx-auto max-w-7xl px-6 lg:px-8 py-12">
                    <p className="text-lg text-zinc-600">Reliable intercity and local travel solutions across Saudi Arabia.</p>
                </div>
            </div>
            <Footer />
        </main>
    );
}
