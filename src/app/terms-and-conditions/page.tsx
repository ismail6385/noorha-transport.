import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata = {
    title: "Terms & Conditions | Noorha Transport",
    description: "Terms and conditions for booking and using Noorha Transport services."
};

export default function TermsConditions() {
    return (
        <main className="min-h-screen bg-white">
            <Navbar />
            <div className="relative isolate pt-24 pb-12">
                <div className="mx-auto max-w-7xl px-6 lg:px-8 mt-4 mb-8">
                    <Breadcrumbs items={[{ label: "Terms & Conditions" }]} />
                </div>

                <div className="bg-zinc-50 py-24 sm:py-32 border-b border-zinc-200">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <h1 className="text-4xl font-bold tracking-tight text-zinc-900 sm:text-6xl">Terms & Conditions</h1>
                        <p className="mt-6 text-lg leading-8 text-zinc-600">
                            Guidelines for a smooth and safe journey.
                        </p>
                    </div>
                </div>

                <div className="mx-auto max-w-7xl px-6 lg:px-8 py-16">
                    <div className="prose prose-lg text-zinc-600 max-w-none">
                        <p className="lead text-xl text-black font-semibold mb-8">
                            By booking a service with Noorha Transport, you agree to the following terms and conditions. Please read them carefully.
                        </p>

                        <h3 className="text-2xl font-bold text-black mt-8 mb-4">1. Booking & Confirmation</h3>
                        <ul className="list-disc pl-6 space-y-2 mt-4 mb-8">
                            <li>Bookings made online or via WhatsApp are subject to availability and confirmation by our team.</li>
                            <li>A booking is considered confirmed only when you receive a confirmation message or email from us.</li>
                            <li>We reserve the right to cancel any booking due to unforeseen circumstances, in which case a full refund (if paid) will be issued.</li>
                        </ul>

                        <h3 className="text-2xl font-bold text-black mt-8 mb-4">2. Payment Policy</h3>
                        <ul className="list-disc pl-6 space-y-2 mt-4 mb-8">
                            <li>Payments can be made in cash to the driver or via online payment methods if available.</li>
                            <li>Prices quoted are final for the specified route and vehicle. Extra stops or diversions may incur additional charges.</li>
                            <li>Toll fees (e.g., Bahrain Causeway) are generally not included unless specified.</li>
                        </ul>

                        <h3 className="text-2xl font-bold text-black mt-8 mb-4">3. Cancellation & Refunds</h3>
                        <ul className="list-disc pl-6 space-y-2 mt-4 mb-8">
                            <li>Cancellations made more than 24 hours before the pickup time are free of charge.</li>
                            <li>Cancellations made within 24 hours may be subject to a cancellation fee of up to 50% of the trip cost.</li>
                            <li>No-shows will be charged the full amount.</li>
                        </ul>

                        <h3 className="text-2xl font-bold text-black mt-8 mb-4">4. Passenger Conduct</h3>
                        <ul className="list-disc pl-6 space-y-2 mt-4 mb-8">
                            <li>Smoking is strictly prohibited in our vehicles.</li>
                            <li>Passengers are responsible for their personal belongings. Noorha Transport is not liable for lost items.</li>
                            <li>Any damage caused to the vehicle by a passenger will be charged to the passenger.</li>
                        </ul>

                        <h3 className="text-2xl font-bold text-black mt-8 mb-4">5. Waiting Time</h3>
                        <p>
                            For airport pickups, we offer a complimentary waiting time of 60 minutes after the flight lands. For other pickups, a complimentary 15-minute waiting time applies. Additional waiting time will be charged at SR 50 per hour.
                        </p>
                    </div>
                </div>
            </div>
            <Footer />
        </main>
    );
}
