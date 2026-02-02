import Image from "next/image";

export default function About() {
    return (
        <section id="about" className="overflow-hidden bg-white py-24 sm:py-32">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="mx-auto grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 sm:gap-y-20 lg:mx-0 lg:max-w-none lg:grid-cols-2">
                    <div className="lg:pr-8 lg:pt-4">
                        <div className="lg:max-w-lg">
                            <h2 className="text-base font-semibold leading-7 text-vermilion">Why Choose Us</h2>
                            <p className="mt-2 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
                                Dedicated to Delivering Excellence
                            </p>
                            <p className="mt-6 text-lg leading-8 text-zinc-600">
                                At Noorha Transport, we combine decades of industry experience with cutting-edge technology to offer seamless logistics solutions.
                            </p>
                            <dl className="mt-10 max-w-xl space-y-8 text-base leading-7 text-zinc-600">
                                <div className="relative pl-9">
                                    <dt className="inline font-semibold text-zinc-900">
                                        <svg className="absolute left-1 top-1 h-5 w-5 text-vermilion" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                                            <path fillRule="evenodd" d="M10 1a4.5 4.5 0 00-4.5 4.5V9H5a2 2 0 00-2 2v6a2 2 0 002 2h10a2 2 0 002-2v-6a2 2 0 00-2-2h-.5V5.5A4.5 4.5 0 0010 1zm3 8V5.5a3 3 0 10-6 0V9h6z" clipRule="evenodd" />
                                        </svg>
                                        Safety First.
                                    </dt>
                                    <dd className="inline"> Your cargo's safety is our top priority. We adhere to strict safety protocols at every step.</dd>
                                </div>
                                <div className="relative pl-9">
                                    <dt className="inline font-semibold text-zinc-900">
                                        <svg className="absolute left-1 top-1 h-5 w-5 text-vermilion" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm.75-11.25a.75.75 0 00-1.5 0v2.5h-2.5a.75.75 0 000 1.5h2.5v2.5a.75.75 0 001.5 0v-2.5h2.5a.75.75 0 000-1.5h-2.5v-2.5z" clipRule="evenodd" />
                                        </svg>
                                        24/7 Support.
                                    </dt>
                                    <dd className="inline"> Our dedicated support team is available around the clock to assist you with tracking and inquiries.</dd>
                                </div>
                                <div className="relative pl-9">
                                    <dt className="inline font-semibold text-zinc-900">
                                        <svg className="absolute left-1 top-1 h-5 w-5 text-vermilion" viewBox="0 0 20 20" fill="currentColor" aria-hidden="true">
                                            <path fillRule="evenodd" d="M10 2a8 8 0 100 16 8 8 0 000-16zM5.94 10.56a.75.75 0 011.06-1.06l1.248 1.247 4.233-5.08a.75.75 0 011.127.939l-4.743 5.692a.75.75 0 01-1.116.01L5.94 10.56z" clipRule="evenodd" />
                                        </svg>
                                        On-Time Delivery.
                                    </dt>
                                    <dd className="inline"> We understand the value of time. Our optimized routes ensure your shipments arrive on schedule.</dd>
                                </div>
                            </dl>
                        </div>
                    </div>
                    <div className="flex items-start justify-end lg:order-last">
                        {/* Placeholder for an image - using a colored div pattern for now */}
                        <div className="relative aspect-[4/3] w-[36rem] max-w-none rounded-xl bg-zinc-100 shadow-xl ring-1 ring-zinc-400/10 sm:w-[57rem]">
                            <div className="absolute inset-0 flex items-center justify-center text-zinc-300">
                                <svg className="h-24 w-24" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                </svg>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
