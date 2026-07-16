'use client';

import React, { useState } from 'react';
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Mail, Send, Clock, ShieldCheck, HelpCircle } from "lucide-react";
import { SiDiscord } from 'react-icons/si';

export default function ContactUs() {
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [subject, setSubject] = useState('billing');
    const [message, setMessage] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name || !email || !message) return;

        setIsSubmitting(true);
        // Simulate API call
        setTimeout(() => {
            setIsSubmitting(false);
            setIsSubmitted(true);
            setName('');
            setEmail('');
            setMessage('');
        }, 1200);
    };

    return (
        <div className="min-h-screen bg-slate-50 selection:bg-blue-100 selection:text-blue-900">
            <Navbar />

            {/* Header Section */}
            <section className="pt-32 pb-16 relative overflow-hidden bg-white border-b border-slate-100">
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-blue-50/40 rounded-full blur-[120px] pointer-events-none translate-x-1/2 -translate-y-1/2" />
                <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-indigo-50/30 rounded-full blur-[100px] pointer-events-none -translate-x-1/2 translate-y-1/2" />

                <div className="max-w-4xl mx-auto px-4 relative z-10 text-center">
                    <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight mb-4">
                        Contact Support
                    </h1>
                    <p className="text-slate-500 font-medium text-lg max-w-xl mx-auto">
                        Need help with billing, features, or setting up the extension? We're here for you 24/7.
                    </p>
                </div>
            </section>

            {/* Main Content Grid */}
            <section className="py-16 md:py-24 bg-slate-50">
                <div className="max-w-6xl mx-auto px-4">
                    <div className="grid lg:grid-cols-12 gap-8 md:gap-12 items-stretch">
                        
                        {/* Left Side: Contact Form (7 cols) */}
                        <div className="lg:col-span-7 bg-white rounded-[2rem] p-8 md:p-12 shadow-[0_8px_30px_rgb(0,0,0,0.02)] border border-slate-100/80 flex flex-col justify-between">
                            <div>
                                <h2 className="text-2xl font-bold text-slate-900 mb-2">Send us a message</h2>
                                <p className="text-slate-500 text-sm mb-8 font-medium">Complete the form below and our team will get back to you shortly.</p>

                                {isSubmitted ? (
                                    <div className="bg-emerald-50 border border-emerald-200/80 rounded-2xl p-8 text-center my-6 animate-[fadeIn_0.5s_ease]">
                                        <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 mx-auto mb-4">
                                            <ShieldCheck className="w-6 h-6" />
                                        </div>
                                        <h3 className="text-lg font-bold text-slate-900 mb-2">Message Sent Successfully!</h3>
                                        <p className="text-slate-600 text-sm leading-relaxed mb-6">
                                            Thank you for reaching out. We have received your inquiry and our support team will reply to you within 12–24 hours.
                                        </p>
                                        <button 
                                            onClick={() => setIsSubmitted(false)}
                                            className="px-6 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-xs rounded-xl transition-all"
                                        >
                                            Send another message
                                        </button>
                                    </div>
                                ) : (
                                    <form onSubmit={handleSubmit} className="space-y-6">
                                        <div className="grid sm:grid-cols-2 gap-6">
                                            <div>
                                                <label htmlFor="name" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Your Name</label>
                                                <input 
                                                    id="name"
                                                    type="text" 
                                                    required
                                                    value={name}
                                                    onChange={(e) => setName(e.target.value)}
                                                    placeholder="John Doe" 
                                                    className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 text-sm focus:outline-none focus:border-blue-500 focus:bg-white transition-all font-medium"
                                                />
                                            </div>
                                            <div>
                                                <label htmlFor="email" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Email Address</label>
                                                <input 
                                                    id="email"
                                                    type="email" 
                                                    required
                                                    value={email}
                                                    onChange={(e) => setEmail(e.target.value)}
                                                    placeholder="john@example.com" 
                                                    className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 text-sm focus:outline-none focus:border-blue-500 focus:bg-white transition-all font-medium"
                                                />
                                            </div>
                                        </div>

                                        <div>
                                            <label htmlFor="subject" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">Subject</label>
                                            <select 
                                                id="subject"
                                                value={subject}
                                                onChange={(e) => setSubject(e.target.value)}
                                                className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-sm focus:outline-none focus:border-blue-500 focus:bg-white transition-all font-semibold"
                                            >
                                                <option value="billing">Billing & Subscriptions (Refunds)</option>
                                                <option value="technical">Technical Support (Extension)</option>
                                                <option value="discord">Discord Role Unlock</option>
                                                <option value="other">General Feedback / Inquiries</option>
                                            </select>
                                        </div>

                                        <div>
                                            <label htmlFor="message" className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-2">How can we help?</label>
                                            <textarea 
                                                id="message"
                                                rows={5} 
                                                required
                                                value={message}
                                                onChange={(e) => setMessage(e.target.value)}
                                                placeholder="Describe your issue or question in detail..." 
                                                className="w-full px-4 py-3.5 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 placeholder:text-slate-400 text-sm focus:outline-none focus:border-blue-500 focus:bg-white transition-all font-medium resize-none"
                                            />
                                        </div>

                                        <button 
                                            type="submit" 
                                            disabled={isSubmitting}
                                            className="w-full flex items-center justify-center gap-2.5 px-6 py-4 bg-[#4F71E5] hover:bg-blue-600 text-white font-bold rounded-xl transition-all shadow-lg shadow-blue-500/25 active:scale-98 disabled:opacity-70 disabled:pointer-events-none"
                                        >
                                            {isSubmitting ? (
                                                <>
                                                    <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                                    <span>Sending Message...</span>
                                                </>
                                            ) : (
                                                <>
                                                    <Send className="w-[18px] h-[18px]" />
                                                    <span>Send Message</span>
                                                </>
                                            )}
                                        </button>
                                    </form>
                                )}
                            </div>
                        </div>

                        {/* Right Side: FAQ & Sidebar details (5 cols) */}
                        <div className="lg:col-span-5 flex flex-col gap-6 justify-between">
                            
                            {/* Contact Card */}
                            <div className="bg-[#0B101E] border border-slate-800 rounded-[2rem] p-8 text-white relative overflow-hidden group">
                                <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
                                
                                <h3 className="text-xl font-bold mb-6">Direct Support</h3>
                                <div className="space-y-6">
                                    <div className="flex gap-4 items-start">
                                        <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center text-blue-400 shrink-0">
                                            <Mail className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-slate-300 text-xs uppercase tracking-wider mb-1">Email us at</h4>
                                            <a href="mailto:support@examghost.com" className="text-white font-bold hover:text-blue-400 transition-colors text-[15px]">support@examghost.com</a>
                                        </div>
                                    </div>
                                    <div className="flex gap-4 items-start">
                                        <div className="w-10 h-10 rounded-xl bg-[#5865F2]/20 flex items-center justify-center text-[#5865F2] shrink-0">
                                            <SiDiscord className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-slate-300 text-xs uppercase tracking-wider mb-1">Community Support</h4>
                                            <a href="#" className="text-white font-bold hover:text-[#5865F2] transition-colors text-[15px]">Join Discord Support Channel</a>
                                        </div>
                                    </div>
                                    <div className="flex gap-4 items-start">
                                        <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center text-blue-400 shrink-0">
                                            <Clock className="w-5 h-5" />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-slate-300 text-xs uppercase tracking-wider mb-1">Response Time</h4>
                                            <p className="text-slate-400 text-sm font-medium">Usually under 12 hours (24/7 coverage)</p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* FAQ Quick Links */}
                            <div className="bg-white rounded-[2rem] p-8 border border-slate-100/80 shadow-[0_8px_30px_rgb(0,0,0,0.02)] flex-1">
                                <h3 className="text-lg font-bold text-slate-800 mb-6 flex items-center gap-2">
                                    <HelpCircle className="w-5 h-5 text-blue-500" />
                                    <span>Quick Billing Answers</span>
                                </h3>

                                <div className="space-y-5">
                                    <div>
                                        <h4 className="font-bold text-slate-800 text-sm mb-1.5">How do I cancel my subscription?</h4>
                                        <p className="text-xs text-slate-500 leading-relaxed font-medium">
                                            You can cancel your subscription instantly inside your dashboard or by clicking the Manage Subscription link in your Dodo Payments confirmation email.
                                        </p>
                                    </div>
                                    <div className="w-full h-px bg-slate-100" />
                                    <div>
                                        <h4 className="font-bold text-slate-800 text-sm mb-1.5">Are my payments secure?</h4>
                                        <p className="text-xs text-slate-500 leading-relaxed font-medium">
                                            Yes, all payments are securely processed by Dodo Payments using banking-grade SSL encryption. We never store or see your credit card details.
                                        </p>
                                    </div>
                                    <div className="w-full h-px bg-slate-100" />
                                    <div>
                                        <h4 className="font-bold text-slate-800 text-sm mb-1.5">Can I request a refund?</h4>
                                        <p className="text-xs text-slate-500 leading-relaxed font-medium">
                                            Yes! We provide refunds within 14 days of purchase if you have not used the premium features. Check our <a href="/refund" className="text-blue-500 hover:underline">Refund Policy</a> page for details.
                                        </p>
                                    </div>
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
