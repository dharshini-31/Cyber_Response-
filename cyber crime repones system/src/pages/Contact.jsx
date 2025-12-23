import { useState, useEffect } from "react";
import { Mail, Phone, MapPin, Send, Loader, MessageSquare, Clock, Sparkles } from "lucide-react";
import { saveContactMessage } from "../firebase/db";
import { useAuth } from "../context/AuthContext";

const Contact = () => {
    const { currentUser, userProfile } = useAuth();
    const [loading, setLoading] = useState(false);
    const [sent, setSent] = useState(false);

    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        message: ""
    });

    useEffect(() => {
        if (userProfile) {
            const names = (userProfile.fullName || "").split(" ");
            setFormData(prev => ({
                ...prev,
                firstName: names[0] || "",
                lastName: names.length > 1 ? names.slice(1).join(" ") : "",
                email: userProfile.email || currentUser.email || ""
            }));
        } else if (currentUser) {
            setFormData(prev => ({
                ...prev,
                email: currentUser.email || ""
            }));
        }
    }, [userProfile, currentUser]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            await saveContactMessage({
                ...formData,
                userId: currentUser ? currentUser.uid : null,
                userName: userProfile ? userProfile.fullName : `${formData.firstName} ${formData.lastName}`
            });
            setSent(true);
            setFormData(prev => ({ ...prev, message: "" }));
        } catch (error) {
            console.error(error);
            alert("Failed to send message. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-black p-6 md:p-12 relative overflow-hidden">
            {/* Background Effects */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20"></div>
            <div className="absolute top-0 left-1/3 w-96 h-96 bg-purple-600/10 rounded-full blur-[120px]"></div>
            <div className="absolute bottom-0 right-1/3 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px]"></div>

            <div className="max-w-6xl mx-auto relative z-10">
                {/* Header */}
                <div className="text-center mb-16">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 backdrop-blur-sm mb-6">
                        <Sparkles className="w-4 h-4 text-purple-400" />
                        <span className="text-sm font-bold text-purple-400 uppercase tracking-wider">Get In Touch</span>
                    </div>
                    <h1 className="text-5xl font-black text-white mb-4">Contact Us</h1>
                    <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                        Have questions or need assistance? We're here to help you 24/7
                    </p>
                </div>

                <div className="grid lg:grid-cols-5 gap-8">
                    {/* Contact Info - 2 columns */}
                    <div className="lg:col-span-2 space-y-6">
                        {/* Quick Contact Cards */}
                        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:border-white/20 transition-all">
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center shrink-0">
                                    <Mail className="h-6 w-6 text-blue-400" />
                                </div>
                                <div>
                                    <h4 className="text-white font-bold mb-2">Email Support</h4>
                                    <p className="text-blue-400 text-sm font-medium mb-1">support@securenet.com</p>
                                    <div className="flex items-center gap-1 text-xs text-gray-500">
                                        <Clock className="w-3 h-3" />
                                        <span>Response time: 24 hours</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:border-white/20 transition-all">
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center shrink-0">
                                    <Phone className="h-6 w-6 text-green-400" />
                                </div>
                                <div>
                                    <h4 className="text-white font-bold mb-2">Emergency Hotline</h4>
                                    <p className="text-green-400 text-sm font-medium mb-1">1-800-CYBER-HELP</p>
                                    <div className="flex items-center gap-1 text-xs text-gray-500">
                                        <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                                        <span>Available 24/7</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:border-white/20 transition-all">
                            <div className="flex items-start gap-4">
                                <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center shrink-0">
                                    <MapPin className="h-6 w-6 text-purple-400" />
                                </div>
                                <div>
                                    <h4 className="text-white font-bold mb-2">Office Location</h4>
                                    <p className="text-gray-400 text-sm">123 Cyber Security Blvd</p>
                                    <p className="text-gray-400 text-sm">Tech District, CA 90210</p>
                                </div>
                            </div>
                        </div>

                        {/* Additional Info */}
                        <div className="bg-gradient-to-br from-blue-600/10 to-purple-600/10 border border-white/10 rounded-2xl p-6">
                            <h4 className="text-white font-bold mb-3 flex items-center gap-2">
                                <MessageSquare className="w-5 h-5 text-blue-400" />
                                Why Contact Us?
                            </h4>
                            <ul className="space-y-2 text-sm text-gray-400">
                                <li className="flex items-start gap-2">
                                    <span className="text-blue-400 mt-1">•</span>
                                    <span>Report urgent security incidents</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-blue-400 mt-1">•</span>
                                    <span>Get technical support</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-blue-400 mt-1">•</span>
                                    <span>Request account assistance</span>
                                </li>
                                <li className="flex items-start gap-2">
                                    <span className="text-blue-400 mt-1">•</span>
                                    <span>Partnership inquiries</span>
                                </li>
                            </ul>
                        </div>
                    </div>

                    {/* Contact Form - 3 columns */}
                    <div className="lg:col-span-3">
                        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-8 shadow-2xl">
                            <h3 className="text-2xl font-bold text-white mb-6">Send a Message</h3>

                            {sent ? (
                                <div className="text-center py-12">
                                    <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-6">
                                        <Send className="h-10 w-10 text-green-400" />
                                    </div>
                                    <h4 className="text-2xl font-bold text-white mb-2">Message Sent!</h4>
                                    <p className="text-gray-400 mb-6">
                                        Thank you for reaching out. We'll get back to you shortly.
                                    </p>
                                    <button
                                        onClick={() => setSent(false)}
                                        className="text-blue-400 hover:text-blue-300 font-semibold transition-colors"
                                    >
                                        Send Another Message
                                    </button>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="space-y-6">
                                    <div className="grid grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-sm font-bold text-gray-300 mb-2">
                                                First Name
                                            </label>
                                            <input
                                                name="firstName"
                                                value={formData.firstName}
                                                onChange={handleChange}
                                                type="text"
                                                required
                                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50 focus:bg-white/10 transition-all"
                                                placeholder="John"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-bold text-gray-300 mb-2">
                                                Last Name
                                            </label>
                                            <input
                                                name="lastName"
                                                value={formData.lastName}
                                                onChange={handleChange}
                                                type="text"
                                                required
                                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50 focus:bg-white/10 transition-all"
                                                placeholder="Doe"
                                            />
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-bold text-gray-300 mb-2">
                                            Email Address
                                        </label>
                                        <input
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            type="email"
                                            required
                                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50 focus:bg-white/10 transition-all"
                                            placeholder="john@example.com"
                                        />
                                    </div>

                                    <div>
                                        <label className="block text-sm font-bold text-gray-300 mb-2">
                                            Message
                                        </label>
                                        <textarea
                                            name="message"
                                            value={formData.message}
                                            onChange={handleChange}
                                            required
                                            rows="5"
                                            className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50 focus:bg-white/10 transition-all resize-none"
                                            placeholder="How can we help you?"
                                        ></textarea>
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={loading}
                                        className="group w-full bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white font-bold py-4 rounded-xl transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_40px_rgba(147,51,234,0.4)] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                                    >
                                        <span className="flex items-center justify-center gap-2">
                                            {loading ? (
                                                <>
                                                    <Loader className="h-5 w-5 animate-spin" />
                                                    Sending...
                                                </>
                                            ) : (
                                                <>
                                                    Send Message
                                                    <Send className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                                                </>
                                            )}
                                        </span>
                                    </button>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Contact;