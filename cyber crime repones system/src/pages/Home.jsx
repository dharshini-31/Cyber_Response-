import { Link } from "react-router-dom";
import { Shield, AlertTriangle, FileText, Lock, ChevronRight, CheckCircle, Activity, TrendingUp, Award, Sparkles, ArrowRight } from "lucide-react";
import { useAuth } from "../context/AuthContext";

const Home = () => {
    const { currentUser } = useAuth();

    return (
        <div className="bg-black min-h-screen overflow-hidden">
            {/* Animated Background Grid */}
            <div className="fixed inset-0 z-0">
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20"></div>
                <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/30 rounded-full blur-[120px] animate-pulse"></div>
                <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-600/30 rounded-full blur-[120px] animate-pulse delay-700"></div>
            </div>

            {/* Navigation */}
            <nav className="relative z-10 bg-black/30 backdrop-blur-2xl border-b border-white/5">
                <div className="max-w-7xl mx-auto px-6 lg:px-8">
                    <div className="flex justify-between items-center h-24">
                        <div className="flex items-center gap-3">
                            <div className="relative p-2.5 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-2xl animate-gradient-shift">
                                <Shield className="w-8 h-8 text-white" strokeWidth={2} />
                            </div>
                            <div>
                                <span className="text-2xl font-black bg-gradient-to-r from-white via-blue-100 to-white bg-clip-text text-transparent">
                                    SecureNet
                                </span>
                                <div className="flex items-center gap-1.5 mt-0.5">
                                    <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse"></div>
                                    <span className="text-xs text-gray-400 font-medium">Always Online</span>
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            {!currentUser && (
                                <>
                                    <Link
                                        to="/login"
                                        className="hidden sm:block px-6 py-3 text-gray-300 hover:text-white font-semibold transition-all duration-300 hover:scale-105"
                                    >
                                        Sign In
                                    </Link>
                                    <Link
                                        to="/register"
                                        className="relative group px-6 py-3 bg-white text-black font-bold rounded-xl overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(59,130,246,0.5)]"
                                    >
                                        <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                        <span className="relative group-hover:text-white transition-colors">Get Started</span>
                                    </Link>
                                </>
                            )}
                        </div>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <div className="relative z-10 pt-32 pb-24 px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center max-w-5xl mx-auto">
                        {/* Floating Badge */}
                        <div className="inline-flex items-center gap-3 px-5 py-3 mb-10 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl">
                            <div className="flex -space-x-2">
                                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 border-2 border-black"></div>
                                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-purple-400 to-purple-600 border-2 border-black"></div>
                                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-pink-400 to-pink-600 border-2 border-black"></div>
                            </div>
                            <span className="text-sm font-semibold text-gray-300">Trusted by 50,000+ organizations worldwide</span>
                            <Sparkles className="w-4 h-4 text-yellow-400" />
                        </div>

                        {/* Main Headline */}
                        <h1 className="text-6xl sm:text-7xl lg:text-8xl font-black mb-8 leading-none">
                            <span className="block text-white mb-4">
                                Defend Against
                            </span>
                            <span className="block bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent animate-gradient-text">
                                Cyber Threats
                            </span>
                        </h1>

                        <p className="text-xl sm:text-2xl text-gray-400 mb-12 max-w-3xl mx-auto leading-relaxed">
                            The most powerful platform to report, track, and resolve cyber incidents.
                            <span className="text-white font-semibold"> Lightning fast. Military-grade secure.</span>
                        </p>

                        {/* CTA Buttons */}
                        <div className="flex flex-col sm:flex-row items-center justify-center gap-5 mb-16">
                            {currentUser ? (
                                <Link
                                    to="/submit-complaint"
                                    className="group relative w-full sm:w-auto px-10 py-5 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white font-bold text-lg rounded-2xl overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-[0_0_60px_rgba(147,51,234,0.6)]"
                                >
                                    <div className="absolute inset-0 bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                    <span className="relative flex items-center justify-center gap-3">
                                        <AlertTriangle className="w-6 h-6" />
                                        Report Incident
                                        <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                                    </span>
                                </Link>
                            ) : (
                                <>
                                    <Link
                                        to="/login"
                                        className="group relative w-full sm:w-auto px-10 py-5 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white font-bold text-lg rounded-2xl overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-[0_0_60px_rgba(147,51,234,0.6)]"
                                    >
                                        <div className="absolute inset-0 bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                                        <span className="relative flex items-center justify-center gap-3">
                                            Start Protecting Now
                                            <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                                        </span>
                                    </Link>
                                    <Link
                                        to="/dashboard"
                                        className="group w-full sm:w-auto px-10 py-5 bg-white/5 backdrop-blur-xl border-2 border-white/10 hover:border-white/20 text-white font-bold text-lg rounded-2xl transition-all duration-300 hover:bg-white/10 flex items-center justify-center gap-3"
                                    >
                                        <FileText className="w-6 h-6" />
                                        View Dashboard
                                    </Link>
                                </>
                            )}
                        </div>

                        {/* Trust Indicators */}
                        <div className="flex flex-wrap items-center justify-center gap-8 mb-20">
                            <div className="flex items-center gap-2">
                                <CheckCircle className="w-5 h-5 text-green-400" />
                                <span className="text-gray-400 font-medium">Free forever plan</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <CheckCircle className="w-5 h-5 text-green-400" />
                                <span className="text-gray-400 font-medium">No credit card needed</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <CheckCircle className="w-5 h-5 text-green-400" />
                                <span className="text-gray-400 font-medium">Setup in 2 minutes</span>
                            </div>
                        </div>

                        {/* Floating Stats Cards */}
                        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
                            <div className="group relative p-8 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl border border-white/10 rounded-3xl hover:border-white/20 transition-all duration-300 hover:-translate-y-2">
                                <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-transparent opacity-0 group-hover:opacity-100 rounded-3xl transition-opacity duration-300"></div>
                                <div className="relative">
                                    <div className="text-5xl font-black bg-gradient-to-br from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-2">
                                        50K+
                                    </div>
                                    <div className="text-sm text-gray-400 font-medium">Protected Users</div>
                                </div>
                            </div>

                            <div className="group relative p-8 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl border border-white/10 rounded-3xl hover:border-white/20 transition-all duration-300 hover:-translate-y-2">
                                <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-transparent opacity-0 group-hover:opacity-100 rounded-3xl transition-opacity duration-300"></div>
                                <div className="relative">
                                    <div className="text-5xl font-black bg-gradient-to-br from-purple-400 to-pink-400 bg-clip-text text-transparent mb-2">
                                        99.9%
                                    </div>
                                    <div className="text-sm text-gray-400 font-medium">Uptime SLA</div>
                                </div>
                            </div>

                            <div className="group relative p-8 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl border border-white/10 rounded-3xl hover:border-white/20 transition-all duration-300 hover:-translate-y-2">
                                <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-transparent opacity-0 group-hover:opacity-100 rounded-3xl transition-opacity duration-300"></div>
                                <div className="relative">
                                    <div className="text-5xl font-black bg-gradient-to-br from-green-400 to-emerald-400 bg-clip-text text-transparent mb-2">
                                        &lt;1m
                                    </div>
                                    <div className="text-sm text-gray-400 font-medium">Avg Response</div>
                                </div>
                            </div>

                            <div className="group relative p-8 bg-gradient-to-br from-white/5 to-white/[0.02] backdrop-blur-xl border border-white/10 rounded-3xl hover:border-white/20 transition-all duration-300 hover:-translate-y-2">
                                <div className="absolute inset-0 bg-gradient-to-br from-yellow-500/10 to-transparent opacity-0 group-hover:opacity-100 rounded-3xl transition-opacity duration-300"></div>
                                <div className="relative">
                                    <div className="text-5xl font-black bg-gradient-to-br from-yellow-400 to-orange-400 bg-clip-text text-transparent mb-2">
                                        24/7
                                    </div>
                                    <div className="text-sm text-gray-400 font-medium">Live Support</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Features Section */}
            <div className="relative z-10 py-32 px-6 lg:px-8">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-20">
                        <div className="inline-flex items-center gap-2 px-5 py-2.5 mb-6 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl">
                            <Activity className="w-4 h-4 text-blue-400" />
                            <span className="text-sm font-bold text-gray-300 uppercase tracking-wider">Platform Features</span>
                        </div>
                        <h2 className="text-5xl sm:text-6xl font-black text-white mb-6">
                            Built for Speed &
                            <span className="block mt-2 bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                                Maximum Security
                            </span>
                        </h2>
                        <p className="text-xl text-gray-400 max-w-3xl mx-auto">
                            Advanced technology meets intuitive design. Everything you need to stay protected.
                        </p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {[
                            {
                                icon: TrendingUp,
                                title: "Instant Reports",
                                desc: "File cyber incident reports in seconds with our AI-powered form system. Smart, fast, efficient.",
                                gradient: "from-blue-500 to-cyan-500"
                            },
                            {
                                icon: FileText,
                                title: "Live Tracking",
                                desc: "Monitor case progress in real-time with automatic updates and intelligent status notifications.",
                                gradient: "from-purple-500 to-pink-500"
                            },
                            {
                                icon: Lock,
                                title: "Enterprise Security",
                                desc: "Bank-level AES-256 encryption protects every byte of your sensitive information.",
                                gradient: "from-green-500 to-emerald-500"
                            },
                            {
                                icon: Activity,
                                title: "Smart Analytics",
                                desc: "Powerful insights and reports help you understand threats and improve response times.",
                                gradient: "from-orange-500 to-red-500"
                            },
                            {
                                icon: Award,
                                title: "Certified Compliance",
                                desc: "GDPR, CCPA, and SOC 2 compliant. Meeting the highest international standards.",
                                gradient: "from-yellow-500 to-orange-500"
                            },
                            {
                                icon: AlertTriangle,
                                title: "Priority Support",
                                desc: "24/7 access to expert security specialists ready to help with critical incidents.",
                                gradient: "from-pink-500 to-purple-500"
                            }
                        ].map((feature, idx) => (
                            <div key={idx} className="group relative">
                                <div className={`absolute -inset-1 bg-gradient-to-r ${feature.gradient} rounded-3xl blur-xl opacity-0 group-hover:opacity-30 transition-all duration-500`}></div>
                                <div className="relative h-full p-8 bg-black border border-white/10 rounded-3xl hover:border-white/20 transition-all duration-300">
                                    <div className={`w-16 h-16 bg-gradient-to-br ${feature.gradient} rounded-2xl flex items-center justify-center mb-6 transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-2xl`}>
                                        <feature.icon className="w-8 h-8 text-white" strokeWidth={2.5} />
                                    </div>
                                    <h3 className="text-2xl font-bold text-white mb-4 group-hover:text-transparent group-hover:bg-gradient-to-r group-hover:from-white group-hover:to-gray-300 group-hover:bg-clip-text transition-all duration-300">
                                        {feature.title}
                                    </h3>
                                    <p className="text-gray-400 leading-relaxed">
                                        {feature.desc}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Admin CTA */}
            {!currentUser && (
                <div className="relative z-10 py-24 px-6 lg:px-8">
                    <div className="max-w-5xl mx-auto">
                        <div className="relative overflow-hidden bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 rounded-[3rem] p-1">
                            <div className="absolute inset-0 bg-gradient-to-r from-pink-600 via-purple-600 to-blue-600 animate-gradient-shift"></div>
                            <div className="relative bg-black rounded-[2.75rem] p-12 sm:p-16">
                                <div className="text-center">
                                    <div className="inline-flex items-center gap-2 px-5 py-2.5 mb-8 rounded-full bg-white/10 backdrop-blur-xl border border-white/20">
                                        <Shield className="w-4 h-4 text-white" />
                                        <span className="text-sm font-bold text-white uppercase tracking-wider">For Administrators</span>
                                    </div>
                                    <h2 className="text-4xl sm:text-5xl font-black text-white mb-6">
                                        Advanced Management Console
                                    </h2>
                                    <p className="text-xl text-gray-300 mb-10 max-w-2xl mx-auto">
                                        Access powerful analytics, case management tools, and team coordination features
                                    </p>
                                    <div className="flex flex-col sm:flex-row gap-5 justify-center">
                                        <Link
                                            to="/admin/login"
                                            className="group px-10 py-5 bg-white text-black font-bold text-lg rounded-2xl transition-all duration-300 hover:scale-105 hover:shadow-[0_0_40px_rgba(255,255,255,0.3)] flex items-center justify-center gap-3"
                                        >
                                            Access Admin Panel
                                            <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                                        </Link>
                                        <Link
                                            to="/dashboard"
                                            className="px-10 py-5 bg-white/10 backdrop-blur-xl border-2 border-white/20 text-white font-bold text-lg rounded-2xl transition-all duration-300 hover:bg-white/20"
                                        >
                                            Learn More
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            {/* Footer */}
            <footer className="relative z-10 py-16 px-6 lg:px-8 border-t border-white/5">
                <div className="max-w-7xl mx-auto">
                    <div className="flex flex-col sm:flex-row justify-between items-center gap-6">
                        <div className="flex items-center gap-3">
                            <div className="p-2 bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 rounded-xl">
                                <Shield className="w-6 h-6 text-white" />
                            </div>
                            <div>
                                <span className="text-xl font-black text-white">SecureNet</span>
                                <div className="text-xs text-gray-500">© 2025 All rights reserved</div>
                            </div>
                        </div>
                        <p className="text-gray-500 text-sm">
                            Protecting digital assets with military-grade security
                        </p>
                    </div>
                </div>
            </footer>

            <style jsx>{`
                @keyframes gradient-shift {
                    0%, 100% { background-position: 0% 50%; }
                    50% { background-position: 100% 50%; }
                }
                @keyframes gradient-text {
                    0%, 100% { background-position: 0% 50%; }
                    50% { background-position: 100% 50%; }
                }
                .animate-gradient-shift {
                    background-size: 200% 200%;
                    animation: gradient-shift 3s ease infinite;
                }
                .animate-gradient-text {
                    background-size: 200% 200%;
                    animation: gradient-text 3s ease infinite;
                }
                .delay-700 {
                    animation-delay: 700ms;
                }
            `}</style>
        </div>
    );
};

export default Home;