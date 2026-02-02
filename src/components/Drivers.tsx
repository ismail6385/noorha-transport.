export default function Drivers() {
    const team = [
        {
            name: "Ansal",
            role: "Senior Driver - Dammam",
            languages: "English, Arabic, Hindi",
            image: "/images/driver-ansal.png"
        },
        {
            name: "Siraj",
            role: "Team Lead - Al Khobar",
            languages: "English, Urdu, Arabic",
            image: "/images/driver-siraj.png"
        },
        {
            name: "Muhammad",
            role: "Expert Driver - Jubail",
            languages: "English, Arabic",
            image: "/images/driver-muhammad.png"
        },
        {
            name: "Ahmad",
            role: "Airport Specialist",
            languages: "English, Arabic, Urdu",
            image: "/images/driver-ahmad.png"
        },
    ];

    return (
        <section className="bg-white py-16 sm:py-24">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Left Side - Content */}
                    <div>
                        <h2 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl mb-6">
                            Great service is given by great people
                        </h2>
                        <p className="text-lg text-zinc-600 mb-8 leading-relaxed">
                            Each driver is carefully handpicked and vetted by our team to ensure 5-star service. Our drivers speak multiple languages and know every route in the Eastern Province.
                        </p>

                        <div className="space-y-4">
                            <div className="flex items-start gap-3">
                                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-vermilion/10 flex items-center justify-center mt-0.5">
                                    <svg className="w-3.5 h-3.5 text-vermilion" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                    </svg>
                                </div>
                                <p className="text-zinc-600">All drivers are background checked and verified</p>
                            </div>
                            <div className="flex items-start gap-3">
                                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-vermilion/10 flex items-center justify-center mt-0.5">
                                    <svg className="w-3.5 h-3.5 text-vermilion" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                    </svg>
                                </div>
                                <p className="text-zinc-600">Multilingual drivers for international travelers</p>
                            </div>
                            <div className="flex items-start gap-3">
                                <div className="flex-shrink-0 w-6 h-6 rounded-full bg-vermilion/10 flex items-center justify-center mt-0.5">
                                    <svg className="w-3.5 h-3.5 text-vermilion" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                                    </svg>
                                </div>
                                <p className="text-zinc-600">Local experts who know every route</p>
                            </div>
                        </div>
                    </div>

                    {/* Right Side - Photo Grid */}
                    <div className="grid grid-cols-2 gap-4">
                        {team.map((member, index) => (
                            <div key={index} className="relative group overflow-hidden rounded-xl">
                                <div className="aspect-[4/5]">
                                    <img
                                        src={member.image}
                                        alt={member.name}
                                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                                    />
                                    {/* Overlay */}
                                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                                    {/* Info on hover */}
                                    <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                                        <h3 className="text-white font-bold text-lg">{member.name}</h3>
                                        <p className="text-white/80 text-sm">{member.role}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
}
