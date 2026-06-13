


import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import DropZone from "../components/DropZone";
import FileList from "../components/FileList";

export default function Documents() {
    const navigate = useNavigate();
    const token = localStorage.getItem("token");

    const [files, setFiles] = useState([]);
    const [searchQuery, setSearchQuery] = useState("");
    const [uploading, setUploading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        fetchDocuments();
    }, []);

    const fetchDocuments = async () => {
        try {
            const res = await axios.get("http://localhost:5000/api/documents", {
                headers: { Authorization: `Bearer ${token}` },
            });
            setFiles(res.data);
        } catch (err) {
            setError("Failed to fetch documents.");
        }
    };

    const handleUpload = async (file) => {
        if (!file) return;
        setUploading(true);
        setError("");
        try {
            const formData = new FormData();
            formData.append("document", file);
            await axios.post("http://localhost:5000/api/documents/upload", formData, {
                headers: {
                    Authorization: `Bearer ${token}`,
                    "Content-Type": "multipart/form-data",
                },
            });
            fetchDocuments();
        } catch (err) {
            setError(err.response?.data?.message || "Upload failed.");
        } finally {
            setUploading(false);
        }
    };

    const handleDownload = async (filename) => {
        try {
            const res = await axios.get(
                `http://localhost:5000/api/documents/download/${filename}`,
                { headers: { Authorization: `Bearer ${token}` }, responseType: "blob" }
            );
            const url = window.URL.createObjectURL(new Blob([res.data]));
            const link = document.createElement("a");
            link.href = url;
            link.setAttribute("download", filename.split("-").slice(2).join("-"));
            document.body.appendChild(link);
            link.click();
            link.remove();
        } catch {
            setError("Download failed.");
        }
    };

    const handleDelete = async (filename) => {
        try {
            await axios.delete(`http://localhost:5000/api/documents/${filename}`, {
                headers: { Authorization: `Bearer ${token}` },
            });
            fetchDocuments();
        } catch {
            setError("Delete failed.");
        }
    };

    return (
        <div className="flex min-h-screen bg-[#f7f9fb]">
            <Sidebar />

            <div className="flex-1 ml-64 flex flex-col min-h-screen">
                <Topbar />

                <main className="flex-1 p-10">
                    <div className="max-w-4xl mx-auto space-y-8">

                        {/* Header */}
                        <div className="flex justify-between items-start">
                            <div>
                                <h2 className="text-4xl font-bold text-[#091426]" style={{ fontFamily: "Plus Jakarta Sans, sans-serif", letterSpacing: "-0.02em" }}>
                                    Documents Hub
                                </h2>
                                <p className="text-[#45474c] mt-2 text-base max-w-md">
                                    Centralize your career assets. Manage resumes, cover letters, and portfolios in one secure workspace.
                                </p>
                            </div>
                            <div className="relative mt-1">
                                <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-[#45474c] text-[20px]">search</span>
                                <input
                                    className="bg-white border border-[#c5c6cd] rounded-xl pl-10 pr-4 py-2.5 text-sm outline-none w-64 placeholder:text-[#45474c]/70 focus:ring-2 focus:ring-[#4b41e1]/20 focus:border-[#4b41e1] transition-all"
                                    placeholder="Search files..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                            </div>
                        </div>

                        {error && (
                            <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 text-sm">
                                {error}
                            </div>
                        )}

                        <DropZone onUpload={handleUpload} uploading={uploading} />

                        <FileList
                            files={files}
                            onDownload={handleDownload}
                            onDelete={handleDelete}
                            searchQuery={searchQuery}
                        />

                    </div>
                </main>
            </div>
        </div>
    );
}