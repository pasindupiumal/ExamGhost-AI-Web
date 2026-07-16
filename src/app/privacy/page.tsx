import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
    title: "Privacy Policy | ExamGhost AI",
    description: "Privacy policy and data collection practices for ExamGhost AI extension and website.",
};

export default function PrivacyPolicy() {
    return (
        <div className="min-h-screen bg-slate-50 selection:bg-blue-100 selection:text-blue-900">
            <Navbar />

            {/* Header Section */}
            <section className="pt-32 pb-16 relative overflow-hidden bg-white border-b border-slate-100">
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-50/40 rounded-full blur-[120px] pointer-events-none translate-x-1/2 -translate-y-1/2" />
                <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-indigo-50/30 rounded-full blur-[100px] pointer-events-none -translate-x-1/2 translate-y-1/2" />

                <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
                    <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
                        Privacy Policy
                    </h1>
                    <p className="text-slate-500 font-medium text-lg">
                        Last updated: July 16, 2026
                    </p>
                </div>
            </section>

            {/* Content Section */}
            <section className="py-16 md:py-24 bg-slate-50">
                <div className="max-w-3xl mx-auto px-4">
                    <div className="bg-white rounded-[2rem] p-8 md:p-12 shadow-[0_8px_30px_rgb(0,0,0,0.02)] border border-slate-100/80 prose prose-slate max-w-none">
                        
                        <p className="text-slate-600 leading-relaxed mb-8">
                            At ExamGhost AI ("we", "our", or "us"), we are committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use the ExamGhost AI browser extension.
                        </p>

                        <div className="space-y-10">
                            <div>
                                <h2 className="text-xl font-bold text-slate-900 mb-4">1. Information We Collect</h2>
                                <p className="text-slate-600 leading-relaxed mb-3">
                                    We collect information to provide a seamless and undetectable quiz assistance service:
                                </p>
                                <ul className="list-disc pl-6 text-slate-600 space-y-2">
                                    <li><strong>Account Information:</strong> When you purchase a Premium plan via our payment provider Dodo Payments, we receive account metadata such as your email address and subscription status. We do not store or process your credit card details; those are securely managed by Dodo Payments.</li>
                                    <li><strong>Usage Data:</strong> When you request assistance on a quiz question, the extension transmits the text of the active question to our secure AI processing servers. This transmission is encrypted and processed in-memory to generate responses.</li>
                                    <li><strong>Extension Permissions:</strong> The extension requires permissions to access active tab contents to extract question text. This data is only processed locally on your machine and sent to our secure API for answering. It is never logged permanently or linked to your identity.</li>
                                </ul>
                            </div>

                            <hr className="border-slate-100" />

                            <div>
                                <h2 className="text-xl font-bold text-slate-900 mb-4">2. How We Use Your Information</h2>
                                <p className="text-slate-600 leading-relaxed mb-3">
                                    We use the information we collect for the following purposes:
                                </p>
                                <ul className="list-disc pl-6 text-slate-600 space-y-2">
                                    <li>To generate accurate answers and step-by-step explanations for your study questions.</li>
                                    <li>To verify subscription status and validate active user licenses.</li>
                                    <li>To provide customer support and respond to inquiries sent to our support desk.</li>
                                    <li>To monitor, analyze, and optimize performance of the extension and API scaling.</li>
                                </ul>
                            </div>

                            <hr className="border-slate-100" />

                            <div>
                                <h2 className="text-xl font-bold text-slate-900 mb-4">3. Data Retention and Deletion</h2>
                                <p className="text-slate-600 leading-relaxed">
                                    Quiz queries sent to our API are processed dynamically and are not stored in any permanent database log. Your billing information and user email are stored as long as your subscription is active. You may request account deletion at any time by contacting us at <a href="mailto:support@examghost.com" className="text-blue-600 hover:underline">support@examghost.com</a>. Upon request, all associated user data will be deleted immediately.
                                </p>
                            </div>

                            <hr className="border-slate-100" />

                            <div>
                                <h2 className="text-xl font-bold text-slate-900 mb-4">4. Third-Party Services</h2>
                                <p className="text-slate-600 leading-relaxed mb-3">
                                    We utilize trusted third-party providers for processing payments and ensuring smooth service operation:
                                </p>
                                <ul className="list-disc pl-6 text-slate-600 space-y-2">
                                    <li><strong>Dodo Payments:</strong> We use Dodo Payments to handle subscription billing, checkout, and refunds. You can review their privacy policy at checkout or on their official website.</li>
                                    <li><strong>AI API Providers:</strong> We route encrypted queries to our inference nodes. None of your personally identifiable information is sent to third-party AI models.</li>
                                </ul>
                            </div>

                            <hr className="border-slate-100" />

                            <div>
                                <h2 className="text-xl font-bold text-slate-900 mb-4">5. Security of Your Data</h2>
                                <p className="text-slate-600 leading-relaxed">
                                    We implement standard SSL/TLS encryption for all data in transit. We prioritize protecting your account credentials and request transmission tokens. However, please be aware that no security method is 100% immune to breaches, and we advise caution.
                                </p>
                            </div>

                            <hr className="border-slate-100" />

                            <div>
                                <h2 className="text-xl font-bold text-slate-900 mb-4">6. Cookies and Tracking</h2>
                                <p className="text-slate-600 leading-relaxed">
                                    We use essential cookies strictly to maintain user sessions and authentication status. We do not use third-party tracking pixels or advertise to our users.
                                </p>
                            </div>

                            <hr className="border-slate-100" />

                            <div>
                                <h2 className="text-xl font-bold text-slate-900 mb-4">7. Contact Us</h2>
                                <p className="text-slate-600 leading-relaxed">
                                    If you have any questions or concerns about this Privacy Policy, please reach out to us:
                                </p>
                                <div className="mt-4 bg-slate-50 p-4 rounded-xl border border-slate-100 inline-block">
                                    <span className="font-semibold text-slate-800">Email: </span>
                                    <a href="mailto:support@examghost.com" className="text-blue-600 hover:underline">support@examghost.com</a>
                                </div>
                            </div>
                        </div>

                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
