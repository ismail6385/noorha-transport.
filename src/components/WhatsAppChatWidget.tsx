"use client";

import { useState, useEffect } from "react";
import { X, Send } from "lucide-react";

export default function WhatsAppChatWidget() {
    const [isVisible, setIsVisible] = useState(false);
    const [isOpen, setIsOpen] = useState(true);

    useEffect(() => {
        const toggleVisibility = () => {
            if (window.scrollY > 500) {
                setIsVisible(true);
            } else {
                setIsVisible(false);
            }
        };

        window.addEventListener("scroll", toggleVisibility);
        return () => window.removeEventListener("scroll", toggleVisibility);
    }, []);

    if (!isVisible) return null;

    return (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end space-y-4 font-sans">
            {/* Chat Card */}
            {isOpen && (
                <div
                    className="bg-[#E5DDD5] rounded-lg shadow-2xl overflow-hidden w-[330px] border border-black/5 animate-in slide-in-from-bottom-5 duration-300 transform origin-bottom-right"
                    style={{ backgroundImage: "url('https://user-images.githubusercontent.com/15075759/28719144-86dc0f70-73b1-11e7-911d-60d70fcded21.png')" }}
                >
                    {/* Header - Official WhatsApp Teal */}
                    <div className="bg-[#008069] p-3 flex items-center justify-between shadow-md">
                        <div className="flex items-center gap-3">
                            <div className="relative">
                                <img src="/images/logo.svg" alt="Noorha" className="w-10 h-10 rounded-full bg-white p-1 object-contain" />
                                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-400 border-2 border-[#008069] rounded-full"></span>
                            </div>
                            <div>
                                <h3 className="text-white font-semibold text-base leading-tight">Noorha Transport</h3>
                                <p className="text-green-50 text-xs mt-0.5">Typically replies instantly</p>
                            </div>
                        </div>
                        <button
                            onClick={() => setIsOpen(false)}
                            className="text-white/80 hover:text-white transition-colors p-1"
                        >
                            <X className="w-5 h-5" />
                        </button>
                    </div>

                    {/* Chat Body */}
                    <div className="p-5 min-h-[140px] flex flex-col justify-end">
                        {/* Message Bubble - Official Style */}
                        <div className="bg-white p-3 rounded-lg rounded-tl-none shadow-sm relative text-sm text-[#111b21] max-w-[85%] self-start">
                            {/* Triangle "Tail" */}
                            <div className="absolute top-0 -left-2 w-0 h-0 border-t-[10px] border-t-white border-l-[10px] border-l-transparent"></div>

                            <p className="leading-relaxed">
                                As-salamu alaykum! 👋<br />
                                Need a ride to the airport or Bahrain? Let us know!
                            </p>
                            <span className="text-[10px] text-zinc-400 block text-right mt-1">
                                {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                            </span>
                        </div>
                    </div>

                    {/* Footer / Input Area */}
                    <div className="bg-[#f0f2f5] p-3 px-4 flex items-center gap-2">
                        <a
                            href="https://wa.me/966562471583"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 bg-[#25D366] hover:bg-[#20bd5a] text-white py-2.5 px-4 rounded-full font-semibold text-sm flex items-center justify-center gap-2 transition-all shadow-sm group"
                        >
                            <WhatsAppIcon className="w-5 h-5 fill-white" />
                            Start Chat
                            <Send className="w-4 h-4 ml-1 opacity-80 group-hover:translate-x-1 transition-transform" />
                        </a>
                    </div>
                </div>
            )}

            {/* Toggle Button (Official Green Circle) */}
            <div className="group relative flex items-center gap-3">
                {/* Tooltip Label (Only when button is closed) */}
                {!isOpen && (
                    <span className="bg-white text-zinc-800 text-sm font-semibold px-3 py-1.5 rounded-lg shadow-md border border-zinc-100 animate-in fade-in slide-in-from-right-2 duration-300 hidden md:block whitespace-nowrap">
                        Book a Ride
                    </span>
                )}

                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="bg-[#25D366] text-white p-4 rounded-full shadow-[0_4px_12px_rgba(37,211,102,0.4)] hover:shadow-[0_6px_16px_rgba(37,211,102,0.5)] hover:scale-105 transition-all flex items-center justify-center relative z-50"
                >
                    {isOpen ? (
                        <X className="w-8 h-8" />
                    ) : (
                        <>
                            <span className="absolute -top-1 -right-1 flex h-4 w-4">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-4 w-4 bg-red-500 border border-green-500"></span>
                            </span>
                            <WhatsAppIcon className="w-8 h-8 fill-white" />
                        </>
                    )}
                </button>
            </div>
        </div>
    );
}

// Official WhatsApp SVG Icon
function WhatsAppIcon({ className }: { className?: string }) {
    return (
        <svg
            viewBox="0 0 24 24"
            className={className}
            xmlns="http://www.w3.org/2000/svg"
        >
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
        </svg>
    );
}
