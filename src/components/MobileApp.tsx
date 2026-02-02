import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function MobileApp() {
    return (
        <section className="relative overflow-hidden bg-zinc-50 py-24 sm:py-32">
            {/* Background Patterns */}
            <div className="absolute inset-0 opacity-[0.03]">
                <svg className="h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                    <path d="M0 100 C 20 0 50 0 100 100 Z" fill="black" />
                </svg>
            </div>

            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 sm:gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-2 lg:items-center">
                    {/* Text Content */}
                    <div className="lg:pr-8">
                        <div className="lg:max-w-lg">
                            <h2 className="text-base font-semibold leading-7 text-vermilion">Mobile App</h2>
                            <p className="mt-2 text-3xl font-bold tracking-tight text-black sm:text-4xl">
                                Global Travel in Your Pocket
                            </p>
                            <p className="mt-6 text-lg leading-8 text-zinc-600">
                                Book rides, track your driver, and manage your payments all from our easy-to-use mobile app. Available for iOS and Android.
                            </p>
                            <div className="mt-10 flex items-center gap-x-6">
                                <a href="#" className="flex items-center justify-center rounded-lg bg-zinc-900 px-4 py-2.5 text-white shadow-sm hover:bg-black transition-colors">
                                    <svg className="mr-2 h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.74 1.18 0 2.21-.93 3.69-.74 2.47.34 3.44 1.39 3.96 2.12-3.18 1.95-2.6 6.3 0 7.63-.59 1.76-1.46 3.53-2.73 4.96v.01zM12.02 5.09c.81-1.04 1.34-2.4 1.18-3.7-.06 0-.12.01-.19.01-1.39.06-2.92.93-3.69 1.95-.91 1.05-1.52 2.66-1.12 3.79 1.48.11 2.94-.95 3.82-2.05z" />
                                    </svg>
                                    <div className="text-left">
                                        <div className="text-[10px] leading-none">Download on the</div>
                                        <div className="text-sm font-semibold leading-tight">App Store</div>
                                    </div>
                                </a>
                                <a href="#" className="flex items-center justify-center rounded-lg bg-zinc-900 px-4 py-2.5 text-white shadow-sm hover:bg-black transition-colors">
                                    <svg className="mr-2 h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M3.609 1.814L13.792 12 3.61 22.186a.913.913 0 01-1.545-.595V2.408a.916.916 0 011.544-.594zm6.756 3.102l7.106 4.103-3.328 3.328-3.778-7.43zM14.07 12.279l3.444 3.445 4.305-2.486a.604.604 0 00.315-.521.606.606 0 00-.315-.523l-7.749-4.475v4.56zm-3.705 3.987l3.778 7.42-7.106-4.102 3.328-3.318z" />
                                    </svg>
                                    <div className="text-left">
                                        <div className="text-[10px] leading-none">GET IT ON</div>
                                        <div className="text-sm font-semibold leading-tight">Google Play</div>
                                    </div>
                                </a>
                            </div>
                        </div>
                    </div>

                    {/* Phone Mockup Image */}
                    <div className="relative mt-16 h-80 lg:mt-0">
                        <div className="absolute left-1/2 top-0 w-[300px] -translate-x-1/2 rounded-[2.5rem] bg-zinc-900 p-2 ring-1 ring-zinc-200 lg:left-0 lg:top-1/2 lg:-translate-y-1/2">
                            <div className="aspect-[9/19] rounded-[2rem] overflow-hidden bg-white">
                                <img
                                    src="https://images.unsplash.com/photo-1512428559087-560fa5ce7829?q=80&w=987&auto=format&fit=crop"
                                    alt="Mobile App"
                                    className="h-full w-full object-cover"
                                />
                                {/* Fake UI Overlay */}
                                <div className="absolute bottom-0 inset-x-0 h-1/3 flex items-end justify-center p-6">
                                    <button className="w-full rounded-full bg-vermilion py-3 text-sm font-bold text-white shadow-lg">Confirm Ride</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
