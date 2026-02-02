import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata = {
    title: "Privacy Policy | Noorha Transport",
    description: "Privacy Policy outlining how Noorha Transport collects, uses, and protects your personal information."
};

export default function PrivacyPolicy() {
    return (
        <main className="min-h-screen bg-white">
            <Navbar />
            <div className="relative isolate pt-24 pb-12">
                <div className="mx-auto max-w-7xl px-6 lg:px-8 mt-4 mb-8">
                    <Breadcrumbs items={[{ label: "Privacy Policy" }]} />
                </div>

                <div className="bg-zinc-50 py-24 sm:py-32 border-b border-zinc-200">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <h1 className="text-4xl font-bold tracking-tight text-zinc-900 sm:text-6xl">Privacy Policy</h1>
                        <p className="mt-6 text-lg leading-8 text-zinc-600">
                            Last Updated: January 2026
                        </p>
                    </div>
                </div>

                <div className="mx-auto max-w-7xl px-6 lg:px-8 py-16">
                    <div className="prose prose-lg text-zinc-600 max-w-none">
                        <p className="lead text-xl text-black font-semibold mb-8">
                            At Noorha Transport, we respect your privacy and are committed to protecting your personal data. This privacy policy will inform you as to how we look after your personal data when you visit our website and tell you about your privacy rights.
                        </p>

                        <h3 className="text-2xl font-bold text-black mt-8 mb-4">1. Information We Collect</h3>
                        <p>We may collect, use, store and transfer different kinds of personal data about you which we have grouped together follows:</p>
                        <ul className="list-disc pl-6 space-y-2 mt-4 mb-8">
                            <li><strong>Identity Data:</strong> includes first name, last name, username or similar identifier.</li>
                            <li><strong>Contact Data:</strong> includes billing address, delivery address, email address and telephone numbers.</li>
                            <li><strong>Transaction Data:</strong> includes details about payments to and from you and other details of services you have purchased from us.</li>
                            <li><strong>Technical Data:</strong> includes internet protocol (IP) address, your login data, browser type and version, time zone setting and location.</li>
                        </ul>

                        <h3 className="text-2xl font-bold text-black mt-8 mb-4">2. How We Use Your Personal Data</h3>
                        <p>We will only use your personal data when the law allows us to. Most commonly, we will use your personal data in the following circumstances:</p>
                        <ul className="list-disc pl-6 space-y-2 mt-4 mb-8">
                            <li>Where we need to perform the contract we are about to enter into or have entered into with you (e.g., booking a taxi).</li>
                            <li>Where it is necessary for our legitimate interests (or those of a third party) and your interests and fundamental rights do not override those interests.</li>
                            <li>Where we need to comply with a legal or regulatory obligation.</li>
                        </ul>

                        <h3 className="text-2xl font-bold text-black mt-8 mb-4">3. Data Security</h3>
                        <p>
                            We have put in place appropriate security measures to prevent your personal data from being accidentally lost, used or accessed in an unauthorized way, altered or disclosed. In addition, we limit access to your personal data to those employees, agents, contractors and other third parties who have a business need to know.
                        </p>

                        <h3 className="text-2xl font-bold text-black mt-8 mb-4">4. Data Retention</h3>
                        <p>
                            We will only retain your personal data for as long as necessary to fulfill the purposes we collected it for, including for the purposes of satisfying any legal, accounting, or reporting requirements.
                        </p>

                        <h3 className="text-2xl font-bold text-black mt-8 mb-4">5. Contact Details</h3>
                        <p>
                            If you have any questions about this privacy policy or our privacy practices, please contact us at: <a href="mailto:booking@noorhatransport.com" className="text-vermilion font-bold">booking@noorhatransport.com</a> or via WhatsApp at <strong>+966 56 247 1583</strong>.
                        </p>
                    </div>
                </div>
            </div>
            <Footer />
        </main>
    );
}
