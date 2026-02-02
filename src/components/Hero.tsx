"use client";

import { MapPin, Calendar, ChevronDown, Minus, Plus, Users, Loader2 } from "lucide-react";
import { useRouter, useSearchParams } from "next/navigation";
import { useState, useEffect, Suspense } from "react";

function HeroForm() {
    const router = useRouter();
    const searchParams = useSearchParams();

    const [formData, setFormData] = useState({
        from: "",
        to: "",
        date: new Date().toISOString().split('T')[0],
        time: "12:00",
        passengers: 1,
        luggage: 1
    });

    // Pre-fill from URL parameters
    useEffect(() => {
        const from = searchParams.get('from');
        const to = searchParams.get('to');
        if (from || to) {
            setFormData(prev => ({
                ...prev,
                from: from || prev.from,
                to: to || prev.to
            }));
        }
    }, [searchParams]);

    const handleQuickBook = (e: React.FormEvent) => {
        e.preventDefault();
        const params = new URLSearchParams({
            from: formData.from,
            to: formData.to,
            date: formData.date,
            time: formData.time,
            passengers: formData.passengers.toString(),
            luggage: formData.luggage.toString()
        });
        router.push(`/book?${params.toString()}`);
    };

    const incrementPassengers = () => {
        setFormData(prev => ({ ...prev, passengers: Math.min(10, prev.passengers + 1) }));
    };

    const decrementPassengers = () => {
        setFormData(prev => ({ ...prev, passengers: Math.max(1, prev.passengers - 1) }));
    };

    const incrementLuggage = () => {
        setFormData(prev => ({ ...prev, luggage: Math.min(10, prev.luggage + 1) }));
    };

    const decrementLuggage = () => {
        setFormData(prev => ({ ...prev, luggage: Math.max(0, prev.luggage - 1) }));
    };

    return (
        <form
            onSubmit={handleQuickBook}
            className="bg-white rounded-xl shadow-2xl w-full lg:w-[380px] overflow-hidden"
        >
            {/* Form Header */}
            <div className="px-6 pt-6 pb-4">
                <h2 className="text-lg font-semibold text-gray-800">Your route</h2>
            </div>

            {/* Location Inputs */}
            <div className="px-6 pb-4">
                {/* From Input */}
                <div className="flex items-center gap-3 pb-3 border-b border-gray-100">
                    <div className="flex-shrink-0">
                        <div className="w-2.5 h-2.5 rounded-full border-2 border-gray-400 bg-white" />
                    </div>
                    <input
                        type="text"
                        required
                        placeholder="From (airport, port, address)"
                        value={formData.from}
                        onChange={(e) => setFormData({ ...formData, from: e.target.value })}
                        className="w-full text-gray-700 text-sm placeholder:text-gray-400 focus:outline-none py-1.5"
                    />
                </div>

                {/* Dotted Line Connector */}
                <div className="flex items-center gap-3 py-0.5">
                    <div className="flex-shrink-0 flex flex-col items-center gap-0.5 ml-0.5">
                        <div className="w-0.5 h-1 bg-gray-300 rounded-full" />
                        <div className="w-0.5 h-1 bg-gray-300 rounded-full" />
                        <div className="w-0.5 h-1 bg-gray-300 rounded-full" />
                    </div>
                </div>

                {/* To Input */}
                <div className="flex items-center gap-3 pt-1">
                    <div className="flex-shrink-0">
                        <MapPin className="w-3.5 h-3.5 text-vermilion" />
                    </div>
                    <input
                        type="text"
                        required
                        placeholder="To (airport, port, address)"
                        value={formData.to}
                        onChange={(e) => setFormData({ ...formData, to: e.target.value })}
                        className="w-full text-gray-700 text-sm placeholder:text-gray-400 focus:outline-none py-1.5"
                    />
                </div>
            </div>

            {/* Date & Time Row */}
            <div className="px-6 pb-3">
                <div className="grid grid-cols-2 gap-4">
                    {/* Pickup Date */}
                    <div>
                        <label className="block text-xs font-medium text-gray-600 mb-1.5">
                            Pickup date
                        </label>
                        <div className="relative">
                            <input
                                type="date"
                                required
                                value={formData.date}
                                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                                className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-gray-800 text-sm focus:border-vermilion focus:ring-1 focus:ring-vermilion focus:outline-none appearance-none bg-white"
                            />
                            <Calendar className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                        </div>
                    </div>

                    {/* Pickup Time */}
                    <div>
                        <label className="block text-xs font-medium text-gray-600 mb-1.5">
                            Pickup time
                        </label>
                        <div className="relative">
                            <select
                                value={formData.time}
                                onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                                className="w-full rounded-lg border border-gray-200 px-3 py-2.5 text-gray-800 text-sm focus:border-vermilion focus:ring-1 focus:ring-vermilion focus:outline-none appearance-none bg-white cursor-pointer"
                            >
                                {Array.from({ length: 48 }, (_, i) => {
                                    const hour = Math.floor(i / 2).toString().padStart(2, '0');
                                    const min = i % 2 === 0 ? '00' : '30';
                                    return (
                                        <option key={`${hour}:${min}`} value={`${hour}:${min}`}>{hour}:{min}</option>
                                    );
                                })}
                            </select>
                            <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
                        </div>
                    </div>
                </div>
            </div>

            {/* Passengers & Luggage Row */}
            <div className="px-6 pb-4">
                <div className="grid grid-cols-2 gap-4">
                    {/* Passengers */}
                    <div>
                        <label className="block text-xs font-medium text-gray-600 mb-1.5">
                            Passengers
                        </label>
                        <div className="flex items-center justify-between rounded-lg border border-gray-200 px-2 py-1.5">
                            <button
                                type="button"
                                onClick={decrementPassengers}
                                className="w-7 h-7 flex items-center justify-center rounded text-gray-500 hover:bg-gray-100 transition-colors disabled:opacity-40"
                                disabled={formData.passengers <= 1}
                            >
                                <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="text-gray-800 text-sm font-medium min-w-[1.5rem] text-center">
                                {formData.passengers}
                            </span>
                            <button
                                type="button"
                                onClick={incrementPassengers}
                                className="w-7 h-7 flex items-center justify-center rounded text-gray-500 hover:bg-gray-100 transition-colors disabled:opacity-40"
                                disabled={formData.passengers >= 10}
                            >
                                <Plus className="w-3.5 h-3.5" />
                            </button>
                        </div>
                    </div>

                    {/* Luggage */}
                    <div>
                        <label className="block text-xs font-medium text-gray-600 mb-1.5">
                            Luggage pieces
                        </label>
                        <div className="flex items-center justify-between rounded-lg border border-gray-200 px-2 py-1.5">
                            <button
                                type="button"
                                onClick={decrementLuggage}
                                className="w-7 h-7 flex items-center justify-center rounded text-gray-500 hover:bg-gray-100 transition-colors disabled:opacity-40"
                                disabled={formData.luggage <= 0}
                            >
                                <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="text-gray-800 text-sm font-medium min-w-[1.5rem] text-center">
                                {formData.luggage}
                            </span>
                            <button
                                type="button"
                                onClick={incrementLuggage}
                                className="w-7 h-7 flex items-center justify-center rounded text-gray-500 hover:bg-gray-100 transition-colors disabled:opacity-40"
                                disabled={formData.luggage >= 10}
                            >
                                <Plus className="w-3.5 h-3.5" />
                            </button>
                        </div>
                    </div>
                </div>
            </div>

            {/* Submit Button */}
            <div className="px-6 pb-4">
                <button
                    type="submit"
                    className="w-full btn-gradient text-white font-semibold text-base py-3 rounded-lg transition-all duration-200"
                >
                    Continue
                </button>
            </div>

            {/* Social Proof */}
            <div className="px-6 pb-5">
                <div className="flex items-center gap-2 text-xs text-gray-500">
                    <Users className="w-4 h-4 text-gray-400" />
                    <span>
                        <span className="font-semibold text-vermilion">6461</span> travelers in <span className="font-semibold text-vermilion">344</span> destinations booked a ride today
                    </span>
                </div>
            </div>
        </form>
    );
}

function FormLoading() {
    return (
        <div className="bg-white rounded-xl shadow-2xl w-full lg:w-[380px] flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-vermilion" />
        </div>
    );
}

export default function Hero() {
    return (
        <div className="relative min-h-[100dvh] flex items-center pt-24 lg:pt-32 pb-12 lg:pb-0">
            {/* Background Image */}
            <div className="absolute inset-0">
                <img
                    src="/images/hero-bg.png"
                    alt="Premium Transportation Service"
                    className="h-full w-full object-cover"
                />
                {/* Gradient overlay for text readability */}
                <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-black/40 to-black/20" />
            </div>

            {/* Content */}
            <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 w-full">
                <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">

                    {/* Left Side - Hero Text */}
                    <div className="max-w-2xl animate-in slide-in-from-left duration-700">
                        <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold text-white leading-tight tracking-tight mb-6">
                            Premium Taxi Service in <span className="text-vermilion">Eastern Province</span>
                        </h1>
                        <p className="text-lg sm:text-xl lg:text-2xl text-zinc-100 font-light leading-relaxed mb-8 max-w-lg">
                            Reliable transfers from Dammam, Khobar, and Jubail to Bahrain & Riyadh. Professional drivers, luxury fleet.
                        </p>
                    </div>

                    {/* Right Side - Booking Form */}
                    <div className="w-full flex justify-center lg:justify-end animate-in slide-in-from-right duration-700 delay-200">
                        <Suspense fallback={<FormLoading />}>
                            <HeroForm />
                        </Suspense>
                    </div>
                </div>
            </div>
        </div>
    );
}
