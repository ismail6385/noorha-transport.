"use client";

import { Plus, Minus } from "lucide-react";
import { useState } from "react";

const defaultFaqs = [
    {
        question: "How much does a taxi from Dammam to Bahrain cost?",
        answer: "The taxi fare from Dammam to Bahrain via King Fahd Causeway ranges from SR 150-250 depending on the vehicle type. The journey takes approximately 1-1.5 hours including border crossing. Our sedan starts at SR 150, while larger vehicles like GMC or Staria cost SR 200-250 for the entire trip.",
    },
    // ... existing items ...
];

interface FAQProps {
    customFaqs?: Array<{ question: string; answer: string }>;
}

export default function FAQ({ customFaqs }: FAQProps) {
    const faqs = customFaqs || defaultFaqs;
    const [openIndex, setOpenIndex] = useState<number | null>(0);

    const toggleFAQ = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className="bg-zinc-50 py-24 sm:py-32">
            <div className="mx-auto max-w-4xl px-6 lg:px-8">
                {/* Header */}
                <div className="mx-auto max-w-2xl text-center mb-16">
                    <h2 className="text-base font-semibold leading-7 text-vermilion">Got Questions?</h2>
                    <p className="mt-2 text-3xl font-bold tracking-tight text-black sm:text-4xl">
                        Frequently Asked Questions
                    </p>
                    <p className="mt-6 text-lg leading-8 text-zinc-600">
                        Everything you need to know about our taxi services in Eastern Province
                    </p>
                </div>

                {/* FAQ Accordion */}
                <dl className="space-y-4">
                    {faqs.map((faq, index) => (
                        <div
                            key={index}
                            className="overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-zinc-900/5 transition-all hover:shadow-md"
                        >
                            <dt>
                                <button
                                    onClick={() => toggleFAQ(index)}
                                    className="flex w-full items-start justify-between p-6 text-left transition-colors hover:bg-zinc-50"
                                >
                                    <span className="text-base font-semibold leading-7 text-black pr-4">
                                        {faq.question}
                                    </span>
                                    <span className="ml-6 flex h-7 items-center flex-shrink-0">
                                        {openIndex === index ? (
                                            <Minus className="h-5 w-5 text-vermilion" aria-hidden="true" />
                                        ) : (
                                            <Plus className="h-5 w-5 text-zinc-400" aria-hidden="true" />
                                        )}
                                    </span>
                                </button>
                            </dt>
                            {openIndex === index && (
                                <dd className="px-6 pb-6">
                                    <p className="text-base leading-7 text-zinc-600">
                                        {faq.answer}
                                    </p>
                                </dd>
                            )}
                        </div>
                    ))}
                </dl>

                {/* CTA */}
                <div className="mt-12 text-center">
                    <p className="text-base text-zinc-600 mb-4">Still have questions?</p>
                    <a
                        href="/contact-us"
                        className="inline-flex items-center gap-2 rounded-full bg-vermilion px-6 py-3 text-sm font-bold text-white shadow-lg hover:bg-[#e64500] transition-all"
                    >
                        Contact Our Support Team
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                        </svg>
                    </a>
                </div>
            </div>
        </section>
    );
}
