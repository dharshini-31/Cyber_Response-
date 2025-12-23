import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { loginUser } from "../firebase/auth";
import { getUserProfile } from "../firebase/db";
import { Shield, Lock, Mail, AlertTriangle } from "lucide-react";

const AdminLogin = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);

        try {
            // 1. Authenticate with Firebase
            const user = await loginUser(email, password);

            // 2. Check Firestore Role
            const profile = await getUserProfile(user.uid);

            if (profile && profile.role === 'admin') {
                navigate("/admin");
            } else {
                setError("Access Denied: You are not an administrator.");
                // Optional: Logout immediately if strict
            }

        } catch (err) {
            console.error(err);
            setError("Failed to log in. Please check your credentials.");
        }

        setLoading(false);
    };

    return (
        <div className="min-h-[calc(100vh-64px)] flex items-center justify-center bg-slate-950 px-4">
            <div className="max-w-md w-full space-y-8 bg-slate-900 p-8 rounded-xl border-2 border-slate-800 shadow-2xl relative overflow-hidden">
                {/* Decorative background element */}
                <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-red-600/10 rounded-full blur-xl"></div>

                <div className="text-center relative z-10">
                    <div className="mx-auto h-16 w-16 bg-red-600/10 rounded-full flex items-center justify-center mb-4">
                        <Shield className="h-8 w-8 text-red-500" />
                    </div>
                    <h2 className="text-3xl font-extrabold text-white">Admin Portal</h2>
                    <p className="mt-2 text-sm text-gray-400">Restricted Access Only</p>
                </div>

                <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
                    {error && (
                        <div className="bg-red-500/10 border border-red-500/50 text-red-500 text-sm p-4 rounded-lg flex items-start gap-2">
                            <AlertTriangle className="h-5 w-5 shrink-0" />
                            <span>{error}</span>
                        </div>
                    )}

                    <div className="space-y-4">
                        <div className="relative">
                            <Mail className="absolute left-3 top-3 h-5 w-5 text-gray-500" />
                            <input
                                name="email"
                                type="email"
                                required
                                className="appearance-none block w-full px-3 py-3 pl-10 border border-slate-700 rounded-lg placeholder-gray-500 text-white bg-slate-800 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
                                placeholder="Admin Email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>
                        <div className="relative">
                            <Lock className="absolute left-3 top-3 h-5 w-5 text-gray-500" />
                            <input
                                name="password"
                                type="password"
                                required
                                className="appearance-none block w-full px-3 py-3 pl-10 border border-slate-700 rounded-lg placeholder-gray-500 text-white bg-slate-800 focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all"
                                placeholder="Password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                        </div>
                    </div>

                    <div>
                        <button
                            type="submit"
                            disabled={loading}
                            className="group relative w-full flex justify-center py-3 px-4 border border-transparent text-sm font-medium rounded-lg text-white bg-red-600 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 disabled:opacity-50 transition-all shadow-lg shadow-red-600/20"
                        >
                            {loading ? "Verifying Access..." : "Access Dashboard"}
                        </button>
                    </div>
                </form>

                <div className="text-center mt-4">
                    <p className="text-sm text-gray-500 hover:text-white transition-colors">
                        Need admin access?{" "}
                        <Link to="/admin/register" className="font-medium text-red-500 hover:text-red-400">
                            Register here
                        </Link>
                    </p>
                    <Link to="/login" className="text-sm text-gray-500 hover:text-white transition-colors block mt-2">
                        Not an admin? Go to User Login
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default AdminLogin;
