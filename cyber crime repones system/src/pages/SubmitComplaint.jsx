import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { addComplaint } from "../firebase/db";
import { uploadEvidence } from "../firebase/storage";
import { useAuth } from "../context/AuthContext";
import { Upload, Send, AlertCircle, CheckCircle, FileText, Shield } from "lucide-react";

const SubmitComplaint = () => {
    const { currentUser } = useAuth();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        incidentType: "Fraud",
        description: "",
    });
    const [file, setFile] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleFileChange = (e) => {
        const selectedFile = e.target.files[0];
        if (selectedFile) {
            if (!selectedFile.type.startsWith('image/')) {
                setError("Only image files (JPG, PNG) are allowed.");
                setFile(null);
                e.target.value = null;
                return;
            }

            if (selectedFile.size > 5 * 1024 * 1024) {
                setError("File size exceeds 5MB limit.");
                setFile(null);
                e.target.value = null;
                return;
            }

            setError("");
            setFile(selectedFile);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError("");

        try {
            let evidenceUrl = "";
            if (file) {
                console.log("Starting image compression...");
                evidenceUrl = await uploadEvidence(file);
                console.log("Image compressed to Base64.");
            }

            const complaintData = {
                userId: currentUser.uid,
                userEmail: currentUser.email,
                incidentType: formData.incidentType,
                description: formData.description,
                evidenceUrl: evidenceUrl || null,
            };

            console.log("Saving complaint to Firestore...");
            await addComplaint(complaintData);
            console.log("Complaint saved successfully.");
            navigate("/dashboard");
        } catch (err) {
            console.error(err);
            setError("Failed to submit complaint. Please try again.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-black p-6 flex justify-center relative overflow-hidden">
            {/* Background Effects */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-20"></div>
            <div className="absolute top-0 right-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px]"></div>

            <div className="max-w-3xl w-full relative z-10 py-12">
                {/* Header */}
                <div className="mb-10 text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 backdrop-blur-sm mb-6">
                        <Shield className="w-4 h-4 text-blue-400" />
                        <span className="text-sm font-bold text-blue-400 uppercase tracking-wider">Secure Reporting</span>
                    </div>
                    <h1 className="text-4xl font-black text-white mb-3">Report an Incident</h1>
                    <p className="text-gray-400 text-lg">Provide detailed information to help us assist you effectively</p>
                </div>

                {/* Form Card */}
                <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-3xl p-8 shadow-2xl">
                    <form onSubmit={handleSubmit} className="space-y-6">
                        {error && (
                            <div className="bg-red-500/10 border border-red-500/50 rounded-xl p-4 flex items-start gap-3">
                                <AlertCircle className="h-5 w-5 text-red-400 shrink-0 mt-0.5" />
                                <p className="text-sm text-red-400">{error}</p>
                            </div>
                        )}

                        {/* Incident Type */}
                        <div>
                            <label className="block text-sm font-bold text-gray-300 mb-3">
                                Incident Type
                            </label>
                            <select
                                name="incidentType"
                                value={formData.incidentType}
                                onChange={handleChange}
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-blue-500/50 focus:bg-white/10 transition-all cursor-pointer"
                            >
                                <option value="Fraud" className="bg-black">Online Fraud</option>
                                <option value="Hacking" className="bg-black">Hacking / Unauthorized Access</option>
                                <option value="Harassment" className="bg-black">Cyber Harassment / Bullying</option>
                                <option value="Identity Theft" className="bg-black">Identity Theft</option>
                                <option value="Phishing" className="bg-black">Phishing</option>
                                <option value="Other" className="bg-black">Other</option>
                            </select>
                        </div>

                        {/* Description */}
                        <div>
                            <label className="block text-sm font-bold text-gray-300 mb-3">
                                Detailed Description
                            </label>
                            <textarea
                                name="description"
                                required
                                rows="6"
                                value={formData.description}
                                onChange={handleChange}
                                placeholder="Please provide a detailed account of the incident including:
• What happened and when
• Any individuals or organizations involved
• Relevant dates, times, and locations
• Impact on you or your organization
• Any additional context that might help"
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500/50 focus:bg-white/10 transition-all resize-none"
                            ></textarea>
                            <p className="text-xs text-gray-500 mt-2">
                                {formData.description.length} characters
                            </p>
                        </div>

                        {/* Evidence Upload */}
                        <div>
                            <label className="block text-sm font-bold text-gray-300 mb-3">
                                Evidence (Optional)
                            </label>
                            <div className="relative border-2 border-dashed border-white/10 rounded-xl p-8 hover:border-white/20 hover:bg-white/5 transition-all cursor-pointer group">
                                <input
                                    id="file-upload"
                                    name="file-upload"
                                    type="file"
                                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                    onChange={handleFileChange}
                                    accept="image/png, image/jpeg, image/jpg"
                                />

                                <div className="text-center pointer-events-none">
                                    {file ? (
                                        <div className="flex flex-col items-center">
                                            <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mb-4">
                                                <CheckCircle className="w-8 h-8 text-green-400" />
                                            </div>
                                            <p className="text-white font-semibold mb-1">{file.name}</p>
                                            <p className="text-sm text-gray-400">
                                                {(file.size / 1024 / 1024).toFixed(2)} MB
                                            </p>
                                            <p className="text-xs text-green-400 mt-2">Click to change file</p>
                                        </div>
                                    ) : (
                                        <div className="flex flex-col items-center">
                                            <div className="w-16 h-16 bg-blue-500/20 rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                                <Upload className="w-8 h-8 text-blue-400" />
                                            </div>
                                            <p className="text-white font-semibold mb-1">Upload Evidence</p>
                                            <p className="text-sm text-gray-400">
                                                PNG, JPG up to 5MB
                                            </p>
                                            <p className="text-xs text-gray-500 mt-2">
                                                Click to browse or drag and drop
                                            </p>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Submit Button */}
                        <div className="pt-4">
                            <button
                                type="submit"
                                disabled={loading}
                                className="group relative w-full bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white font-bold py-4 rounded-xl transition-all duration-300 hover:scale-[1.02] hover:shadow-[0_0_40px_rgba(147,51,234,0.4)] disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                            >
                                <span className="flex items-center justify-center gap-2">
                                    {loading ? (
                                        <>
                                            <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                                            Processing Report...
                                        </>
                                    ) : (
                                        <>
                                            <Send className="h-5 w-5" />
                                            Submit Report
                                        </>
                                    )}
                                </span>
                            </button>
                        </div>

                        {/* Privacy Notice */}
                        <div className="pt-4 border-t border-white/10">
                            <p className="text-xs text-gray-500 text-center">
                                Your report is encrypted and will be reviewed by our security team.
                                All information is kept confidential.
                            </p>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
};

export default SubmitComplaint;