import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { ArrowRight, Calendar, MapPin, ChevronDown } from "lucide-react";

export const metadata = {
    title: "Eastern Province Travel Guides | Noorha Transport",
    description: "Expert travel advice for Dammam, Khobar, Jubail, and Bahrain. Read our guides on border crossings, airport transfers, and local hidden gems.",
};

const featuredGuides = [
    {
        id: 1,
        title: "The Ultimate Guide to Crossing the King Fahd Causeway",
        excerpt: "Everything you need to know about driving from Saudi Arabia to Bahrain: Documents, insurance, peak times, and VIP lanes.",
        image: "https://images.unsplash.com/photo-1577717473375-f39b2cd64746?q=80&w=2070&auto=format&fit=crop",
        category: "Cross Border",
        date: "Jan 12, 2026",
        slug: "causeway-crossing-guide",
        size: "large"
    },
    {
        id: 2,
        title: "Where to Park at King Fahd International Airport (Dammam)",
        excerpt: "A complete breakdown of short-term, long-term, and VIP parking options at KFIA.",
        image: "https://images.unsplash.com/photo-1436491865332-7a61a109cc05?q=80&w=2074&auto=format&fit=crop",
        category: "Airport Tips",
        date: "Jan 10, 2026",
        slug: "dammam-airport-parking",
        size: "tall"
    }
];

const guides = [
    {
        id: 3,
        title: "Dammam to Riyadh: Road Trip vs. Taxi",
        excerpt: "Comparing the pros and cons of driving yourself versus booking a professional chauffeur service for the 4-hour desert journey.",
        image: "https://images.unsplash.com/photo-1516483638261-f4dbaf036963?q=80&w=2666&auto=format&fit=crop",
        category: "Intercity Travel",
        date: "Jan 08, 2026",
        slug: "dammam-riyadh-travel-options"
    }
];

export default function GuidesPage() {
    return (
        <main className="min-h-screen bg-zinc-50">
            <Navbar />

            {/* Hero Section */}
            <div className="relative isolate pt-32 pb-20 sm:pt-40 sm:pb-24 bg-zinc-50 min-h-[50vh] flex flex-col justify-center border-b border-zinc-200">
                <div className="absolute inset-0 -z-10 h-full w-full overflow-hidden">
                    <div className="absolute inset-0 bg-white/70 z-10" />
                    <img
                        src="https://images.unsplash.com/photo-1516483638261-f4dbaf036963?q=80&w=2666&auto=format&fit=crop"
                        alt="Travel Guides Background"
                        className="h-full w-full object-cover"
                    />
                </div>
                <div className="relative z-20 mx-auto max-w-7xl px-6 lg:px-8 pt-20">
                    <h1 className="text-4xl font-bold tracking-tight text-zinc-900 sm:text-6xl mb-4">
                        Travel Guides
                    </h1>
                    <p className="mt-4 text-xl text-zinc-600 max-w-2xl">
                        Travel Tips, Company News, Products and Recommendations for your next spiritual adventure!
                    </p>

                    {/* Filter Dropdown */}
                    <div className="mt-10 relative max-w-xs">
                        <button className="flex items-center justify-between w-full bg-white text-zinc-900 px-6 py-4 rounded-lg font-semibold shadow-sm ring-1 ring-zinc-200 hover:bg-zinc-50 transition-colors">
                            <span>Eastern Province</span>
                            <ChevronDown className="h-5 w-5 text-zinc-400" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Content Section */}
            <div className="mx-auto max-w-7xl px-6 lg:px-8 mt-12 relative z-30 pb-24">

                {/* Featured Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
                    {/* Large Featured Item */}
                    <Link href={`/guides/${featuredGuides[0].slug}`} className="lg:col-span-2 group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-zinc-200 hover:shadow-lg transition-all duration-300">
                        <div className="relative h-[300px] lg:h-[400px] overflow-hidden">
                            <img
                                src={featuredGuides[0].image}
                                alt={featuredGuides[0].title}
                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            <div className="absolute top-4 left-4">
                                <span className="inline-block px-3 py-1 bg-vermilion text-white text-xs font-bold rounded-full shadow-md">
                                    {featuredGuides[0].category}
                                </span>
                            </div>
                        </div>
                        <div className="p-8 flex flex-col justify-center flex-1">
                            <h2 className="text-2xl lg:text-4xl font-bold text-zinc-900 mb-4 leading-tight group-hover:text-vermilion transition-colors">
                                {featuredGuides[0].title}
                            </h2>
                            <p className="text-zinc-600 text-lg max-w-2xl mb-4">
                                {featuredGuides[0].excerpt}
                            </p>
                            <span className="text-sm text-zinc-400 font-medium">{featuredGuides[0].date}</span>
                        </div>
                    </Link>

                    {/* Tall Featured Item */}
                    <Link href={`/guides/${featuredGuides[1].slug}`} className="lg:col-span-1 group flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-zinc-200 hover:shadow-lg transition-all duration-300">
                        <div className="relative h-[250px] lg:h-[300px] overflow-hidden">
                            <img
                                src={featuredGuides[1].image}
                                alt={featuredGuides[1].title}
                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                            <div className="absolute top-4 left-4">
                                <span className="inline-block px-3 py-1 bg-white/90 backdrop-blur-sm text-zinc-900 text-xs font-bold rounded-full shadow-md">
                                    {featuredGuides[1].category}
                                </span>
                            </div>
                        </div>
                        <div className="p-8 flex flex-col justify-center flex-1">
                            <h2 className="text-2xl font-bold text-zinc-900 mb-4 leading-tight group-hover:text-vermilion transition-colors">
                                {featuredGuides[1].title}
                            </h2>
                            <p className="text-zinc-600 text-sm line-clamp-3 mb-4">
                                {featuredGuides[1].excerpt}
                            </p>
                            <span className="text-sm text-zinc-400 font-medium">{featuredGuides[1].date}</span>
                        </div>
                    </Link>
                </div>

                {/* Standard Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {guides.map((guide) => (
                        <Link key={guide.id} href={`/guides/${guide.slug}`} className="group flex flex-col bg-white rounded-xl shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden border border-zinc-100">
                            <div className="relative h-48 overflow-hidden">
                                <img
                                    src={guide.image}
                                    alt={guide.title}
                                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                />
                                <div className="absolute top-4 left-4">
                                    <span className="inline-block px-3 py-1 bg-white/90 backdrop-blur-sm text-black text-xs font-bold rounded-full shadow-sm">
                                        {guide.category}
                                    </span>
                                </div>
                            </div>
                            <div className="flex flex-1 flex-col p-6">
                                <div className="flex items-center gap-2 text-xs text-zinc-500 mb-3">
                                    <Calendar className="h-3 w-3" />
                                    <span>{guide.date}</span>
                                </div>
                                <h3 className="text-xl font-bold text-zinc-900 group-hover:text-vermilion transition-colors mb-3 line-clamp-2">
                                    {guide.title}
                                </h3>
                                <p className="text-zinc-600 text-sm line-clamp-3 mb-4 flex-1">
                                    {guide.excerpt}
                                </p>
                                <div className="flex items-center text-sm font-semibold text-vermilion mt-auto">
                                    Read Guide <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                                </div>
                            </div>
                        </Link>
                    ))}
                </div>

                {/* Load More Button */}
                <div className="mt-16 text-center">
                    <button className="px-8 py-3 bg-white border border-zinc-200 text-zinc-900 font-semibold rounded-full hover:bg-zinc-50 hover:border-zinc-300 transition-colors shadow-sm">
                        Load more guides
                    </button>
                </div>
            </div>

            <Footer />
        </main>
    );
}
