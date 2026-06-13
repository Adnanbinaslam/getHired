
import { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import ApplicationTable from "../components/ApplicationTable";
import ApplicationDrawer from "../components/ApplicationDrawer";
import ApplicationModal from "../components/ApplicationModal";
// import CreateModal from "../components/CreateModal";
// import EditModal from "../components/Editmodal";

export default function Dashboard() {
    const navigate = useNavigate();
    const token = localStorage.getItem("token");

    const [applications, setApplications] = useState([]);
    const [selectedApp, setSelectedApp] = useState(null);
    const [showModal, setShowModal] = useState(false);
    const [drawerOpen, setDrawerOpen] = useState(false);
    const [showEditModal, setShowEditModal] = useState(false);
    const [searchQuery, setSearchQuery] = useState("")
    const [form, setForm] = useState({
        company: "",
        role: "",
        status: "Applied",
        dateApplied: "",
        notes: "",
    });

    const [editForm, setEditForm] = useState({
        company: "",
        role: "",
        status: "Applied",
        dateApplied: "",
        notes: "",
    });

    useEffect(() => {
        fetchApplications();
    }, []);

    const fetchApplications = async () => {
        try {
            const res = await axios.get("http://localhost:5000/api/applications", {
                headers: { Authorization: `Bearer ${token}` },
            });
            setApplications(res.data);
        } catch {
            navigate("/login");
        }
    };

    const filteredApplications = applications.filter((app) =>
        app.company.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const handleCreate = async () => {
        try {
            await axios.post("http://localhost:5000/api/applications", form, {
                headers: { Authorization: `Bearer ${token}` },
            });
            setShowModal(false);
            setForm({ company: "", role: "", status: "Applied", dateApplied: "", notes: "" });
            fetchApplications();
        } catch (err) {
            console.error(err);
        }
    };


    const handleEditOpen = (app) => {
        setEditForm({
            company: app.company,
            role: app.role,
            status: app.status,
            dateApplied: app.dateApplied,
            notes: app.notes || "",
        });
        setShowEditModal(true);
    };


    const handleEditSave = async () => {
        try {
            await axios.put(
                `http://localhost:5000/api/applications/${selectedApp._id}`,
                editForm,
                { headers: { Authorization: `Bearer ${token}` } }
            );
            setShowEditModal(false);
            setDrawerOpen(false);
            setSelectedApp(null);
            fetchApplications();
        } catch (err) {
            console.error(err);
        }
    };



    const totalApplied = applications.length;
    const revertsReceived = applications.filter(
        (a) => a.status === "Got Revert" || a.status === "Interviewing" || a.status === "Offer"
    ).length;

    return (
        <div className="flex min-h-screen bg-[#f7f9fb]">
            <Sidebar onCreateClick={() => setShowModal(true)} />

            <div className="flex-1 ml-64 flex flex-col min-h-screen">
                <Topbar searchQuery={searchQuery} setSearchQuery={setSearchQuery} />

                <main className="flex-1 p-10">
                    <div className="max-w-5xl mx-auto space-y-8">

                        {/* Header + Stats */}
                        <div className="flex justify-between items-end gap-4">
                            <div>
                                <h2 className="text-3xl font-bold text-[#091426]" style={{ fontFamily: "Plus Jakarta Sans, sans-serif", letterSpacing: "-0.02em" }}>
                                    Applications Dashboard
                                </h2>
                                <p className="text-[#45474c] mt-2 text-base">Track and manage your active job applications.</p>
                            </div>
                            <div className="flex gap-4">
                                <div className="bg-white border border-[#c5c6cd] rounded-xl p-4 w-48 shadow-sm">
                                    <p className="text-xs font-bold text-[#45474c] uppercase tracking-wider">Total Applied</p>
                                    <p className="text-2xl font-bold text-[#091426] mt-1">{totalApplied}</p>
                                </div>
                                <div className="bg-white border border-[#c5c6cd] rounded-xl p-4 w-48 shadow-sm">
                                    <p className="text-xs font-bold text-[#45474c] uppercase tracking-wider">Reverts Received</p>
                                    <p className="text-2xl font-bold text-[#091426] mt-1">{revertsReceived}</p>
                                </div>
                            </div>
                        </div>

                        {/* Table */}
                        <ApplicationTable
                            applications={filteredApplications}//here we chagnges applications to filterd 
                            onRowClick={(app) => { setSelectedApp(app); setDrawerOpen(true); }}
                        />

                    </div>
                </main>
            </div>

            {/* Drawer */}
            {drawerOpen && (

                <ApplicationDrawer
                    app={selectedApp}
                    onClose={() => { setDrawerOpen(false); setSelectedApp(null); }}
                    onEdit={() => handleEditOpen(selectedApp)}
                />
            )}



            {showModal && (
                <ApplicationModal
                    mode="create"
                    form={form}
                    setForm={setForm}
                    onSave={handleCreate}
                    onClose={() => setShowModal(false)}
                />
            )}


            {showEditModal && (
                <ApplicationModal
                    mode="edit"
                    form={editForm}
                    setForm={setEditForm}
                    onSave={handleEditSave}
                    onClose={() => setShowEditModal(false)}
                />
            )}
        </div>
    );
}