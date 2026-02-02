const testimonials = [
    {
        body: "Noorha Transport was able to help me out of a very bad situation. It was 11:00 at night and I needed a driver to get me across the Causeway to the Bahrain airport. With no notice, they were able to get me a driver in 20 minutes.",
        author: {
            name: "Jeff Robbie",
            location: "Local Guide",
            imageUrl: "/images/customer-jeff.png",
        },
    },
    {
        body: "An overall great experience. They communicated quickly and clearly via WhatsApp. The vehicle was fresh and clean. The driver was helpful, especially when crossing the Bahrain border.",
        author: {
            name: "Ashley Gray",
            location: "Traveler",
            imageUrl: "/images/customer-ashley.png",
        },
    },
    {
        body: "The service is first-class, from the initial contact, through the booking and confirmation via WhatsApp, to the punctual pickup from the hotel. Highly recommended!",
        author: {
            name: "Tobias Schmidt",
            location: "Local Guide",
            imageUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200&h=200",
        },
    },
    {
        body: "We had a wonderful trip today from our hotel in Bahrain to the train station in Dammam. The driver was on time and taxi was very comfy. Border crossing went very smoothly.",
        author: {
            name: "Ruth Kingston",
            location: "Local Guide",
            imageUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200&h=200",
        },
    },
];

export default function Testimonials() {
    return (
        <section className="bg-zinc-50 py-16 sm:py-24">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
                        2,500,000+ happy riders every year
                    </h2>
                    <p className="mt-4 text-lg text-zinc-600">
                        See what travelers are saying about Noorha Transport
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {testimonials.map((testimonial, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-xl p-6 shadow-sm hover:shadow-lg transition-shadow duration-300"
                        >
                            {/* Author Photo */}
                            <div className="flex items-center gap-4 mb-4">
                                <img
                                    className="h-12 w-12 rounded-full object-cover"
                                    src={testimonial.author.imageUrl}
                                    alt={testimonial.author.name}
                                />
                                <div>
                                    <div className="font-semibold text-zinc-900">{testimonial.author.name}</div>
                                    <div className="text-sm text-zinc-500">{testimonial.author.location}</div>
                                </div>
                            </div>

                            {/* Stars */}
                            <div className="flex gap-1 mb-3">
                                {[...Array(5)].map((_, i) => (
                                    <svg key={i} className="h-4 w-4 text-yellow-400 fill-current" viewBox="0 0 20 20">
                                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                                    </svg>
                                ))}
                            </div>

                            {/* Quote */}
                            <p className="text-zinc-600 text-sm leading-relaxed">
                                "{testimonial.body}"
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
