import Link from "next/link";
import { Phone } from "lucide-react";

export default function Contact() {
    return (
        <section className="bg-gradient-vermilion py-16 sm:py-20">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
                    <div className="text-center lg:text-left">
                        <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                            Airport transportation guide
                        </h2>
                        <p className="mt-4 text-lg text-white/90 max-w-2xl">
                            Everything you need to know about getting to and from airports in Saudi Arabia. Pre-book your transfer for a stress-free journey.
                        </p>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4">
                        <Link
                            href="/book"
                            className="inline-flex items-center justify-center rounded-lg bg-white px-8 py-4 text-base font-bold text-vermilion shadow-lg hover:bg-zinc-100 transition-all"
                        >
                            Book Your Transfer
                        </Link>
                        <a
                            href="https://wa.me/966562471583"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center justify-center gap-2 rounded-lg border-2 border-white px-8 py-4 text-base font-bold text-white hover:bg-white/10 transition-all"
                        >
                            <Phone className="h-5 w-5" />
                            Contact Us
                        </a>
                    </div>
                </div>
            </div>
        </section>
    );
}
