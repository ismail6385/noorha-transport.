"use client";

import { useState } from "react";
import { Loader2 } from "lucide-react";

export default function ContactForm() {
    const [formData, setFormData] = useState({
        name: "",
        agency: "",
        email: "",
        phone: "",
        message: ""
    });
    const [isSubmitting, setIsSubmitting] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        // Create WhatsApp message
        let message = `*Travel Agency Partnership Inquiry*%0A%0A`;
        message += `*Name:* ${formData.name}%0A`;
        message += `*Agency:* ${formData.agency}%0A`;
        message += `*Email:* ${formData.email}%0A`;
        message += `*Phone:* ${formData.phone}%0A`;
        if (formData.message) {
            message += `%0A*Message:*%0A${formData.message}`;
        }

        const whatsappUrl = `https://wa.me/966562471583?text=${message}`;

        // Simulate delay for better UX
        await new Promise(resolve => setTimeout(resolve, 500));

        window.open(whatsappUrl, '_blank');
        setIsSubmitting(false);

        // Reset form
        setFormData({
            name: "",
            agency: "",
            email: "",
            phone: "",
            message: ""
        });
    };

    return (
        <section id="contact-form" className="bg-zinc-50 py-24 sm:py-32">
            <div className="mx-auto max-w-xl px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold tracking-tight text-black sm:text-4xl">Partner With Us</h2>
                    <p className="mt-4 text-lg text-zinc-600">
                        Fill out the form below to become a Noorha Transport partner agency.
                    </p>
                </div>
                <form onSubmit={handleSubmit} className="bg-white p-8 shadow-lg rounded-2xl">
                    <div className="space-y-6">
                        <div>
                            <label htmlFor="name" className="block text-sm font-semibold leading-6 text-black">
                                Full Name *
                            </label>
                            <div className="mt-2.5">
                                <input
                                    type="text"
                                    name="name"
                                    id="name"
                                    required
                                    value={formData.name}
                                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                    className="block w-full rounded-md border-0 px-3.5 py-2 text-black shadow-sm ring-1 ring-inset ring-zinc-300 placeholder:text-zinc-400 focus:ring-2 focus:ring-inset focus:ring-vermilion sm:text-sm sm:leading-6"
                                />
                            </div>
                        </div>
                        <div>
                            <label htmlFor="agency" className="block text-sm font-semibold leading-6 text-black">
                                Agency Name *
                            </label>
                            <div className="mt-2.5">
                                <input
                                    type="text"
                                    name="agency"
                                    id="agency"
                                    required
                                    value={formData.agency}
                                    onChange={(e) => setFormData({ ...formData, agency: e.target.value })}
                                    className="block w-full rounded-md border-0 px-3.5 py-2 text-black shadow-sm ring-1 ring-inset ring-zinc-300 placeholder:text-zinc-400 focus:ring-2 focus:ring-inset focus:ring-vermilion sm:text-sm sm:leading-6"
                                />
                            </div>
                        </div>
                        <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
                            <div>
                                <label htmlFor="email" className="block text-sm font-semibold leading-6 text-black">
                                    Email *
                                </label>
                                <div className="mt-2.5">
                                    <input
                                        type="email"
                                        name="email"
                                        id="email"
                                        required
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        className="block w-full rounded-md border-0 px-3.5 py-2 text-black shadow-sm ring-1 ring-inset ring-zinc-300 placeholder:text-zinc-400 focus:ring-2 focus:ring-inset focus:ring-vermilion sm:text-sm sm:leading-6"
                                    />
                                </div>
                            </div>
                            <div>
                                <label htmlFor="phone" className="block text-sm font-semibold leading-6 text-black">
                                    Phone Number *
                                </label>
                                <div className="mt-2.5">
                                    <input
                                        type="tel"
                                        name="phone"
                                        id="phone"
                                        required
                                        value={formData.phone}
                                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                        placeholder="+966 5..."
                                        className="block w-full rounded-md border-0 px-3.5 py-2 text-black shadow-sm ring-1 ring-inset ring-zinc-300 placeholder:text-zinc-400 focus:ring-2 focus:ring-inset focus:ring-vermilion sm:text-sm sm:leading-6"
                                    />
                                </div>
                            </div>
                        </div>
                        <div>
                            <label htmlFor="message" className="block text-sm font-semibold leading-6 text-black">
                                How can we help you?
                            </label>
                            <div className="mt-2.5">
                                <textarea
                                    name="message"
                                    id="message"
                                    rows={4}
                                    value={formData.message}
                                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    placeholder="Tell us about your agency and partnership interests..."
                                    className="block w-full rounded-md border-0 px-3.5 py-2 text-black shadow-sm ring-1 ring-inset ring-zinc-300 placeholder:text-zinc-400 focus:ring-2 focus:ring-inset focus:ring-vermilion sm:text-sm sm:leading-6"
                                />
                            </div>
                        </div>
                    </div>
                    <div className="mt-10">
                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="flex items-center justify-center gap-2 w-full rounded-md bg-vermilion px-3.5 py-2.5 text-center text-sm font-bold text-white shadow-sm hover:bg-[#e64500] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vermilion transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isSubmitting ? (
                                <>
                                    <Loader2 className="h-4 w-4 animate-spin" />
                                    Sending...
                                </>
                            ) : (
                                "Submit Partnership Request"
                            )}
                        </button>
                        <p className="mt-3 text-center text-xs text-zinc-500">
                            We'll contact you via WhatsApp to discuss partnership details
                        </p>
                    </div>
                </form>
            </div>
        </section>
    );
}
