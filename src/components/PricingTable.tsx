"use client";

import { useState } from "react";
import { Search } from "lucide-react";

interface Rate {
    destination: string;
    price: number;
    formattedPrice: string;
}

const rates: Rate[] = [
    { destination: "Local City Trip (within 50 KM distance)", price: 85, formattedPrice: "85" },
    { destination: "Trip to Airport (Dammam)", price: 180, formattedPrice: "180" },
    { destination: "Trip to Dammam Sea Port", price: 120, formattedPrice: "120" },
    { destination: "Trip to Airport (Hassa/Hofuf)", price: 350, formattedPrice: "350" },
    { destination: "Trip to Abo Ali Island", price: 350, formattedPrice: "350" },
    { destination: "Trip to Abu Hadriya", price: 380, formattedPrice: "380" },
    { destination: "Trip to Abqaiq", price: 200, formattedPrice: "200" },
    { destination: "Trip to Aindar", price: 350, formattedPrice: "350" },
    { destination: "Trip to Bahrain", price: 450, formattedPrice: "450" },
    { destination: "Trip to Barri", price: 350, formattedPrice: "350" },
    { destination: "Trip to Duba", price: 3500, formattedPrice: "3,500" },
    { destination: "Trip to Fadhli", price: 300, formattedPrice: "300" },
    { destination: "Trip to Gazal", price: 800, formattedPrice: "800" },
    { destination: "Trip to Haradh", price: 700, formattedPrice: "700" },
    { destination: "Trip to Hafer Albaten", price: 900, formattedPrice: "900" },
    { destination: "Trip to Nariya", price: 550, formattedPrice: "550" },
    { destination: "Trip to Hawiyah", price: 550, formattedPrice: "550" },
    { destination: "Trip to Hawtah", price: 1000, formattedPrice: "1,000" },
    { destination: "Trip to Harmaliyah", price: 600, formattedPrice: "600" },
    { destination: "Trip to Jeddah", price: 2500, formattedPrice: "2,500" },
    { destination: "Trip to Jubail", price: 300, formattedPrice: "300" },
    { destination: "Trip to Khafji", price: 600, formattedPrice: "600" },
    { destination: "Trip to Al Kharj", price: 900, formattedPrice: "900" },
    { destination: "Trip to Khurais", price: 650, formattedPrice: "650" },
    { destination: "Trip to Karsaniya", price: 380, formattedPrice: "380" },
    { destination: "Trip to Madrik", price: 800, formattedPrice: "800" },
    { destination: "Trip to Manifah", price: 450, formattedPrice: "450" },
    { destination: "Trip to Najan", price: 750, formattedPrice: "750" },
    { destination: "Trip to Naym", price: 1200, formattedPrice: "1,200" },
    { destination: "Trip to Qatif", price: 150, formattedPrice: "150" },
    { destination: "Trip to Ras Tanura", price: 200, formattedPrice: "200" },
    { destination: "Trip to Riyadh", price: 900, formattedPrice: "900" },
    { destination: "Trip to Safaniya", price: 500, formattedPrice: "500" },
    { destination: "Trip to Salwa", price: 550, formattedPrice: "550" },
    { destination: "Trip to Shedgum", price: 300, formattedPrice: "300" },
    { destination: "Trip to Shaybah 1", price: 1500, formattedPrice: "1,500" },
    { destination: "Trip to Shaybah 2", price: 2400, formattedPrice: "2,400" },
    { destination: "Trip to Tanajib", price: 500, formattedPrice: "500" },
    { destination: "Trip to Tinat", price: 750, formattedPrice: "750" },
    { destination: "Trip to Turaif / Skaka / Jalamed", price: 2600, formattedPrice: "2,600" },
    { destination: "Trip to Uthmaniyah", price: 400, formattedPrice: "400" },
    { destination: "Trip to Udhaliyah", price: 400, formattedPrice: "400" },
    { destination: "Trip to Yanbu", price: 3000, formattedPrice: "3,000" },
    { destination: "Trip to Jizan", price: 3000, formattedPrice: "3,000" },
    { destination: "Trip to Najran", price: 2800, formattedPrice: "2,800" },
    // Extras
    { destination: "Additional Driver (If Required) (Per Day)", price: 300, formattedPrice: "300" },
    { destination: "Waiting Charges (Per Hour)", price: 35, formattedPrice: "35" },
];

export default function PricingTable() {
    const [searchTerm, setSearchTerm] = useState("");

    const filteredRates = rates.filter((rate) =>
        rate.destination.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <section className="bg-white py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl text-center mb-16">
                    <h2 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
                        Transparent Pricing
                    </h2>
                    <p className="mt-4 text-lg text-zinc-600">
                        Official rates for on-call trips from Dammam/Khobar (Economy SUV). No hidden fees.
                    </p>
                </div>

                {/* Search Bar */}
                <div className="mx-auto max-w-lg mb-10 relative">
                    <div className="relative rounded-md shadow-sm">
                        <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                            <Search className="h-5 w-5 text-zinc-400" aria-hidden="true" />
                        </div>
                        <input
                            type="text"
                            className="block w-full rounded-full border-0 py-4 pl-10 pr-4 text-zinc-900 ring-1 ring-inset ring-zinc-300 placeholder:text-zinc-400 focus:ring-2 focus:ring-inset focus:ring-vermilion sm:text-sm sm:leading-6"
                            placeholder="Search your destination..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                {/* Table */}
                <div className="flow-root mx-auto max-w-4xl">
                    <div className="-mx-4 -my-2 overflow-x-auto sm:-mx-6 lg:-mx-8">
                        <div className="inline-block min-w-full py-2 align-middle sm:px-6 lg:px-8">
                            <div className="overflow-hidden shadow ring-1 ring-black ring-opacity-5 rounded-lg">
                                <table className="min-w-full divide-y divide-zinc-300">
                                    <thead className="bg-zinc-50">
                                        <tr>
                                            <th scope="col" className="py-3.5 pl-4 pr-3 text-left text-sm font-semibold text-zinc-900 sm:pl-6">
                                                Destination
                                            </th>
                                            <th scope="col" className="px-3 py-3.5 text-right text-sm font-semibold text-zinc-900">
                                                Price (SAR)
                                            </th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-zinc-200 bg-white">
                                        {filteredRates.length > 0 ? (
                                            filteredRates.map((rate, index) => (
                                                <tr key={index} className="hover:bg-zinc-50 transition-colors">
                                                    <td className="whitespace-nowrap py-4 pl-4 pr-3 text-sm font-medium text-zinc-900 sm:pl-6">
                                                        {rate.destination}
                                                    </td>
                                                    <td className="whitespace-nowrap px-3 py-4 text-right text-sm font-bold text-vermilion">
                                                        {rate.formattedPrice}
                                                    </td>
                                                </tr>
                                            ))
                                        ) : (
                                            <tr>
                                                <td colSpan={2} className="py-8 text-center text-zinc-500">
                                                    No destinations found matching "{searchTerm}"
                                                </td>
                                            </tr>
                                        )}
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="mt-8 text-center text-sm text-zinc-500">
                    * Rates are for Economy SUV size cars. Prices represent one-way trips unless otherwise specified.
                </div>
            </div>
        </section>
    );
}
