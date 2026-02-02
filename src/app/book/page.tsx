"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
    MapPin,
    Loader2,
    CheckCircle2,
    ArrowLeft,
    Users,
    Briefcase,
    Info,
    Check
} from "lucide-react";

// --- Types ---
type ServiceType = 'airportTransfer' | 'hourly' | 'custom';
type TripWay = 'One-Way' | 'Round-Trip' | 'Hourly';

interface JourneyDetails {
    from: string;
    to: string;
    date: string;
    time: string;
    passengers: number;
    luggage: number;
    duration?: number;
}

interface CarType {
    id: string;
    name: string;
    description: string;
    maxPassengers: number;
    maxLuggage: number;
    pricePerKm: number;
    pricePerHour: number;
    image: string;
    basePrice: number;
}

// --- Data ---
const cars: CarType[] = [
    {
        id: "camry",
        name: "Business Sedan",
        description: "Toyota Camry or similar",
        maxPassengers: 3,
        maxLuggage: 2,
        pricePerKm: 3.5,
        pricePerHour: 100,
        basePrice: 150,
        image: "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?q=80&w=2000&auto=format&fit=crop"
    },
    {
        id: "gmc",
        name: "Family SUV",
        description: "GMC Yukon or similar",
        maxPassengers: 7,
        maxLuggage: 5,
        pricePerKm: 5,
        pricePerHour: 200,
        basePrice: 250,
        image: "https://images.unsplash.com/photo-1549529555-d6ec4c37fde6?q=80&w=2000&auto=format&fit=crop"
    },
    {
        id: "staria",
        name: "Luxury Van",
        description: "Hyundai Staria or similar",
        maxPassengers: 7,
        maxLuggage: 7,
        pricePerKm: 6,
        pricePerHour: 250,
        basePrice: 300,
        image: "https://images.unsplash.com/photo-1629895088267-279435b5ea92?q=80&w=2000&auto=format&fit=crop"
    }
];

function BookingContent() {
    const searchParams = useSearchParams();

    // --- State ---
    const [step, setStep] = useState(1);
    const [serviceType, setServiceType] = useState<ServiceType>('airportTransfer');
    const [tripWay, setTripWay] = useState<TripWay>('One-Way');

    // Journey State
    const [journey, setJourney] = useState<JourneyDetails>({
        from: "",
        to: "",
        date: new Date().toISOString().split('T')[0],
        time: "12:00",
        passengers: 1,
        luggage: 1,
        duration: 4
    });

    // Pre-fill from URL parameters on mount
    useEffect(() => {
        const from = searchParams.get('from');
        const to = searchParams.get('to');
        const date = searchParams.get('date');
        const time = searchParams.get('time');
        const passengers = searchParams.get('passengers');

        setJourney(prev => ({
            ...prev,
            from: from || prev.from,
            to: to || prev.to,
            date: date || prev.date,
            time: time || prev.time,
            passengers: passengers ? parseInt(passengers) : prev.passengers
        }));
    }, [searchParams]);

    // Return Journey State
    const [returnJourney, setReturnJourney] = useState<JourneyDetails>({
        from: "",
        to: "",
        date: new Date(Date.now() + 86400000).toISOString().split('T')[0],
        time: "12:00",
        passengers: 1,
        luggage: 1
    });

    // Selection State
    const [selectedCar, setSelectedCar] = useState<CarType | null>(null);

    // Contact State
    const [contact, setContact] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        notes: "",
        agreed: false
    });

    const [isLoading, setIsLoading] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    // --- Helpers ---
    const totalSteps = serviceType === 'airportTransfer' ? 4 : 3;

    const nextStep = () => setStep(prev => Math.min(prev + 1, totalSteps));
    const prevStep = () => setStep(prev => Math.max(prev - 1, 1));

    const handleWhatsAppSubmit = async () => {
        setIsLoading(true);

        const carName = selectedCar?.name || "Not Selected";
        const priceEst = selectedCar ? (tripWay === 'Hourly' ? `${selectedCar.pricePerHour * (journey.duration || 4)} SAR` : `${selectedCar.basePrice} SAR + Distance`) : "TBD";

        let message = `*New Booking Request (%23WEB-${Math.floor(Math.random() * 10000)})*%0A%0A`;
        message += `*Service:* ${serviceType === 'hourly' ? 'Hourly Charter' : 'Airport Transfer'}%0A`;
        message += `*Trip Type:* ${tripWay}%0A`;
        message += `*Car:* ${carName} (${priceEst})%0A`;

        message += `%0A*Trip Details:*%0A`;
        message += `From: ${journey.from}%0A`;
        if (serviceType === 'hourly') {
            message += `Duration: ${journey.duration} Hours%0A`;
        } else {
            message += `To: ${journey.to}%0A`;
        }
        message += `Date: ${journey.date}%0A`;
        message += `Time: ${journey.time}%0A`;
        message += `Passengers: ${journey.passengers} | Luggage: ${journey.luggage}%0A`;

        if (tripWay === 'Round-Trip') {
            message += `%0A*Return Trip:*%0A`;
            message += `From: ${returnJourney.from}%0A`;
            message += `To: ${returnJourney.to}%0A`;
            message += `Date: ${returnJourney.date}%0A`;
            message += `Time: ${returnJourney.time}%0A`;
        }

        message += `%0A*Contact:*%0A`;
        message += `${contact.firstName} ${contact.lastName}%0A`;
        message += `${contact.phone}%0A`;
        message += `${contact.email}%0A`;

        if (contact.notes) message += `%0A*Notes:* ${contact.notes}`;

        const whatsappUrl = `https://wa.me/966562471583?text=${message}`;

        await new Promise(resolve => setTimeout(resolve, 1500));
        window.open(whatsappUrl, '_blank');
        setIsLoading(false);
        setIsSubmitted(true);
    };

    if (isSubmitted) {
        return (
            <div className="flex flex-col items-center justify-center py-32 px-6 text-center">
                <div className="rounded-full bg-green-100 p-4 mb-6">
                    <CheckCircle2 className="h-16 w-16 text-green-600" />
                </div>
                <h1 className="text-3xl font-bold text-black mb-4">Request Sent!</h1>
                <p className="text-zinc-600 max-w-lg mb-8">
                    We have opened WhatsApp for you to finalize the booking with our team.
                    If it didn't open, <a href="https://wa.me/966562471583" className="text-vermilion font-bold underline">click here</a>.
                </p>
                <a href="/" className="rounded-full bg-black px-8 py-3 text-white font-bold hover:bg-zinc-800 transition">Return Home</a>
            </div>
        );
    }

    return (
        <div className="pt-28 pb-12 bg-zinc-50 min-h-screen">
            <div className="mx-auto max-w-7xl px-4 lg:px-8">

                {/* Stepper */}
                <div className="mb-12">
                    <div className="flex items-center justify-center">
                        {['Journey Details', 'Select Car', 'Return (Optional)', 'Checkout'].map((label, idx) => {
                            // Skip 'Return' step in display if not relevant, for simplicity we keep it but disable
                            const stepNum = idx + 1;
                            const isActive = step >= stepNum;
                            const isCurrent = step === stepNum;

                            if (serviceType !== 'airportTransfer' && stepNum === 3) return null; // Hide return step for hourly

                            return (
                                <div key={idx} className="flex items-center">
                                    <div className={`flex flex-col items-center gap-2 relative z-10 mx-2 md:mx-4 opacity-${isActive ? '100' : '50'}`}>
                                        <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm border-2 transition-all
                                            ${isActive ? 'bg-vermilion border-vermilion text-white' : 'bg-white border-zinc-300 text-zinc-400'}
                                        `}>
                                            {isCurrent ? <MapPin className="h-5 w-5" /> : (isActive ? <Check className="h-5 w-5" /> : stepNum)}
                                        </div>
                                        <span className={`text-xs font-semibold hidden md:block ${isActive ? 'text-black' : 'text-zinc-400'}`}>{label}</span>
                                    </div>
                                    {idx < 3 && (serviceType === 'airportTransfer' || idx !== 2) && (
                                        <div className={`h-[2px] w-12 md:w-24 -mt-6 ${step > stepNum ? 'bg-vermilion' : 'bg-zinc-200'}`} />
                                    )}
                                </div>
                            );
                        })}
                    </div>
                </div>

                <div className="flex flex-col lg:flex-row gap-8 items-start">

                    {/* LEFT COLUMN: FORMS */}
                    <div className="w-full lg:w-2/3">
                        <div className="bg-white rounded-2xl shadow-sm border border-zinc-100 p-6 md:p-8">

                            {/* Header */}
                            <div className="mb-6 flex justify-between items-center">
                                <h2 className="text-2xl font-bold text-black">
                                    {step === 1 && "Journey Details"}
                                    {step === 2 && "Select Your Vehicle"}
                                    {step === 3 && "Return Trip (Optional)"}
                                    {step === 4 && "Contact Information"}
                                </h2>
                                {step > 1 && (
                                    <button onClick={prevStep} className="text-sm font-semibold text-zinc-500 hover:text-black flex items-center gap-1">
                                        <ArrowLeft className="h-4 w-4" /> Back
                                    </button>
                                )}
                            </div>

                            {/* STEP 1: JOURNEY */}
                            {step === 1 && (
                                <div className="space-y-6 animate-in slide-in-from-right-4 fade-in duration-300">
                                    {/* Service Type Tabs */}
                                    <div className="flex bg-zinc-100 p-1 rounded-xl mb-6">
                                        <button
                                            onClick={() => { setServiceType('airportTransfer'); setTripWay('One-Way'); }}
                                            className={`flex-1 py-2.5 text-sm font-bold rounded-lg transition-all ${serviceType === 'airportTransfer' ? 'bg-white shadow text-black' : 'text-zinc-500'}`}
                                        >
                                            One Way / Transfer
                                        </button>
                                        <button
                                            onClick={() => { setServiceType('hourly'); setTripWay('Hourly'); }}
                                            className={`flex-1 py-2.5 text-sm font-bold rounded-lg transition-all ${serviceType === 'hourly' ? 'bg-white shadow text-black' : 'text-zinc-500'}`}
                                        >
                                            Hourly Charter
                                        </button>
                                    </div>

                                    <div className="space-y-4">
                                        <div>
                                            <label className="block text-sm font-bold text-zinc-700 mb-2">From</label>
                                            <input
                                                type="text"
                                                placeholder="Pickup Location (Airport, Hotel...)"
                                                value={journey.from}
                                                onChange={e => setJourney({ ...journey, from: e.target.value })}
                                                className="w-full rounded-xl border-zinc-200 p-3 bg-zinc-50 focus:ring-vermilion focus:border-vermilion"
                                            />
                                        </div>

                                        {serviceType === 'airportTransfer' ? (
                                            <div>
                                                <label className="block text-sm font-bold text-zinc-700 mb-2">To</label>
                                                <input
                                                    type="text"
                                                    placeholder="Dropoff Location"
                                                    value={journey.to}
                                                    onChange={e => setJourney({ ...journey, to: e.target.value })}
                                                    className="w-full rounded-xl border-zinc-200 p-3 bg-zinc-50 focus:ring-vermilion focus:border-vermilion"
                                                />
                                            </div>
                                        ) : (
                                            <div>
                                                <label className="block text-sm font-bold text-zinc-700 mb-2">Duration (Hours)</label>
                                                <select
                                                    value={journey.duration}
                                                    onChange={e => setJourney({ ...journey, duration: Number(e.target.value) })}
                                                    className="w-full rounded-xl border-zinc-200 p-3 bg-zinc-50 focus:ring-vermilion focus:border-vermilion"
                                                >
                                                    {[4, 5, 6, 8, 10, 12, 24].map(h => <option key={h} value={h}>{h} Hours</option>)}
                                                </select>
                                            </div>
                                        )}

                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-sm font-bold text-zinc-700 mb-2">Date</label>
                                                <input
                                                    type="date"
                                                    value={journey.date}
                                                    onChange={e => setJourney({ ...journey, date: e.target.value })}
                                                    className="w-full rounded-xl border-zinc-200 p-3 bg-zinc-50 focus:ring-vermilion focus:border-vermilion"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-bold text-zinc-700 mb-2">Time</label>
                                                <input
                                                    type="time"
                                                    value={journey.time}
                                                    onChange={e => setJourney({ ...journey, time: e.target.value })}
                                                    className="w-full rounded-xl border-zinc-200 p-3 bg-zinc-50 focus:ring-vermilion focus:border-vermilion"
                                                />
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-sm font-bold text-zinc-700 mb-2">Passengers</label>
                                                <div className="flex items-center gap-3 bg-zinc-50 p-2 rounded-xl border border-zinc-200">
                                                    <button onClick={() => setJourney({ ...journey, passengers: Math.max(1, journey.passengers - 1) })} className="w-8 h-8 flex items-center justify-center bg-white rounded-lg shadow-sm font-bold">-</button>
                                                    <span className="flex-1 text-center font-semibold">{journey.passengers}</span>
                                                    <button onClick={() => setJourney({ ...journey, passengers: Math.min(10, journey.passengers + 1) })} className="w-8 h-8 flex items-center justify-center bg-white rounded-lg shadow-sm font-bold">+</button>
                                                </div>
                                            </div>
                                            <div>
                                                <label className="block text-sm font-bold text-zinc-700 mb-2">Luggage</label>
                                                <div className="flex items-center gap-3 bg-zinc-50 p-2 rounded-xl border border-zinc-200">
                                                    <button onClick={() => setJourney({ ...journey, luggage: Math.max(0, journey.luggage - 1) })} className="w-8 h-8 flex items-center justify-center bg-white rounded-lg shadow-sm font-bold">-</button>
                                                    <span className="flex-1 text-center font-semibold">{journey.luggage}</span>
                                                    <button onClick={() => setJourney({ ...journey, luggage: Math.min(10, journey.luggage + 1) })} className="w-8 h-8 flex items-center justify-center bg-white rounded-lg shadow-sm font-bold">+</button>
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    <button
                                        onClick={nextStep}
                                        disabled={!journey.from || (!journey.to && serviceType === 'airportTransfer')}
                                        className="w-full bg-vermilion text-white py-4 rounded-full font-bold text-lg hover:bg-red-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed mt-4 shadow-lg shadow-vermilion/20"
                                    >
                                        Check Prices
                                    </button>
                                </div>
                            )}

                            {/* STEP 2: CAR SELECTION */}
                            {step === 2 && (
                                <div className="space-y-4 animate-in slide-in-from-right-4 fade-in duration-300">
                                    {cars.map(car => (
                                        <div
                                            key={car.id}
                                            onClick={() => setSelectedCar(car)}
                                            className={`relative border-2 rounded-2xl p-4 cursor-pointer transition-all hover:shadow-md flex flex-col sm:flex-row gap-4 items-center
                                            ${selectedCar?.id === car.id ? 'border-vermilion bg-red-50/10 ring-1 ring-vermilion' : 'border-zinc-100 bg-white hover:border-zinc-300'}
                                        `}
                                        >
                                            <div className="w-full sm:w-32 h-24 bg-zinc-100 rounded-lg overflow-hidden shrink-0">
                                                <img src={car.image} alt={car.name} className="w-full h-full object-cover" />
                                            </div>

                                            <div className="flex-1 w-full text-center sm:text-left">
                                                <h3 className="font-bold text-lg text-black">{car.name}</h3>
                                                <p className="text-zinc-500 text-sm mb-2">{car.description}</p>

                                                <div className="flex items-center justify-center sm:justify-start gap-4 text-xs text-zinc-500 font-medium">
                                                    <span className="flex items-center gap-1"><Users className="w-3 h-3" /> {car.maxPassengers} Pax</span>
                                                    <span className="flex items-center gap-1"><Briefcase className="w-3 h-3" /> {car.maxLuggage} Bags</span>
                                                </div>
                                            </div>

                                            <div className="text-right">
                                                <div className="text-lg font-bold text-vermilion">
                                                    {tripWay === 'Hourly' ? `SAR ${car.pricePerHour}/hr` : `From SAR ${car.basePrice}`}
                                                </div>
                                                <div className="text-xs text-zinc-400">Includes Taxes</div>
                                            </div>

                                            {selectedCar?.id === car.id && (
                                                <div className="absolute top-4 right-4 text-vermilion">
                                                    <CheckCircle2 className="w-6 h-6 fill-vermilion text-white" />
                                                </div>
                                            )}
                                        </div>
                                    ))}

                                    <button
                                        onClick={nextStep}
                                        disabled={!selectedCar}
                                        className="w-full bg-vermilion text-white py-4 rounded-full font-bold text-lg hover:bg-red-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed mt-6 shadow-lg shadow-vermilion/20"
                                    >
                                        Continue with {selectedCar?.name || "Selection"}
                                    </button>
                                </div>
                            )}

                            {/* STEP 3: RETURN TRIP */}
                            {step === 3 && (
                                <div className="space-y-6 animate-in slide-in-from-right-4 fade-in duration-300">
                                    <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 flex gap-3 text-blue-800 text-sm">
                                        <Info className="w-5 h-5 shrink-0" />
                                        <p>Would you like to book a return trip? If yes, fill out the details below. If not, click "Skip".</p>
                                    </div>

                                    <div className="space-y-4">
                                        <div>
                                            <label className="block text-sm font-bold text-zinc-700 mb-2">Return From</label>
                                            <input
                                                type="text"
                                                value={returnJourney.from || journey.to} // Default to reverse
                                                onChange={e => setReturnJourney({ ...returnJourney, from: e.target.value })}
                                                className="w-full rounded-xl border-zinc-200 p-3 bg-zinc-50 focus:ring-vermilion focus:border-vermilion"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-bold text-zinc-700 mb-2">Return To</label>
                                            <input
                                                type="text"
                                                value={returnJourney.to || journey.from} // Default to reverse
                                                onChange={e => setReturnJourney({ ...returnJourney, to: e.target.value })}
                                                className="w-full rounded-xl border-zinc-200 p-3 bg-zinc-50 focus:ring-vermilion focus:border-vermilion"
                                            />
                                        </div>
                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-sm font-bold text-zinc-700 mb-2">Return Date</label>
                                                <input
                                                    type="date"
                                                    value={returnJourney.date}
                                                    onChange={e => setReturnJourney({ ...returnJourney, date: e.target.value })}
                                                    className="w-full rounded-xl border-zinc-200 p-3 bg-zinc-50 focus:ring-vermilion focus:border-vermilion"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-bold text-zinc-700 mb-2">Return Time</label>
                                                <input
                                                    type="time"
                                                    value={returnJourney.time}
                                                    onChange={e => setReturnJourney({ ...returnJourney, time: e.target.value })}
                                                    className="w-full rounded-xl border-zinc-200 p-3 bg-zinc-50 focus:ring-vermilion focus:border-vermilion"
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex gap-4 pt-4">
                                        <button
                                            onClick={() => { setTripWay('One-Way'); nextStep(); }}
                                            className="flex-1 border-2 border-zinc-200 text-zinc-600 py-3 rounded-full font-bold hover:border-black hover:text-black transition-colors"
                                        >
                                            Skip Return
                                        </button>
                                        <button
                                            onClick={() => { setTripWay('Round-Trip'); nextStep(); }}
                                            className="flex-1 bg-vermilion text-white py-3 rounded-full font-bold shadow-lg hover:bg-red-600 transition-colors"
                                        >
                                            Add Return Trip
                                        </button>
                                    </div>
                                </div>
                            )}

                            {/* STEP 4: CONTACT INFO */}
                            {step === 4 && (
                                <div className="space-y-6 animate-in slide-in-from-right-4 fade-in duration-300">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div>
                                            <label className="block text-sm font-bold text-zinc-700 mb-2">First Name</label>
                                            <input
                                                type="text"
                                                value={contact.firstName}
                                                onChange={e => setContact({ ...contact, firstName: e.target.value })}
                                                className="w-full rounded-xl border-zinc-200 p-3 bg-zinc-50 focus:ring-vermilion focus:border-vermilion"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-bold text-zinc-700 mb-2">Last Name</label>
                                            <input
                                                type="text"
                                                value={contact.lastName}
                                                onChange={e => setContact({ ...contact, lastName: e.target.value })}
                                                className="w-full rounded-xl border-zinc-200 p-3 bg-zinc-50 focus:ring-vermilion focus:border-vermilion"
                                            />
                                        </div>
                                        <div className="md:col-span-2">
                                            <label className="block text-sm font-bold text-zinc-700 mb-2">WhatsApp Number</label>
                                            <input
                                                type="tel"
                                                value={contact.phone}
                                                onChange={e => setContact({ ...contact, phone: e.target.value })}
                                                placeholder="+966 5..."
                                                className="w-full rounded-xl border-zinc-200 p-3 bg-zinc-50 focus:ring-vermilion focus:border-vermilion"
                                            />
                                        </div>
                                        <div className="md:col-span-2">
                                            <label className="block text-sm font-bold text-zinc-700 mb-2">Email</label>
                                            <input
                                                type="email"
                                                value={contact.email}
                                                onChange={e => setContact({ ...contact, email: e.target.value })}
                                                className="w-full rounded-xl border-zinc-200 p-3 bg-zinc-50 focus:ring-vermilion focus:border-vermilion"
                                            />
                                        </div>
                                        <div className="md:col-span-2">
                                            <label className="block text-sm font-bold text-zinc-700 mb-2">Additional Notes</label>
                                            <textarea
                                                rows={3}
                                                value={contact.notes}
                                                onChange={e => setContact({ ...contact, notes: e.target.value })}
                                                className="w-full rounded-xl border-zinc-200 p-3 bg-zinc-50 focus:ring-vermilion focus:border-vermilion"
                                            />
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-2">
                                        <input
                                            type="checkbox"
                                            id="terms"
                                            checked={contact.agreed}
                                            onChange={e => setContact({ ...contact, agreed: e.target.checked })}
                                            className="rounded border-zinc-300 text-vermilion focus:ring-vermilion"
                                        />
                                        <label htmlFor="terms" className="text-sm text-zinc-600">I agree to the <a href="/terms-and-conditions" className="font-bold underline">Terms & Conditions</a></label>
                                    </div>

                                    <button
                                        onClick={handleWhatsAppSubmit}
                                        disabled={!contact.agreed || !contact.firstName || !contact.phone || isLoading}
                                        className="w-full bg-vermilion text-white py-4 rounded-full font-bold text-lg hover:bg-red-600 transition-colors disabled:opacity-50 disabled:cursor-not-allowed mt-4 shadow-lg shadow-vermilion/20 flex items-center justify-center gap-2"
                                    >
                                        {isLoading ? <Loader2 className="animate-spin" /> : "Complete Booking"}
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* RIGHT COLUMN: INFO CARDS */}
                    <div className="w-full lg:w-1/3 space-y-6">
                        {/* Trip Summary Card */}
                        <div className="bg-zinc-900 rounded-2xl p-6 text-white shadow-lg">
                            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                                <MapPin className="text-vermilion h-5 w-5" /> Trip Summary
                            </h3>

                            <div className="space-y-4 relative">
                                <div className="absolute left-[3px] top-2 bottom-4 w-[1px] bg-zinc-700 bg-dashed"></div>

                                <div className="relative pl-6">
                                    <div className="absolute left-0 top-1.5 w-2 h-2 rounded-full bg-white ring-4 ring-zinc-800"></div>
                                    <p className="text-xs text-zinc-400 uppercase font-bold text-vermilion">Pickup</p>
                                    <p className="font-medium text-lg leading-tight mt-1">{journey.from || "..."}</p>
                                </div>

                                <div className="relative pl-6">
                                    <div className="absolute left-0 top-1.5 w-2 h-2 rounded-full bg-vermilion ring-4 ring-zinc-800"></div>
                                    <p className="text-xs text-zinc-400 uppercase font-bold text-vermilion">
                                        {serviceType === 'hourly' ? "Duration" : "Dropoff"}
                                    </p>
                                    <p className="font-medium text-lg leading-tight mt-1">
                                        {serviceType === 'hourly' ? `${journey.duration} Hours` : (journey.to || "...")}
                                    </p>
                                </div>
                            </div>

                            <div className="mt-6 pt-6 border-t border-zinc-800 space-y-3">
                                <div className="flex justify-between text-sm">
                                    <span className="text-zinc-400">Date</span>
                                    <span className="font-semibold">{journey.date}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-zinc-400">Time</span>
                                    <span className="font-semibold">{journey.time}</span>
                                </div>
                                <div className="flex justify-between text-sm">
                                    <span className="text-zinc-400">Passengers</span>
                                    <span className="font-semibold">{journey.passengers}</span>
                                </div>
                                {selectedCar && (
                                    <div className="flex justify-between text-sm pt-2 text-vermilion">
                                        <span className="font-bold">Vehicle</span>
                                        <span className="font-bold">{selectedCar.name}</span>
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Help Card */}
                        <div className="bg-white rounded-2xl p-6 shadow-sm border border-zinc-100">
                            <div className="flex items-center gap-4 mb-3">
                                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                                    <Users className="text-green-600 h-5 w-5" />
                                </div>
                                <div>
                                    <h4 className="font-bold text-black">Need Help?</h4>
                                    <p className="text-xs text-zinc-500">Talk to our support team</p>
                                </div>
                            </div>
                            <p className="text-sm text-zinc-600 mb-4">
                                Unsure about which vehicle to choose? Contact us directly.
                            </p>
                            <a
                                href="https://wa.me/966562471583"
                                target="_blank"
                                className="block w-full text-center bg-green-500 hover:bg-green-600 text-white font-bold py-3 rounded-xl transition-colors"
                            >
                                WhatsApp Us
                            </a>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    );
}

export default function BookingPage() {
    return (
        <main className="min-h-screen bg-white">
            <Navbar />
            <Suspense fallback={
                <div className="flex items-center justify-center min-h-[50vh]">
                    <Loader2 className="w-8 h-8 animate-spin text-vermilion" />
                </div>
            }>
                <BookingContent />
            </Suspense>
            <Footer />
        </main>
    )
}
