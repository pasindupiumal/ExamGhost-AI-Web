import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

export const metadata = {
    title: "Refund & Cancellation Policy | ExamGhost AI",
    description: "Refund and subscription cancellation terms for ExamGhost AI.",
};

export default function RefundPolicy() {
    return (
        <div className="min-h-screen bg-slate-50 selection:bg-blue-100 selection:text-blue-900">
            <Navbar />

            {/* Header Section */}
            <section className="pt-32 pb-16 relative overflow-hidden bg-white border-b border-slate-100">
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-50/40 rounded-full blur-[120px] pointer-events-none translate-x-1/2 -translate-y-1/2" />
                <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-indigo-50/30 rounded-full blur-[100px] pointer-events-none -translate-x-1/2 translate-y-1/2" />

                <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
                    <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
                        Refund & Cancellation Policy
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
                            Thank you for subscribing to ExamGhost AI. We want to ensure that our customers have a transparent and fair experience with our billing and subscriptions. This policy describes how cancellations and refunds are handled in partnership with our checkout platform, Dodo Payments.
                        </p>

                        <div className="space-y-10">
                            <div>
                                <h2 className="text-xl font-bold text-slate-900 mb-4">1. Free Trial Cancellation</h2>
                                <p className="text-slate-600 leading-relaxed">
                                    Our Premium subscription begins with a 7-day free trial. If you cancel your subscription at any point within the first 7 days, your card will not be charged. You can cancel easily via your user dashboard or by accessing the customer billing portal provided in your subscription email.
                                </p>
                            </div>

                            <hr className="border-slate-100" />

                            <div>
                                <h2 className="text-xl font-bold text-slate-900 mb-4">2. Subscription Renewal & Cancellation</h2>
                                <p className="text-slate-600 leading-relaxed">
                                    After the trial period, subscriptions are auto-renewed and billed monthly ($7.99/mo) unless canceled before the next renewal date. You may cancel at any time. When you cancel, you will maintain access to all Premium features until the end of your current billing period, after which your account will revert to the Free tier.
                                </p>
                            </div>

                            <hr className="border-slate-100" />

                            <div>
                                <h2 className="text-xl font-bold text-slate-900 mb-4">3. Refund Eligibility</h2>
                                <p className="text-slate-600 leading-relaxed mb-3">
                                    Because ExamGhost AI provides digital software keys and immediate access to server resources, standard monthly subscription payments are generally non-refundable. However, we offer refunds under the following specific conditions:
                                </p>
                                <ul className="list-disc pl-6 text-slate-600 space-y-2">
                                    <li><strong>14-Day Window:</strong> If you are charged and realize you no longer need the product, you may request a refund within 14 days of the initial subscription charge, provided you have not used the premium extension features (meaning 0 solves used on your account).</li>
                                    <li><strong>Technical Issues:</strong> If you experience technical errors preventing the extension from functioning (such as sustained API downtime) that our team is unable to resolve within 72 hours, we will issue a full refund for that billing month.</li>
                                    <li><strong>Billing Errors:</strong> In the event of a double-charge or billing discrepancy, we will issue an immediate refund for the erroneous charge.</li>
                                </ul>
                            </div>

                            <hr className="border-slate-100" />

                            <div>
                                <h2 className="text-xl font-bold text-slate-900 mb-4">4. How to Request a Refund</h2>
                                <p className="text-slate-600 leading-relaxed mb-3">
                                    To request a refund, please follow these steps:
                                </p>
                                <ol className="list-decimal pl-6 text-slate-600 space-y-2">
                                    <li>Email us at <a href="mailto:support@examghost.com" className="text-blue-600 hover:underline">support@examghost.com</a>.</li>
                                    <li>Use the subject line "Refund Request - [Your Account Email]".</li>
                                    <li>Provide a brief explanation of why you are requesting a refund.</li>
                                </ol>
                                <p className="text-slate-600 leading-relaxed mt-3">
                                    Our billing team will review your account status and respond within 24 to 48 hours. If approved, refunds are credited back to your original payment method via Dodo Payments and typically take 5-10 business days to appear on your bank statement.
                                </p>
                            </div>

                            <hr className="border-slate-100" />

                            <div>
                                <h2 className="text-xl font-bold text-slate-900 mb-4">5. Chargebacks</h2>
                                <p className="text-slate-600 leading-relaxed">
                                    We encourage you to contact support directly to resolve any billing issues or requests. Initiating a bank chargeback without contacting our support desk first will result in immediate and permanent termination of your ExamGhost account.
                                </p>
                            </div>

                            <hr className="border-slate-100" />

                            <div>
                                <h2 className="text-xl font-bold text-slate-900 mb-4">6. Contact Information</h2>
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
