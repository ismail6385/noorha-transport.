import { Smartphone, MapPin, Car, CheckCircle } from "lucide-react";

const steps = [
    {
        name: "Book via App or Web",
        description: "Choose your ride, set your location, and get an instant quote in seconds.",
        icon: Smartphone,
    },
    {
        name: "Get Matched",
        description: "We'll assign a top-rated driver nearby to pick you up on time.",
        icon: CheckCircle,
    },
    {
        name: "Enjoy the Ride",
        description: "Sit back and relax in our clean, comfortable vehicles with free Wi-Fi.",
        icon: Car,
    },
    {
        name: "Arrive Safely",
        description: "Reach your destination safely. Cashless payment options available.",
        icon: MapPin,
    },
];

export default function HowItWorks() {
    return (
        <section className="bg-white py-24 sm:py-32 dark:bg-zinc-900">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl text-center">
                    <h2 className="text-base font-semibold leading-7 text-blue-600">Simple Process</h2>
                    <p className="mt-2 text-3xl font-bold tracking-tight text-zinc-900 dark:text-white sm:text-4xl">
                        Just sit back and enjoy your ride
                    </p>
                    <p className="mt-6 text-lg leading-8 text-zinc-600 dark:text-zinc-400">
                        We've simplified the travel experience so you can focus on what matters.
                    </p>
                </div>

                <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
                    <div className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-4">
                        {steps.map((step, index) => (
                            <div key={step.name} className="flex flex-col items-center text-center">
                                <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-blue-50 dark:bg-blue-900/20">
                                    <step.icon className="h-8 w-8 text-blue-600" aria-hidden="true" />
                                </div>
                                <div className="relative flex flex-col items-center">
                                    {/* Connector line for desktop */}
                                    {index !== steps.length - 1 && (
                                        <div className="hidden lg:block absolute top-8 left-[60%] w-[180%] h-[2px] bg-zinc-200 dark:bg-zinc-800 -z-10" />
                                    )}
                                    <h3 className="text-lg font-semibold leading-8 text-zinc-900 dark:text-white">
                                        {step.name}
                                    </h3>
                                    <p className="mt-2 text-base leading-7 text-zinc-600 dark:text-zinc-400">
                                        {step.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
