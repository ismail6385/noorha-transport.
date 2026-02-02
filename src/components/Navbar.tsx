"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronDown, Menu, X, Phone } from "lucide-react";

export default function Navbar() {
    const [isOpen, setIsOpen] = useState(false);
    const [servicesOpen, setServicesOpen] = useState(false);
    const [locationsOpen, setLocationsOpen] = useState(false);

    const toggleServices = () => setServicesOpen(!servicesOpen);
    const toggleLocations = () => setLocationsOpen(!locationsOpen);

    return (
        <nav className="fixed top-0 z-50 w-full bg-white/95 backdrop-blur-md shadow-sm">
            {/* Top Bar - Hidden on Mobile, Visible on Tablet+ */}
            <div className="hidden md:block bg-zinc-100 border-b border-zinc-200 w-full px-4 py-2 text-center text-xs font-medium text-zinc-600 sm:text-sm">
                Contact us on WhatsApp for bookings & inquiries: <a href="https://wa.me/966562471583" target="_blank" rel="noopener noreferrer" className="font-bold text-vermilion hover:text-black transition-colors">+966 56 247 1583</a>
            </div>

            <div className="border-b border-zinc-100">
                <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                    <div className="flex h-16 items-center justify-between">
                        <div className="flex items-center">
                            <Link href="/" className="flex items-center gap-2">
                                <img
                                    src="/images/logo.svg"
                                    alt="Noorha Transport"
                                    className="h-8 sm:h-9 md:h-10 w-auto"
                                />
                            </Link>
                        </div>

                        {/* Desktop Menu */}
                        <div className="hidden md:flex items-center gap-8">
                            <Link
                                href="/"
                                className="text-sm font-medium text-zinc-600 transition-colors hover:text-vermilion"
                            >
                                Home
                            </Link>

                            {/* Services Dropdown */}
                            <div className="relative group h-16 flex items-center">
                                <button className="flex items-center gap-1 text-sm font-medium text-zinc-600 transition-colors hover:text-vermilion group-hover:text-vermilion">
                                    Services
                                    <ChevronDown className="h-4 w-4" />
                                </button>
                                <div className="absolute top-full left-0 w-64 rounded-xl bg-white shadow-xl ring-1 ring-black ring-opacity-5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0">
                                    <div className="p-2 space-y-1">
                                        <Link href="/services/private-driver" className="block px-4 py-3 rounded-lg text-sm text-zinc-700 hover:bg-zinc-50 hover:text-vermilion font-medium">
                                            Private Driver
                                        </Link>
                                        <Link href="/services/dammam-airport-taxi" className="block px-4 py-3 rounded-lg text-sm text-zinc-700 hover:bg-zinc-50 hover:text-vermilion font-medium">
                                            Airport Transfer
                                        </Link>
                                        <Link href="/services/dammam-to-bahrain-taxi" className="block px-4 py-3 rounded-lg text-sm text-zinc-700 hover:bg-zinc-50 hover:text-vermilion font-medium">
                                            Bahrain Taxi
                                        </Link>
                                        <Link href="/services" className="block px-4 py-3 rounded-lg text-sm font-bold text-vermilion bg-vermilion/5 hover:bg-vermilion/10 mt-2">
                                            View All Services →
                                        </Link>
                                    </div>
                                </div>
                            </div>

                            {/* Locations Dropdown */}
                            <div className="relative group h-16 flex items-center">
                                <button className="flex items-center gap-1 text-sm font-medium text-zinc-600 transition-colors hover:text-vermilion group-hover:text-vermilion">
                                    Locations
                                    <ChevronDown className="h-4 w-4" />
                                </button>
                                <div className="absolute top-full left-0 w-64 rounded-xl bg-white shadow-xl ring-1 ring-black ring-opacity-5 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0">
                                    <div className="p-2 space-y-1">
                                        <Link href="/locations/dammam" className="block px-4 py-2 rounded-lg text-sm text-zinc-700 hover:bg-zinc-50 hover:text-vermilion">Dammam</Link>
                                        <Link href="/locations/khobar" className="block px-4 py-2 rounded-lg text-sm text-zinc-700 hover:bg-zinc-50 hover:text-vermilion">Al Khobar</Link>
                                        <Link href="/locations/dhahran" className="block px-4 py-2 rounded-lg text-sm text-zinc-700 hover:bg-zinc-50 hover:text-vermilion">Dhahran</Link>
                                        <Link href="/locations/jubail" className="block px-4 py-2 rounded-lg text-sm text-zinc-700 hover:bg-zinc-50 hover:text-vermilion">Jubail</Link>
                                        <Link href="/locations/ithra" className="block px-4 py-2 rounded-lg text-sm text-zinc-700 hover:bg-zinc-50 hover:text-vermilion">Ithra Center</Link>
                                    </div>
                                </div>
                            </div>

                            <Link
                                href="/book"
                                className="rounded-full bg-vermilion px-6 py-2.5 text-sm font-bold text-white transition-all hover:bg-[#e64500] hover:shadow-lg hover:shadow-vermilion/20"
                            >
                                Book a Ride
                            </Link>
                        </div>

                        {/* Mobile Menu Button */}
                        <div className="flex md:hidden items-center gap-4">
                            <a href="tel:+966562471583" className="text-zinc-600 hover:text-vermilion">
                                <Phone className="w-5 h-5" />
                            </a>
                            <button
                                onClick={() => setIsOpen(!isOpen)}
                                type="button"
                                className="inline-flex items-center justify-center rounded-md p-2 text-zinc-600 hover:bg-zinc-100 hover:text-zinc-900 focus:outline-none"
                            >
                                <span className="sr-only">Open main menu</span>
                                {!isOpen ? (
                                    <Menu className="h-6 w-6" />
                                ) : (
                                    <X className="h-6 w-6" />
                                )}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile menu */}
                {isOpen && (
                    <div className="md:hidden bg-white border-b border-zinc-200 max-h-[80vh] overflow-y-auto" id="mobile-menu">
                        <div className="space-y-1 px-4 pb-6 pt-2">
                            <Link
                                href="/"
                                onClick={() => setIsOpen(false)}
                                className="block rounded-lg px-3 py-3 text-base font-medium text-zinc-900 hover:bg-zinc-50"
                            >
                                Home
                            </Link>

                            {/* Mobile Services */}
                            <div>
                                <button
                                    onClick={toggleServices}
                                    className="flex w-full items-center justify-between rounded-lg px-3 py-3 text-base font-medium text-zinc-900 hover:bg-zinc-50"
                                >
                                    Services
                                    <ChevronDown className={`h-4 w-4 transition-transform ${servicesOpen ? 'rotate-180' : ''}`} />
                                </button>
                                {servicesOpen && (
                                    <div className="pl-4 space-y-1 bg-zinc-50/50 rounded-lg mb-2">
                                        <Link href="/services/private-driver" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-sm text-zinc-600">Private Driver</Link>
                                        <Link href="/services/dammam-airport-taxi" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-sm text-zinc-600">Airport Taxi</Link>
                                        <Link href="/services/dammam-to-bahrain-taxi" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-sm text-zinc-600">Bahrain Taxi</Link>
                                        <Link href="/services" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-sm font-semibold text-vermilion">View All Services</Link>
                                    </div>
                                )}
                            </div>

                            {/* Mobile Locations */}
                            <div>
                                <button
                                    onClick={toggleLocations}
                                    className="flex w-full items-center justify-between rounded-lg px-3 py-3 text-base font-medium text-zinc-900 hover:bg-zinc-50"
                                >
                                    Locations
                                    <ChevronDown className={`h-4 w-4 transition-transform ${locationsOpen ? 'rotate-180' : ''}`} />
                                </button>
                                {locationsOpen && (
                                    <div className="pl-4 space-y-1 bg-zinc-50/50 rounded-lg mb-2">
                                        <Link href="/locations/dammam" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-sm text-zinc-600">Dammam</Link>
                                        <Link href="/locations/khobar" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-sm text-zinc-600">Al Khobar</Link>
                                        <Link href="/locations/dhahran" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-sm text-zinc-600">Dhahran</Link>
                                        <Link href="/locations/ithra" onClick={() => setIsOpen(false)} className="block px-3 py-2 text-sm text-zinc-600">Ithra Center</Link>
                                    </div>
                                )}
                            </div>

                            <Link
                                href="/book"
                                onClick={() => setIsOpen(false)}
                                className="block w-full text-center rounded-xl bg-vermilion px-4 py-3.5 text-base font-bold text-white shadow-lg shadow-vermilion/20 hover:bg-[#e64500] mt-4"
                            >
                                Book Now
                            </Link>

                            <a
                                href="https://wa.me/966562471583"
                                className="block w-full text-center rounded-xl bg-green-50 px-4 py-3 text-base font-bold text-green-600 mt-3"
                            >
                                WhatsApp Us
                            </a>
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
}
