import { Building2, Briefcase, Plane, User } from "lucide-react";

const partners = [
    {
        title: "1500+ hotels",
        subtitle: "offer a better customer experience",
        description: "In just a few minutes you can set up our free automated transfer solution and start giving your guests the best possible welcome experience while earning extra revenue.",
        icon: Building2,
    },
    {
        title: "800+ vacation rentals",
        subtitle: "automate transfers and boost earnings",
        description: "Streamline your transfer arrangements while increasing your earnings per apartment.",
        icon: Building2,
    },
    {
        title: "20+ travel companies",
        subtitle: "expand their services",
        description: "With effortless integration and available white label solutions, offer your clients access to a superior transfer experience. Plus, you’ll learn more about your clients, increase NPS, and boost your revenue.",
        icon: Plane,
    },
    {
        title: "1000+ professional drivers",
        subtitle: "in our family of Welcomers",
        description: "We help you earn money as a driver by connecting you with travellers who want to feel at home in your city. Schedule quality rides in advance, get paid weekly, and work when it’s convenient for you. Download our Driver app today:",
        icon: User,
    },
];

export default function Partners() {
    return (
        <section className="bg-white py-24 sm:py-32 border-t border-zinc-100">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto max-w-2xl text-center mb-16">
                    <h2 className="text-3xl font-bold tracking-tight text-black sm:text-4xl">
                        Eastern Province's Trusted Transport Partner
                    </h2>
                    <p className="mt-4 text-lg leading-8 text-zinc-600">
                        We help businesses and travelers in Dammam, Khobar, and Jubail with reliable transportation solutions for cross-border travel, airport transfers, and intercity journeys.
                    </p>
                </div>

                <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
                    {partners.map((item, index) => (
                        <div key={index} className="flex flex-col rounded-3xl bg-zinc-50 p-8 sm:p-10 transition-colors hover:bg-zinc-100">
                            <div className="flex items-center gap-4 mb-4">
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-vermilion text-white shadow-lg">
                                    <item.icon className="h-6 w-6" />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-black">{item.title}</h3>
                                    <p className="text-sm font-medium text-vermilion">{item.subtitle}</p>
                                </div>
                            </div>
                            <p className="flex-1 text-base leading-7 text-zinc-600">
                                {item.description}
                            </p>
                            <div className="mt-6">
                                <a href="#" className="text-sm font-semibold leading-6 text-black hover:text-vermilion">
                                    Learn more <span aria-hidden="true">→</span>
                                </a>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
