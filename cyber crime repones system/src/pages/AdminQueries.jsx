import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { getAllMessages } from "../firebase/db";
import { Mail, ArrowLeft, User, Calendar, Search, MessageSquare, Shield } from "lucide-react";

const AdminQueries = () => {
    const [messages, setMessages] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState("");

    useEffect(() => {
        fetchMessages();
    }, []);

    const fetchMessages = async () => {
        try {
            const data = await getAllMessages();
            setMessages(data);
        } catch (error) {
            console.error(error);
        } finally {
            setLoading(false);
        }
    };

    const filteredMessages = messages.filter(msg =>
        msg.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
        msg.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="min-h-screen bg-black p-6 md:p-8 relative overflow-hidden">
            {/* Background Effects */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20"></div>
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-red-600/10 rounded-full blur-[120px]"></div>

            <div className="max-w-7xl mx-auto space-y-6 relative z-10">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                    <div className="flex items-center gap-4">
                        <Link
                            to="/admin"
                            className="p-3 bg-white/5 backdrop-blur-xl rounded-xl hover:bg-white/10 transition-all border border-white/10 hover:border-white/20"
                        >
                            <ArrowLeft className="h-5 w-5 text-gray-400" />
                        </Link>
                        <div>
                            <div className="flex items-center gap-3 mb-1">
                                <div className="p-2 bg-purple-500/20 rounded-xl">
                                    <MessageSquare className="w-5 h-5 text-purple-400" />
                                </div>
                                <h1 className="text-3xl font-black text-white">User Queries</h1>
                            </div>
                            <p className="text-gray-400">Review and respond to user messages</p>
                        </div>
                    </div>

                    {/* Stats Badge */}
                    <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl px-6 py-3">
                        <div className="text-center">
                            <div className="text-2xl font-black text-white">{messages.length}</div>
                            <div className="text-xs text-gray-400">Total Messages</div>
                        </div>
                    </div>
                </div>

                {/* Search Bar */}
                <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
                    <div className="relative max-w-md">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-500" />
                        <input
                            type="text"
                            placeholder="Search by name or email..."
                            className="w-full bg-white/5 border border-white/10 rounded-xl pl-12 pr-4 py-3 text-gray-200 placeholder-gray-500 focus:outline-none focus:border-purple-500/50 focus:bg-white/10 transition-all"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                {/* Messages List */}
                <div className="grid gap-6">
                    {loading ? (
                        <div className="text-center py-20 bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10">
                            <div className="w-12 h-12 border-2 border-purple-500/20 border-t-purple-500 rounded-full animate-spin mx-auto mb-4"></div>
                            <p className="text-gray-500">Loading queries...</p>
                        </div>
                    ) : filteredMessages.length === 0 ? (
                        <div className="text-center py-20 bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 border-dashed">
                            <MessageSquare className="h-16 w-16 text-gray-700 mx-auto mb-4" />
                            <h3 className="text-xl font-bold text-white mb-2">No Queries Found</h3>
                            <p className="text-gray-500">
                                {searchTerm ? "Try adjusting your search" : "No user messages yet"}
                            </p>
                        </div>
                    ) : (
                        filteredMessages.map((msg) => (
                            <div
                                key={msg.id}
                                className="bg-white/5 backdrop-blur-xl rounded-2xl p-6 border border-white/10 hover:border-white/20 transition-all shadow-xl"
                            >
                                <div className="flex flex-col lg:flex-row gap-6">
                                    {/* User Details */}
                                    <div className="lg:w-1/3 space-y-4 pb-6 lg:pb-0 lg:pr-6 border-b lg:border-b-0 lg:border-r border-white/10">
                                        <div className="flex items-center gap-3">
                                            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center shrink-0">
                                                <User className="h-6 w-6 text-white" />
                                            </div>
                                            <div>
                                                <div className="font-bold text-white">{msg.userName}</div>
                                                <div className="text-xs text-gray-500 font-mono">
                                                    ID: {msg.userId || 'Guest'}
                                                </div>
                                            </div>
                                        </div>

                                        <div className="space-y-2 pl-15">
                                            <div className="flex items-center gap-2 text-sm text-gray-400">
                                                <div className="w-8 h-8 bg-blue-500/10 rounded-lg flex items-center justify-center shrink-0">
                                                    <Mail className="h-4 w-4 text-blue-400" />
                                                </div>
                                                <span className="break-all">{msg.email}</span>
                                            </div>
                                            <div className="flex items-center gap-2 text-sm text-gray-400">
                                                <div className="w-8 h-8 bg-purple-500/10 rounded-lg flex items-center justify-center shrink-0">
                                                    <Calendar className="h-4 w-4 text-purple-400" />
                                                </div>
                                                <span>{new Date(msg.createdAt).toLocaleString()}</span>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Message Content */}
                                    <div className="lg:w-2/3">
                                        <div className="flex items-center gap-2 mb-3">
                                            <MessageSquare className="w-4 h-4 text-gray-500" />
                                            <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wide">
                                                Message
                                            </h3>
                                        </div>
                                        <div className="bg-white/5 border border-white/10 rounded-xl p-5">
                                            <p className="text-gray-200 leading-relaxed whitespace-pre-wrap">
                                                {msg.message}
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>
        </div>
    );
};

export default AdminQueries;