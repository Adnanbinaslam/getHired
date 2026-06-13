



import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import UploadResume from "../components/UploadResume";
import JobDescription from "../components/JobDescription";
import LatexOutput from "../components/LatexOutput";

export default function ResumeOptimizer() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [resumeText, setResumeText] = useState("");
  const [uploadedFile, setUploadedFile] = useState(null);
  const [jobDescription, setJobDescription] = useState("");
  const [latex, setLatex] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [dragOver, setDragOver] = useState(false);

  const handleGenerate = async () => {
    if (!resumeText && !uploadedFile) {
      setError("Please provide your resume.");
      return;
    }
    if (!jobDescription) {
      setError("Please provide a job description.");
      return;
    }

    setError("");
    setLoading(true);
    setLatex("");

    try {
      const formData = new FormData();
      if (uploadedFile) {
        formData.append("resume", uploadedFile);
      } else {
        formData.append("resumeText", resumeText);
      }
      formData.append("jobDescription", jobDescription);

      const res = await axios.post(
        "http://localhost:5000/api/resume/optimize",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "multipart/form-data",
          },
        }
      );
      setLatex(res.data.latex);
    } catch (err) {
      setError(err.response?.data?.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-[#f7f9fb]">
      <Sidebar />

      <div className="flex-1 ml-64 flex flex-col min-h-screen">
        <Topbar />

        <main className="flex-1 p-10">
          <div className="max-w-6xl mx-auto space-y-8">

            {/* Header */}
            <div>
              <h2 className="text-3xl font-bold text-[#091426]" style={{ fontFamily: "Plus Jakarta Sans, sans-serif", letterSpacing: "-0.02em" }}>
                Resume Optimizer
              </h2>
              <p className="text-[#45474c] mt-2 text-base">
                Tailor your resume to specific job descriptions using advanced AI analysis.
              </p>
            </div>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 text-sm">
                {error}
              </div>
            )}

            {/* Dual Pane */}
            <div className="grid grid-cols-2 gap-6">
              <UploadResume
                resumeText={resumeText}
                setResumeText={setResumeText}
                uploadedFile={uploadedFile}
                setUploadedFile={setUploadedFile}
                dragOver={dragOver}
                setDragOver={setDragOver}
                error={error}
                setError={setError}
              />
              <JobDescription
                jobDescription={jobDescription}
                setJobDescription={setJobDescription}
              />
            </div>

            {/* Generate Button */}
            <div className="flex justify-center">
              <button
                onClick={handleGenerate}
                disabled={loading}
                className="bg-[#4b41e1] hover:bg-[#645efb] disabled:opacity-60 disabled:cursor-not-allowed text-white px-10 py-4 rounded-xl font-bold text-sm flex items-center gap-2 transition-all shadow-md tracking-wider uppercase"
              >
                {loading ? (
                  <>
                    <span className="material-symbols-outlined text-[20px] animate-spin">autorenew</span>
                    Generating...
                  </>
                ) : (
                  <>
                    <span className="material-symbols-outlined text-[20px]">auto_awesome</span>
                    Generate Optimized Resume
                  </>
                )}
              </button>
            </div>

            {/* LaTeX Output */}
            <LatexOutput latex={latex} />

          </div>
        </main>
      </div>
    </div>
  );
}