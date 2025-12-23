import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getAllComplaints, updateComplaintStatus, updateComplaintRemarks } from "../firebase/db";
import { Loader, CheckCircle, Clock, AlertOctagon, Save, User, Phone, Mail, Eye, Shield } from "lucide-react";

const AdminDashboard = () => {
    const [complaints, setComplaints] = useState([]);
    const [filter, setFilter] = useState("All");
    const [loading, setLoading] = useState(true);
    const [remarksInput, setRemarksInput] = useState({});

    useEffect(() => {
        fetchComplaints();
    }, []);

    const fetchComplaints = async () => {
        try {
            const data = await getAllComplaints();
            setComplaints(data);
            const initialRemarks = {};
            data.forEach(c => {
                initialRemarks[c.id] = c.adminRemarks || "";
            });
            setRemarksInput(initialRemarks);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleStatusChange = async (id, newStatus) => {
        try {
            await updateComplaintStatus(id, newStatus);
            setComplaints(complaints.map(c =>
                c.id === id ? { ...c, status: newStatus } : c
            ));
        } catch (err) {
            console.error("Failed to update status", err);
        }
    };

    const handleRemarksSave = async (id) => {
        try {
            const remark = remarksInput[id];
            await updateComplaintRemarks(id, remark);
            setComplaints(complaints.map(c =>
                c.id === id ? { ...c, adminRemarks: remark } : c
            ));
            alert("Remarks saved successfully!");
        } catch (err) {
            console.error("Failed to save remarks", err);
            alert("Failed to save remarks.");
        }
    };

    const filteredComplaints = filter === "All"
        ? complaints
        : complaints.filter(c => c.status === filter);

    const getStatusBadge = (status) => {
        switch (status) {
            case 'Pending':
                return <span className="flex items-center gap-1.5 text-yellow-400 bg-yellow-500/10 px-3 py-1.5 rounded-lg text-xs font-bold border border-yellow-500/20"><Clock className="h-3.5 w-3.5" /> Pending</span>;
            case 'In-Review':
                return <span className="flex items-center gap-1.5 text-blue-400 bg-blue-500/10 px-3 py-1.5 rounded-lg text-xs font-bold border border-blue-500/20"><AlertOctagon className="h-3.5 w-3.5" /> In-Review</span>;
            case 'Resolved':
                return <span className="flex items-center gap-1.5 text-green-400 bg-green-500/10 px-3 py-1.5 rounded-lg text-xs font-bold border border-green-500/20"><CheckCircle className="h-3.5 w-3.5" /> Resolved</span>;
            default: return null;
        }
    };

    if (loading) return (
        <div className="min-h-screen bg-black flex items-center justify-center">
            <div className="text-center">
                <Loader className="animate-spin text-red-500 w-12 h-12 mx-auto mb-4" />
                <p className="text-gray-400">Loading admin dashboard...</p>
            </div>
        </div>
    );

    return (
        <div className="min-h-screen bg-black p-6 relative overflow-hidden">
            {/* Background */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20"></div>
            <div className="absolute top-0 right-1/4 w-96 h-96 bg-red-600/10 rounded-full blur-[120px]"></div>

            <div className="max-w-7xl mx-auto relative z-10">
                {/* Header */}
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-10">
                    <div>
                        <div className="flex items-center gap-3 mb-2">
                            <div className="p-2 bg-red-500/20 rounded-xl">
                                <Shield className="w-6 h-6 text-red-400" />
                            </div>
                            <h1 className="text-4xl font-black text-white">Admin Dashboard</h1>
                        </div>
                        <p className="text-gray-400">Manage and review all incident reports</p>
                    </div>

                    {/* Stats */}
                    <div className="grid grid-cols-3 gap-4">
                        <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-xl p-4 text-center">
                            <div className="text-2xl font-black text-white">{complaints.length}</div>
                            <div className="text-xs text-gray-400">Total</div>
                        </div>
                        <div className="bg-yellow-500/10 backdrop-blur-xl border border-yellow-500/20 rounded-xl p-4 text-center">
                            <div className="text-2xl font-black text-yellow-400">
                                {complaints.filter(c => c.status === 'Pending').length}
                            </div>
                            <div className="text-xs text-gray-400">Pending</div>
                        </div>
                        <div className="bg-green-500/10 backdrop-blur-xl border border-green-500/20 rounded-xl p-4 text-center">
                            <div className="text-2xl font-black text-green-400">
                                {complaints.filter(c => c.status === 'Resolved').length}
                            </div>
                            <div className="text-xs text-gray-400">Resolved</div>
                        </div>
                    </div>
                </div>

                {/* Table Container */}
                <div className="bg-white/5 backdrop-blur-xl rounded-2xl border border-white/10 overflow-hidden shadow-2xl">
                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="bg-white/5 border-b border-white/10">
                                <tr>
                                    <th className="px-6 py-4 text-gray-300 font-bold uppercase text-xs">ID</th>
                                    <th className="px-6 py-4 text-gray-300 font-bold uppercase text-xs">User Details</th>
                                    <th className="px-6 py-4 text-gray-300 font-bold uppercase text-xs">Incident</th>
                                    <th className="px-6 py-4 text-gray-300 font-bold uppercase text-xs">Description</th>
                                    <th className="px-6 py-4 text-gray-300 font-bold uppercase text-xs">Evidence</th>
                                    <th className="px-6 py-4 text-gray-300 font-bold uppercase text-xs">Status</th>
                                    <th className="px-6 py-4 text-gray-300 font-bold uppercase text-xs">Admin Notes</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5">
                                {filteredComplaints.length === 0 ? (
                                    <tr>
                                        <td colSpan="7" className="px-6 py-12 text-center text-gray-500">
                                            No complaints found
                                        </td>
                                    </tr>
                                ) : filteredComplaints.map((complaint) => (
                                    <tr key={complaint.id} className="hover:bg-white/5 transition-colors">
                                        <td className="px-6 py-4">
                                            <div className="font-mono text-xs text-blue-400 font-bold">
                                                #{complaint.id.substring(0, 6)}
                                            </div>
                                            <div className="text-xs text-gray-600 mt-1">
                                                {new Date(complaint.createdAt).toLocaleDateString()}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="bg-white/5 p-3 rounded-xl border border-white/10 space-y-2 min-w-[200px]">
                                                <div className="flex items-center gap-2 text-white font-semibold">
                                                    <User className="h-4 w-4 text-blue-400" />
                                                    <span className="text-sm">{complaint.userName || 'Unknown'}</span>
                                                </div>
                                                <div className="flex items-center gap-2 text-xs text-gray-400">
                                                    <Mail className="h-3 w-3" />
                                                    <span>{complaint.userEmail}</span>
                                                </div>
                                                <div className="flex items-center gap-2 text-xs text-gray-400">
                                                    <Phone className="h-3 w-3" />
                                                    <span>{complaint.userPhone || 'N/A'}</span>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <span className="inline-block bg-purple-500/10 text-purple-400 px-3 py-1.5 rounded-lg text-xs font-bold border border-purple-500/20">
                                                {complaint.incidentType}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="text-xs text-gray-300 leading-relaxed max-w-xs">
                                                <div className="max-h-24 overflow-y-auto">
                                                    {complaint.description}
                                                </div>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            {complaint.evidenceUrl ? (
                                                complaint.evidenceUrl.startsWith('data:') ? (
                                                    <div
                                                        className="relative group cursor-pointer"
                                                        onClick={() => {
                                                            const w = window.open("");
                                                            w.document.write('<img src="' + complaint.evidenceUrl + '" style="max-width:100%"/>');
                                                        }}
                                                    >
                                                        <img
                                                            src={complaint.evidenceUrl}
                                                            alt="Evidence"
                                                            className="h-16 w-16 object-cover rounded-lg border-2 border-white/10 hover:border-blue-400/50 transition-all"
                                                        />
                                                        <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 flex items-center justify-center rounded-lg transition-all">
                                                            <Eye className="w-5 h-5 text-white" />
                                                        </div>
                                                    </div>
                                                ) : (
                                                    <a href={complaint.evidenceUrl} target="_blank" rel="noopener noreferrer" className="text-blue-400 hover:text-blue-300 text-xs font-semibold">
                                                        View Link
                                                    </a>
                                                )
                                            ) : (
                                                <span className="text-gray-600 text-xs italic">No evidence</span>
                                            )}
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="space-y-2 min-w-[140px]">
                                                {getStatusBadge(complaint.status)}
                                                <select
                                                    value={complaint.status}
                                                    onChange={(e) => handleStatusChange(complaint.id, e.target.value)}
                                                    className="w-full bg-white/5 border border-white/10 rounded-lg text-xs py-2 px-2 text-gray-300 cursor-pointer hover:border-white/20 transition-all focus:outline-none focus:border-blue-500/50"
                                                >
                                                    <option value="Pending" className="bg-black">Pending</option>
                                                    <option value="In-Review" className="bg-black">In-Review</option>
                                                    <option value="Resolved" className="bg-black">Resolved</option>
                                                </select>
                                            </div>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className="flex flex-col gap-2 min-w-[200px]">
                                                <textarea
                                                    className="w-full bg-white/5 border border-white/10 rounded-lg text-xs p-3 text-gray-300 focus:outline-none focus:border-blue-500/50 min-h-[80px] resize-none"
                                                    placeholder="Add admin notes..."
                                                    value={remarksInput[complaint.id] || ""}
                                                    onChange={(e) => setRemarksInput({ ...remarksInput, [complaint.id]: e.target.value })}
                                                ></textarea>
                                                <button
                                                    onClick={() => handleRemarksSave(complaint.id)}
                                                    className="w-full py-2 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 rounded-lg text-white text-xs font-bold transition-all flex items-center justify-center gap-1.5"
                                                >
                                                    <Save className="h-3 w-3" /> Save Notes
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;