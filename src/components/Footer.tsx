import Link from "next/link";
import { Facebook, Instagram, Linkedin, Twitter } from "lucide-react";

const navigation = {
    services: [
        { name: "Airport Transfers", href: "/services/dammam-airport-taxi" },
        { name: "Bahrain Taxi", href: "/services/dammam-to-bahrain-taxi" },
        { name: "Private Driver", href: "/services/private-driver" },
        { name: "Pricing", href: "/pricing" },
        { name: "All Services", href: "/services" },
    ],
    company: [
        { name: "About Us", href: "/about-us" },
        { name: "For Agencies", href: "/travel-agencies" },
        { name: "Our Fleet", href: "/fleet" },
        { name: "Contact Us", href: "/contact-us" },
    ],
    support: [
        { name: "FAQ", href: "/faq" },
        { name: "Travel Guides", href: "/guides" },
        { name: "Privacy Policy", href: "/privacy-policy" },
        { name: "Terms & Conditions", href: "/terms-and-conditions" },
    ],
};

const socialLinks = [
    { name: "Facebook", href: "https://www.facebook.com/noorhatransport", icon: Facebook },
    { name: "Instagram", href: "https://www.instagram.com/noorhatransport", icon: Instagram },
    { name: "Twitter", href: "https://twitter.com/noorhatransport", icon: Twitter },
    { name: "LinkedIn", href: "https://www.linkedin.com/company/noorha-transport", icon: Linkedin },
];

export default function Footer() {
    return (
        <footer className="relative bg-white text-zinc-900 border-t border-zinc-200 overflow-hidden">
            {/* Background Image & Overlay */}
            <div className="absolute inset-0 z-0 opacity-40 pointer-events-none">
                <div className="absolute inset-0 bg-[url('/images/footer-bg-light.png')] bg-cover bg-center"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-white/80 via-white/50 to-transparent"></div>
            </div>

            <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-8 py-12 lg:py-16">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
                    {/* Logo & Social */}
                    <div className="col-span-2 md:col-span-1">
                        <Link href="/" className="flex items-center gap-2 mb-6">
                            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-vermilion text-white">
                                <svg
                                    xmlns="http://www.w3.org/2000/svg"
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    className="h-5 w-5"
                                >
                                    <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
                                    <path d="M15 18H9" />
                                    <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
                                    <circle cx="17" cy="18" r="2" />
                                    <circle cx="7" cy="18" r="2" />
                                </svg>
                            </div>
                            <span className="text-xl font-bold tracking-tight text-zinc-900">
                                Noorha<span className="text-vermilion">Transport</span>
                            </span>
                        </Link>
                        <p className="text-sm text-zinc-600 mb-6 max-w-xs">
                            Premium taxi services in Eastern Province. Reliable, comfortable, and always on time.
                        </p>

                        {/* Social Links */}
                        <div className="flex items-center gap-4">
                            {socialLinks.map((item) => (
                                <a
                                    key={item.name}
                                    href={item.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-zinc-400 hover:text-vermilion transition-colors"
                                >
                                    <span className="sr-only">{item.name}</span>
                                    <item.icon className="h-5 w-5" />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Services */}
                    <div>
                        <h3 className="text-sm font-semibold text-zinc-900 uppercase tracking-wider mb-4">
                            Services
                        </h3>
                        <ul className="space-y-3">
                            {navigation.services.map((item) => (
                                <li key={item.name}>
                                    <Link href={item.href} className="text-sm text-zinc-600 hover:text-vermilion transition-colors">
                                        {item.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Company */}
                    <div>
                        <h3 className="text-sm font-semibold text-zinc-900 uppercase tracking-wider mb-4">
                            Company
                        </h3>
                        <ul className="space-y-3">
                            {navigation.company.map((item) => (
                                <li key={item.name}>
                                    <Link href={item.href} className="text-sm text-zinc-600 hover:text-vermilion transition-colors">
                                        {item.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h3 className="text-sm font-semibold text-zinc-900 uppercase tracking-wider mb-4">
                            Support
                        </h3>
                        <ul className="space-y-3">
                            {navigation.support.map((item) => (
                                <li key={item.name}>
                                    <Link href={item.href} className="text-sm text-zinc-600 hover:text-vermilion transition-colors">
                                        {item.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Bottom */}
                <div className="mt-12 pt-8 border-t border-zinc-200 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-center text-sm text-zinc-500">
                        © 2026 Noorha Transport. All rights reserved.
                    </p>
                    <p className="text-center text-xs text-zinc-500">
                        Designed for best experience in Eastern Province
                    </p>
                </div>
            </div>
        </footer>
    );
}
