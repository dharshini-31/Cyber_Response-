import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { logoutUser } from "../firebase/auth";
import { Shield, Menu, X, User, LogOut, Sparkles } from "lucide-react";
import { useState } from "react";

const Navbar = () => {
    const { currentUser, userProfile } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();
    const [isOpen, setIsOpen] = useState(false);

    const handleLogout = async () => {
        try {
            await logoutUser();
            navigate("/login");
        } catch (error) {
            console.error("Failed to logout", error);
        }
    };

    if (location.pathname === "/") return null;

    return (
        <nav className="relative bg-black border-b border-cyan-500/20 shadow-2xl">
            {/* Animated background gradient */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 via-cyan-500/10 to-purple-600/10 animate-pulse"></div>
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_120%,rgba(120,119,198,0.1),rgba(255,255,255,0))]"></div>

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    {/* Logo Section - Futuristic Design */}
                    <div className="flex items-center">
                        <Link to="/" className="flex items-center gap-3 group relative">
                            <div className="relative">
                                {/* Glowing orb effect */}
                                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-full blur-2xl opacity-50 group-hover:opacity-75 transition-all duration-500 animate-pulse"></div>
                                <div className="relative bg-gradient-to-br from-cyan-500 to-blue-600 p-2 rounded-xl group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-cyan-500/50">
                                    <Shield className="h-7 w-7 text-white" />
                                </div>
                            </div>
                            <div className="flex flex-col">
                                <span className="font-black text-2xl tracking-tight bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-500 bg-clip-text text-transparent group-hover:from-cyan-300 group-hover:via-blue-400 group-hover:to-purple-400 transition-all duration-300">
                                    CYBERSAFE
                                </span>
                                <span className="text-[10px] text-cyan-400/70 tracking-widest font-semibold">SECURITY SYSTEM</span>
                            </div>
                            <Sparkles className="h-4 w-4 text-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300 absolute -right-2 -top-1" />
                        </Link>
                    </div>

                    {/* Desktop Navigation - Glass Morphism */}
                    <div className="hidden md:block">
                        <div className="flex items-center space-x-2 bg-white/5 backdrop-blur-xl rounded-2xl px-2 py-2 border border-white/10 shadow-lg">
                            <Link
                                to="/"
                                className="relative text-gray-300 hover:text-white px-5 py-2.5 rounded-xl font-medium transition-all duration-300 overflow-hidden group"
                            >
                                <span className="relative z-10">Home</span>
                                <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                            </Link>

                            {(!userProfile || userProfile.role !== 'admin') && (
                                <Link
                                    to="/contact"
                                    className="relative text-gray-300 hover:text-white px-5 py-2.5 rounded-xl font-medium transition-all duration-300 overflow-hidden group"
                                >
                                    <span className="relative z-10">Contact Us</span>
                                    <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                </Link>
                            )}

                            {currentUser && (
                                <>
                                    {(!userProfile || userProfile.role !== 'admin') && (
                                        <Link
                                            to="/dashboard"
                                            className="relative text-gray-300 hover:text-white px-5 py-2.5 rounded-xl font-medium transition-all duration-300 overflow-hidden group"
                                        >
                                            <span className="relative z-10">Dashboard</span>
                                            <div className="absolute inset-0 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                        </Link>
                                    )}

                                    {!userProfile?.role || userProfile.role === 'user' ? (
                                        <Link
                                            to="/submit-complaint"
                                            className="relative bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white px-6 py-2.5 rounded-xl font-bold shadow-lg shadow-cyan-500/50 hover:shadow-cyan-400/70 transition-all duration-300 ml-2 overflow-hidden group"
                                        >
                                            <span className="relative z-10">Report Incident</span>
                                            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                                        </Link>
                                    ) : null}

                                    {userProfile?.role === 'admin' && (
                                        <>
                                            <Link
                                                to="/admin"
                                                className="relative text-red-400 hover:text-red-300 px-5 py-2.5 rounded-xl font-medium transition-all duration-300 overflow-hidden group"
                                            >
                                                <span className="relative z-10">Admin Panel</span>
                                                <div className="absolute inset-0 bg-red-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                            </Link>
                                            <Link
                                                to="/admin/queries"
                                                className="relative text-cyan-400 hover:text-cyan-300 px-5 py-2.5 rounded-xl font-medium transition-all duration-300 overflow-hidden group"
                                            >
                                                <span className="relative z-10">User Queries</span>
                                                <div className="absolute inset-0 bg-cyan-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                                            </Link>
                                        </>
                                    )}
                                </>
                            )}
                        </div>
                    </div>

                    {/* User Section - Modern Card Design */}
                    <div className="hidden md:block">
                        {currentUser ? (
                            <div className="flex items-center gap-3">
                                <div className="flex items-center gap-3 px-4 py-2.5 bg-gradient-to-r from-white/5 to-white/10 backdrop-blur-xl rounded-2xl border border-white/20 shadow-lg">
                                    <div className="relative">
                                        <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full blur-md opacity-50"></div>
                                        <div className="relative p-2 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-full border border-cyan-400/30">
                                            <User className="h-4 w-4 text-cyan-400" />
                                        </div>
                                    </div>
                                    <span className="text-sm text-white font-semibold">
                                        {userProfile?.fullName || currentUser.email}
                                    </span>
                                </div>
                                <button
                                    onClick={handleLogout}
                                    className="flex items-center gap-2 text-gray-300 hover:text-white px-5 py-2.5 rounded-2xl border border-white/20 hover:border-red-400/50 bg-white/5 hover:bg-red-500/10 backdrop-blur-xl transition-all duration-300 font-medium group"
                                >
                                    <LogOut className="h-4 w-4 group-hover:rotate-12 transition-transform duration-300" />
                                    <span>Logout</span>
                                </button>
                            </div>
                        ) : (
                            <div className="flex gap-3">
                                <Link
                                    to="/login"
                                    className="text-gray-300 hover:text-white px-6 py-2.5 rounded-2xl border border-white/20 hover:border-cyan-400/50 bg-white/5 hover:bg-white/10 backdrop-blur-xl font-medium transition-all duration-300"
                                >
                                    Login
                                </Link>
                                <Link
                                    to="/register"
                                    className="relative bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 text-white px-6 py-2.5 rounded-2xl font-bold shadow-lg shadow-cyan-500/50 hover:shadow-cyan-400/70 transition-all duration-300 overflow-hidden group"
                                >
                                    <span className="relative z-10">Register</span>
                                    <div className="absolute inset-0 bg-white/20 translate-x-full group-hover:translate-x-0 transition-transform duration-300"></div>
                                </Link>
                            </div>
                        )}
                    </div>

                    {/* Mobile menu button */}
                    <div className="-mr-2 flex md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="inline-flex items-center justify-center p-3 rounded-xl text-gray-400 hover:text-white bg-white/5 hover:bg-white/10 border border-white/10 backdrop-blur-xl transition-all duration-300"
                        >
                            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile menu - Futuristic Overlay */}
            {isOpen && (
                <div className="md:hidden relative border-t border-cyan-500/20 bg-black/95 backdrop-blur-2xl">
                    <div className="absolute inset-0 bg-gradient-to-b from-cyan-500/5 to-transparent"></div>
                    <div className="relative px-4 pt-4 pb-6 space-y-2">
                        <Link
                            to="/"
                            className="text-gray-300 hover:text-white hover:bg-gradient-to-r hover:from-cyan-500/20 hover:to-blue-500/20 block px-5 py-3.5 rounded-xl text-base font-medium transition-all duration-300 border border-transparent hover:border-cyan-500/30"
                        >
                            Home
                        </Link>

                        {(!userProfile || userProfile.role !== 'admin') && (
                            <Link
                                to="/contact"
                                className="text-gray-300 hover:text-white hover:bg-gradient-to-r hover:from-cyan-500/20 hover:to-blue-500/20 block px-5 py-3.5 rounded-xl text-base font-medium transition-all duration-300 border border-transparent hover:border-cyan-500/30"
                            >
                                Contact Us
                            </Link>
                        )}

                        {currentUser && (
                            <>
                                {(!userProfile || userProfile.role !== 'admin') && (
                                    <Link
                                        to="/dashboard"
                                        className="text-gray-300 hover:text-white hover:bg-gradient-to-r hover:from-cyan-500/20 hover:to-blue-500/20 block px-5 py-3.5 rounded-xl text-base font-medium transition-all duration-300 border border-transparent hover:border-cyan-500/30"
                                    >
                                        Dashboard
                                    </Link>
                                )}

                                {(!userProfile || userProfile.role !== 'admin') && (
                                    <Link
                                        to="/submit-complaint"
                                        className="text-cyan-400 hover:text-cyan-300 hover:bg-cyan-500/10 block px-5 py-3.5 rounded-xl text-base font-bold transition-all duration-300 border border-cyan-500/30 hover:border-cyan-400/50 bg-gradient-to-r from-cyan-500/5 to-blue-500/5"
                                    >
                                        Report Incident
                                    </Link>
                                )}

                                {userProfile?.role === 'admin' && (
                                    <>
                                        <Link
                                            to="/admin"
                                            className="text-red-400 hover:text-red-300 hover:bg-red-500/10 block px-5 py-3.5 rounded-xl text-base font-medium transition-all duration-300 border border-transparent hover:border-red-400/30"
                                        >
                                            Admin Panel
                                        </Link>
                                        <Link
                                            to="/admin/queries"
                                            className="text-cyan-400 hover:text-cyan-300 hover:bg-cyan-500/10 block px-5 py-3.5 rounded-xl text-base font-medium transition-all duration-300 border border-transparent hover:border-cyan-400/30"
                                        >
                                            User Queries
                                        </Link>
                                    </>
                                )}

                                {currentUser && (
                                    <div className="pt-4 border-t border-cyan-500/20 mt-4">
                                        <div className="flex items-center gap-3 px-5 py-3 mb-3 bg-gradient-to-r from-white/5 to-white/10 rounded-xl border border-cyan-500/20">
                                            <div className="p-2 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 rounded-full">
                                                <User className="h-4 w-4 text-cyan-400" />
                                            </div>
                                            <span className="text-sm text-white font-semibold">
                                                {userProfile?.fullName || currentUser.email}
                                            </span>
                                        </div>
                                        <button
                                            onClick={handleLogout}
                                            className="text-gray-300 hover:text-white hover:bg-red-500/10 flex items-center gap-3 w-full px-5 py-3.5 rounded-xl text-base font-medium transition-all duration-300 border border-transparent hover:border-red-400/30"
                                        >
                                            <LogOut className="h-5 w-5" />
                                            Logout
                                        </button>
                                    </div>
                                )}
                            </>
                        )}

                        {!currentUser && (
                            <div className="pt-4 border-t border-cyan-500/20 mt-4 space-y-2">
                                <Link
                                    to="/login"
                                    className="text-gray-300 hover:text-white hover:bg-white/10 block px-5 py-3.5 rounded-xl text-base font-medium transition-all duration-300 border border-white/20"
                                >
                                    Login
                                </Link>
                                <Link
                                    to="/register"
                                    className="text-white bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 block px-5 py-3.5 rounded-xl text-base font-bold transition-all duration-300 shadow-lg shadow-cyan-500/30 text-center"
                                >
                                    Register
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;