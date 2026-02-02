import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { ArrowLeft, Calendar, User, Tag, Clock, FileText, Shield, AlertTriangle } from "lucide-react";

export const metadata = {
    title: "King Fahd Causeway Crossing Guide 2026 | Noorha Transport",
    description: "Complete guide to driving from Saudi Arabia to Bahrain. Required documents, insurance, peak times to avoid, and VIP lane information.",
};

export default function CausewayGuidePage() {
    return (
        <main className="min-h-screen bg-white">
            <Navbar />

            {/* Article Header */}
            <div className="pt-32 pb-12 bg-zinc-50 border-b border-zinc-200">
                <div className="mx-auto max-w-3xl px-6 lg:px-8">
                    <Link href="/guides" className="inline-flex items-center text-sm text-zinc-500 hover:text-vermilion mb-8 transition-colors">
                        <ArrowLeft className="h-4 w-4 mr-1" />
                        Back to Guides
                    </Link>
                    <div className="flex items-center gap-4 text-xs font-semibold uppercase tracking-wider text-vermilion mb-4">
                        <span className="bg-red-50 px-3 py-1 rounded-full">Cross Border</span>
                        <span className="text-zinc-400 flex items-center gap-1"><Clock className="h-3 w-3" /> 5 min read</span>
                    </div>
                    <h1 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-5xl mb-6">
                        The Ultimate Guide to Crossing the King Fahd Causeway
                    </h1>
                    <div className="flex items-center gap-4 text-sm text-zinc-500 pb-4">
                        <div className="flex items-center gap-2">
                            <User className="h-4 w-4" />
                            <span>Noorha Team</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Calendar className="h-4 w-4" />
                            <span>Jan 12, 2026</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Article Content */}
            <article className="mx-auto max-w-3xl px-6 lg:px-8 py-16">
                <div className="prose prose-lg prose-red max-w-none text-zinc-600">
                    <p className="lead text-xl text-zinc-900 font-medium mb-8">
                        The King Fahd Causeway is the lifeline connecting the Eastern Province of Saudi Arabia to the island nation of Bahrain. Whether you're traveling for business in Manama or a weekend getaway, crossing the border can be smooth if you are prepared.
                    </p>

                    <div className="my-10 rounded-2xl overflow-hidden aspect-video relative">
                        <img
                            src="https://images.unsplash.com/photo-1577717473375-f39b2cd64746?q=80&w=2070&auto=format&fit=crop"
                            alt="King Fahd Causeway"
                            className="object-cover w-full h-full"
                        />
                    </div>

                    <h2 className="text-2xl font-bold text-black mt-12 mb-6 flex items-center gap-3">
                        <FileText className="h-6 w-6 text-vermilion" />
                        1. Required Documents
                    </h2>
                    <p>
                        Before you even leave your house in Dammam or Khobar, ensure you have the following documents readily available. Missing any one of these will result in being turned back at the border.
                    </p>
                    <ul className="list-disc pl-6 space-y-2 my-6">
                        <li><strong>Passport or National ID:</strong> GCC nationals can use their National ID cards. Expatriates must have a valid passport with a valid exit/re-entry visa.</li>
                        <li><strong>Vehicle Registration (Istimara):</strong> Must be valid.</li>
                        <li><strong>Authorization (Tamweel):</strong> If you are financing your car or driving a company car, you strictly need an authorization letter to drive the vehicle outside KSA.</li>
                    </ul>

                    <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 my-8 rounded-r-lg">
                        <h4 className="flex items-center gap-2 font-bold text-yellow-800 mb-2">
                            <AlertTriangle className="h-5 w-5" /> Important Note for Expats
                        </h4>
                        <p className="text-yellow-700 text-sm m-0">
                            Ensure your Iqama is valid. If you are on a business visit visa, check if your visa type allows multiple entries to KSA before leaving for Bahrain.
                        </p>
                    </div>

                    <h2 className="text-2xl font-bold text-black mt-12 mb-6 flex items-center gap-3">
                        <Shield className="h-6 w-6 text-vermilion" />
                        2. Vehicle Insurance
                    </h2>
                    <p>
                        Saudi insurance does not cover you in Bahrain. You must purchase Bahraini insurance.
                    </p>
                    <p>
                        <strong>Pro Tip:</strong> Buy it online beforehand via the <em>United Insurance Causeway</em> website or app to skip the insurance cabins at the border, which can save you 15-20 minutes during peak times.
                    </p>

                    <h2 className="text-2xl font-bold text-black mt-12 mb-6 flex items-center gap-3">
                        <Clock className="h-6 w-6 text-vermilion" />
                        3. Peak Times to Avoid
                    </h2>
                    <p>
                        The causeway handles thousands of cars daily. To avoid 3-4 hour waiting times, try to avoid:
                    </p>
                    <ul className="list-disc pl-6 space-y-2 my-6">
                        <li><strong>Thursday Nights (5 PM - 10 PM):</strong> The weekend rush to Bahrain.</li>
                        <li><strong>Saturday Nights (4 PM - 10 PM):</strong> The rush returning to Saudi Arabia.</li>
                        <li><strong>Public Holidays:</strong> Eid and National Days are notoriously crowded.</li>
                    </ul>

                    <h2 className="text-2xl font-bold text-black mt-12 mb-6">
                        Why Choose a Chauffeur Service?
                    </h2>
                    <p>
                        Driving yourself involves handling insurance, long queues, and the stress of traffic. By booking with <strong>Noorha Transport</strong>, you get:
                    </p>
                    <ul className="list-disc pl-6 space-y-2 my-6">
                        <li>Door-to-door service from your home in Dammam/Khobar/Jubail to your hotel in Bahrain.</li>
                        <li>Experienced drivers who know the fastest lanes.</li>
                        <li>Relax in the back seat while we handle the customs paperwork.</li>
                    </ul>

                    <div className="mt-12 p-8 bg-zinc-900 rounded-2xl text-center text-white">
                        <h3 className="text-2xl font-bold mb-4">Planning a trip to Bahrain?</h3>
                        <p className="text-zinc-300 mb-8">Skip the hassle and ride in comfort with our premium fleet.</p>
                        <Link href="/services/dammam-to-bahrain-taxi" className="inline-block bg-vermilion text-white font-bold py-3 px-8 rounded-full hover:bg-red-600 transition-colors">
                            Book Your Ride Now
                        </Link>
                    </div>
                </div>
            </article>

            <Footer />
        </main>
    );
}
