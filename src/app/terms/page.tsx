import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
    title: "Terms of Service | ExamGhost AI",
    description: "Terms and conditions of use for ExamGhost AI extension and website.",
};

export default function TermsOfService() {
    return (
        <div className="min-h-screen bg-slate-50 selection:bg-blue-100 selection:text-blue-900">
            <Navbar />

            {/* Header Section */}
            <section className="pt-32 pb-16 relative overflow-hidden bg-white border-b border-slate-100">
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-50/40 rounded-full blur-[120px] pointer-events-none translate-x-1/2 -translate-y-1/2" />
                <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-indigo-50/30 rounded-full blur-[100px] pointer-events-none -translate-x-1/2 translate-y-1/2" />

                <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
                    <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
                        Terms of Service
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
                            Welcome to ExamGhost AI. These Terms of Service ("Terms") govern your access to and use of the ExamGhost AI website (the "Site") and the ExamGhost AI browser extension (the "Service"). By accessing or using our Service, you agree to be bound by these Terms.
                        </p>

                        <div className="space-y-10">
                            <div>
                                <h2 className="text-xl font-bold text-slate-900 mb-4">1. Acceptance of Terms</h2>
                                <p className="text-slate-600 leading-relaxed">
                                    By purchasing a subscription, downloading the extension, or browsing the Site, you represent that you have read, understood, and agree to follow these Terms. If you do not agree, you must immediately terminate use of the Service.
                                </p>
                            </div>

                            <hr className="border-slate-100" />

                            <div>
                                <h2 className="text-xl font-bold text-slate-900 mb-4">2. Description of Service</h2>
                                <p className="text-slate-600 leading-relaxed">
                                    ExamGhost AI provides an artificial intelligence study assistant via a browser extension, designed to process question text locally from web pages and deliver answers, step-by-step explanations, and solutions. The Service is provided on an "as is" and "as available" basis.
                                </p>
                            </div>

                            <hr className="border-slate-100" />

                            <div>
                                <h2 className="text-xl font-bold text-slate-900 mb-4">3. Subscriptions, Payments & Free Trial</h2>
                                <p className="text-slate-600 leading-relaxed mb-3">
                                    We offer a Premium subscription tier for unlimited queries and advanced capabilities:
                                </p>
                                <ul className="list-disc pl-6 text-slate-600 space-y-2">
                                    <li><strong>Pricing:</strong> The current pricing for the Premium Plan is $7.99/month (or as displayed at checkout). Prices are subject to change.</li>
                                    <li><strong>7-Day Free Trial:</strong> Your Premium subscription includes a 7-day free trial. If you cancel before the trial expires, you will not be charged.</li>
                                    <li><strong>Merchant of Record:</strong> Our order process is conducted by our online reseller Dodo Payments. Dodo Payments is the Merchant of Record for all our orders. They handle customer billing inquiries, transactions, and taxes.</li>
                                    <li><strong>Billing:</strong> Subscriptions are billed on a recurring monthly basis. You can cancel your subscription at any time via your account dashboard or checkout link.</li>
                                </ul>
                            </div>

                            <hr className="border-slate-100" />

                            <div>
                                <h2 className="text-xl font-bold text-slate-900 mb-4">4. Academic Integrity & Fair Use</h2>
                                <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl text-amber-900 text-sm leading-relaxed mb-4">
                                    <strong>IMPORTANT NOTICE:</strong> ExamGhost AI is created for tutoring, study aid, reference, and educational purposes. We strongly advocate for academic honesty. By using this service, you acknowledge that you are responsible for obeying your school, university, or organization's academic integrity policies. We are not liable for any disciplinary actions, academic penalties, or negative consequences resulting from your use of the Service.
                                </div>
                            </div>

                            <hr className="border-slate-100" />

                            <div>
                                <h2 className="text-xl font-bold text-slate-900 mb-4">5. Permitted Use & Limitations</h2>
                                <p className="text-slate-600 leading-relaxed mb-3">
                                    When using the Service, you agree NOT to:
                                </p>
                                <ul className="list-disc pl-6 text-slate-600 space-y-2">
                                    <li>Attempt to reverse-engineer the browser extension or bypass licensing parameters.</li>
                                    <li>Use automation scripts or bots to spam queries to our backend servers.</li>
                                    <li>Share your premium account key or session tokens with third parties.</li>
                                </ul>
                            </div>

                            <hr className="border-slate-100" />

                            <div>
                                <h2 className="text-xl font-bold text-slate-900 mb-4">6. Disclaimer of Warranties</h2>
                                <p className="text-slate-600 leading-relaxed">
                                    WE PROVIDE THE SERVICE "AS IS" WITHOUT WARRANTIES OF ANY KIND, EITHER EXPRESS OR IMPLIED. WE DO NOT WARRANT THAT THE SERVICE WILL BE UNINTERRUPTED, COMPLETELY ERROR-FREE, OR 100% ACCURATE IN ITS SOLUTIONS. YOU ASSUME ALL RISK RELATED TO THE USE OF THE AI ASSISTANCE.
                                </p>
                            </div>

                            <hr className="border-slate-100" />

                            <div>
                                <h2 className="text-xl font-bold text-slate-900 mb-4">7. Limitation of Liability</h2>
                                <p className="text-slate-600 leading-relaxed">
                                    IN NO EVENT SHALL EXAMGHOST AI, ITS DIRECTORS, EMPLOYEES, OR AGENTS BE LIABLE FOR ANY INDIRECT, SPECIAL, INCIDENTAL, OR CONSEQUENTIAL DAMAGES ARISING OUT OF YOUR USE OF THE SERVICE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGES. OUR TOTAL LIABILITY IS LIMITED TO THE AMOUNT PAID BY YOU FOR THE SERVICE IN THE PRECEDING MONTH.
                                </p>
                            </div>

                            <hr className="border-slate-100" />

                            <div>
                                <h2 className="text-xl font-bold text-slate-900 mb-4">8. Governing Law</h2>
                                <p className="text-slate-600 leading-relaxed">
                                    These Terms shall be governed by and construed in accordance with the laws of the jurisdiction where our company is registered, without regard to conflict of law principles.
                                </p>
                            </div>

                            <hr className="border-slate-100" />

                            <div>
                                <h2 className="text-xl font-bold text-slate-900 mb-4">9. Contact Us</h2>
                                <p className="text-slate-600 leading-relaxed">
                                    If you need clarification on these Terms, please contact us:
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
