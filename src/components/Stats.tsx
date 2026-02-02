export default function Stats() {
    const stats = [
        { id: 1, value: '2,500,000+', label: 'Happy Riders' },
        { id: 2, value: '50+', label: 'Cities Covered' },
        { id: 3, value: '1,000+', label: 'Professional Drivers' },
        { id: 4, value: '3,000+', label: 'Airport Transfers' },
    ]

    return (
        <section className="bg-gradient-vermilion-dark py-16 sm:py-20">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                        We accomplish missions
                    </h2>
                </div>

                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                    {stats.map((stat) => (
                        <div key={stat.id} className="text-center">
                            <div className="text-4xl sm:text-5xl font-bold text-white mb-2">
                                {stat.value}
                            </div>
                            <div className="text-base text-white/80">
                                {stat.label}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    )
}
