"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

interface AccordionItemProps {
    question: string;
    answer: string;
}

export default function Accordion({ items }: { items: AccordionItemProps[] }) {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const toggle = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <div className="space-y-4">
            {items.map((item, index) => (
                <div key={index} className="border border-zinc-200 rounded-lg bg-zinc-50 overflow-hidden">
                    <button
                        onClick={() => toggle(index)}
                        className="flex w-full items-center justify-between px-6 py-4 text-left font-bold text-zinc-900 hover:bg-zinc-100 transition-colors"
                    >
                        <span>{item.question}</span>
                        <ChevronDown
                            className={`h-5 w-5 text-zinc-400 transition-transform duration-200 ${openIndex === index ? "rotate-180 text-vermilion" : ""}`}
                        />
                    </button>
                    <div
                        className={`overflow-hidden transition-all duration-300 ease-in-out ${openIndex === index ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}`}
                    >
                        <div className="px-6 pb-4 text-zinc-600 border-t border-zinc-100 pt-3">
                            {item.answer}
                        </div>
                    </div>
                </div>
            ))}
        </div>
    );
}
