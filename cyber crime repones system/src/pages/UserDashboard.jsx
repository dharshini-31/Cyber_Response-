import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getUserComplaints } from "../firebase/db";
import { useAuth } from "../context/AuthContext";
import { PlusCircle, Loader, FileText, ExternalLink, Clock, CheckCircle, AlertOctagon } from "lucide-react";

const UserDashboard = () => {
    const { currentUser } = useAuth();
    const [complaints, setComplaints] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const fetchComplaints = async () => {
            try {
                if (currentUser) {
                    const data = await getUserComplaints(currentUser.uid);
                    setComplaints(data);
                }
            } catch (err) {
                console.error(err);
                setError("Failed to fetch complaints.");
            } finally {
                setLoading(false);
            }
        };

        fetchComplaints();
    }, [currentUser]);

    const getStatusStyle = (status) => {
        switch (status) {
            case 'Pending':
                return 'bg-yellow-500/10 text-yellow-400 border-yellow-500/30';
            case 'In-Review':
                return 'bg-blue-500/10 text-blue-400 border-blue-500/30';
            case 'Resolved':
                return 'bg-green-500/10 text-green-400 border-green-500/30';
            default:
                return 'bg-gray-500/10 text-gray-400 border-gray-500/30';
        }
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'Pending': return <Clock className="w-4 h-4" />;
            case 'In-Review': return <AlertOctagon className="w-4 h-4" />;
            case 'Resolved': return <CheckCircle className="w-4 h-4" />;
            default: return null;
        }
    };

    if (loading) {
        return (
            <div className="flex min-h-screen items-center justify-center bg-black">
                <div className="text-center">
                    <Loader className="h-12 w-12 animate-spin text-blue-500 mx-auto mb-4" />
                    <p className="text-gray-400">Loading your complaints...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-black p-6 md:p-12 relative overflow-hidden">
            {/* Background Effects */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20"></div>
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px]"></div>

            <div className="max-w-7xl mx-auto relative z-10">
                {/* Header */}
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-12 gap-4">
                    <div>
                        <h1 className="text-4xl font-black text-white mb-2">My Reports</h1>
                        <p className="text-gray-400">Track and manage your incident reports</p>
                    </div>
                    <Link
                        to="/submit-complaint"
                        className="group flex items-center gap-2 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white px-6 py-3 rounded-xl font-bold transition-all hover:scale-105 hover:shadow-[0_0_40px_rgba(147,51,234,0.4)]"
                    >
                        <PlusCircle className="h-5 w-5" />
                        New Report
                    </Link>
                </div>

                {error && (
                    <div className="bg-red-500/10 border border-red-500/50 text-red-400 p-4 rounded-xl mb-6">
                        {error}
                    </div>
                )}

                {/* Stats Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-12">
                    <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-gray-400 text-sm font-medium mb-1">Total Reports</p>
                                <p className="text-3xl font-black text-white">{complaints.length}</p>
                            </div>
                            <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center">
                                <FileText className="w-6 h-6 text-blue-400" />
                            </div>
                        </div>
                    </div>

                    <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-gray-400 text-sm font-medium mb-1">Pending</p>
                                <p className="text-3xl font-black text-white">
                                    {complaints.filter(c => c.status === 'Pending').length}
                                </p>
                            </div>
                            <div className="w-12 h-12 bg-yellow-500/20 rounded-xl flex items-center justify-center">
                                <Clock className="w-6 h-6 text-yellow-400" />
                            </div>
                        </div>
                    </div>

                    <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-gray-400 text-sm font-medium mb-1">Resolved</p>
                                <p className="text-3xl font-black text-white">
                                    {complaints.filter(c => c.status === 'Resolved').length}
                                </p>
                            </div>
                            <div className="w-12 h-12 bg-green-500/20 rounded-xl flex items-center justify-center">
                                <CheckCircle className="w-6 h-6 text-green-400" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* Complaints List */}
                {complaints.length === 0 && !error ? (
                    <div className="text-center py-20 bg-white/5 backdrop-blur-xl rounded-3xl border border-white/10 border-dashed">
                        <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6">
                            <FileText className="h-10 w-10 text-gray-600" />
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-2">No Reports Yet</h3>
                        <p className="text-gray-400 mb-6">You haven't submitted any incident reports.</p>
                        <Link
                            to="/submit-complaint"
                            className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white px-6 py-3 rounded-xl font-bold hover:scale-105 transition-all"
                        >
                            <PlusCircle className="w-5 h-5" />
                            Create Your First Report
                        </Link>
                    </div>
                ) : (
                    <div className="grid gap-6 lg:grid-cols-2">
                        {complaints.map((complaint) => (
                            <div
                                key={complaint.id}
                                className="group bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl p-6 hover:border-white/20 transition-all hover:shadow-xl"
                            >
                                <div className="flex justify-between items-start mb-4">
                                    <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-bold border ${getStatusStyle(complaint.status)}`}>
                                        {getStatusIcon(complaint.status)}
                                        {complaint.status}
                                    </div>
                                    <span className="text-sm text-gray-500">
                                        {new Date(complaint.createdAt).toLocaleDateString()}
                                    </span>
                                </div>

                                <div className="mb-4">
                                    <span className="inline-block px-3 py-1 bg-blue-500/10 text-blue-400 rounded-lg text-sm font-semibold mb-3">
                                        {complaint.incidentType}
                                    </span>
                                    <p className="text-gray-300 line-clamp-3 leading-relaxed">
                                        {complaint.description}
                                    </p>
                                </div>

                                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                                    <span className="text-sm text-gray-500 font-mono">
                                        #{complaint.id.substring(0, 8)}
                                    </span>
                                    {complaint.evidenceUrl && (
                                        <div>
                                            {complaint.evidenceUrl.startsWith('data:') ? (
                                                <div
                                                    className="cursor-pointer"
                                                    onClick={() => {
                                                        const w = window.open("");
                                                        w.document.write('<img src="' + complaint.evidenceUrl + '" style="max-width:100%"/>');
                                                    }}
                                                >
                                                    <span className="flex items-center gap-1 text-blue-400 hover:text-blue-300 text-sm font-medium">
                                                        View Evidence <ExternalLink className="h-3 w-3" />
                                                    </span>
                                                </div>
                                            ) : (
                                                <a
                                                    href={complaint.evidenceUrl}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="flex items-center gap-1 text-blue-400 hover:text-blue-300 text-sm font-medium"
                                                >
                                                    View Evidence <ExternalLink className="h-3 w-3" />
                                                </a>
                                            )}
                                        </div>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default UserDashboard;