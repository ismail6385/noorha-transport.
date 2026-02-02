import Link from "next/link";
import { ArrowLeft, Home } from "lucide-react";

export default function NotFound() {
    return (
        <main className="min-h-screen flex flex-col items-center justify-center bg-zinc-50 px-6 text-center">
            <div className="bg-white p-8 sm:p-12 rounded-3xl shadow-xl border border-zinc-100 max-w-lg w-full">
                <div className="text-vermilion font-black text-8xl sm:text-9xl mb-4">404</div>
                <h1 className="text-3xl font-bold text-zinc-900 mb-4">Page Not Found</h1>
                <p className="text-zinc-500 mb-8 text-lg">
                    Oops! The page you are looking for doesn't exist or has been moved. Let's get you back on the road.
                </p>

                <div className="space-y-4">
                    <Link
                        href="/"
                        className="flex items-center justify-center gap-2 w-full bg-black text-white py-4 rounded-xl font-bold hover:bg-zinc-800 transition-colors"
                    >
                        <Home className="w-5 h-5" />
                        Go to Homepage
                    </Link>
                    <Link
                        href="/book"
                        className="flex items-center justify-center gap-2 w-full bg-vermilion/10 text-vermilion py-4 rounded-xl font-bold hover:bg-vermilion/20 transition-colors"
                    >
                        <ArrowLeft className="w-5 h-5" />
                        Book a Ride
                    </Link>
                </div>
            </div>

            <div className="mt-12 text-zinc-400 text-sm">
                &copy; {new Date().getFullYear()} Noorha Transport. All rights reserved.
            </div>
        </main>
    );
}
