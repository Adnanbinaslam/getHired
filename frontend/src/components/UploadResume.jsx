import { useRef } from "react";

export default function UploadResume({ resumeText, setResumeText, uploadedFile, setUploadedFile, dragOver, setDragOver, error, setError }) {
  const fileInputRef = useRef(null);

  const handleFileUpload = (file) => {
    if (!file || file.type !== "application/pdf") {
      setError("Please upload a PDF file.");
      return;
    }
    setUploadedFile(file);
    setResumeText(`[PDF uploaded: ${file.name}]`);
    setError("");
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    handleFileUpload(e.dataTransfer.files[0]);
  };

  return (
    <div className="bg-white border border-[#c5c6cd] rounded-xl p-6 shadow-sm">
      <div className="flex items-center gap-2 mb-4">
        <span className="material-symbols-outlined text-[#4b41e1] text-[20px]">draft</span>
        <h3 className="text-base font-bold text-[#091426]" style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}>
          Upload Your Resume
        </h3>
      </div>

      {/* Drop Zone */}
      <div
        className={`border-2 border-dashed rounded-xl p-6 transition-all cursor-pointer min-h-48 flex flex-col items-center justify-center gap-3 ${
          dragOver ? "border-[#4b41e1] bg-[#4b41e1]/5" : "border-[#c5c6cd] bg-[#f2f4f6]"
        }`}
        onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
      >
        <input
          ref={fileInputRef}
          type="file"
          accept=".pdf"
          className="hidden"
          onChange={(e) => handleFileUpload(e.target.files[0])}
        />
        {uploadedFile ? (
          <div className="text-center">
            <span className="material-symbols-outlined text-[#4b41e1] text-[48px]">picture_as_pdf</span>
            <p className="text-sm font-semibold text-[#091426] mt-2">File uploaded!</p>
            <p className="text-xs text-[#45474c] mt-1">Click to replace file</p>
          </div>
        ) : (
          <div className="text-center">
            <span className="material-symbols-outlined text-[#45474c] text-[48px]">picture_as_pdf</span>
            <p className="text-sm font-semibold text-[#091426] mt-2">Drag and drop your PDF here</p>
            <p className="text-xs text-[#45474c] mt-1">or click to browse from your computer</p>
          </div>
        )}
      </div>

      {/* Paste Text */}
      <div className="mt-4">
        <p className="text-xs font-bold text-[#45474c] uppercase tracking-wider mb-2">Or paste resume text</p>
        <textarea
          className="w-full bg-[#f2f4f6] border border-[#c5c6cd] rounded-xl p-3 text-sm text-[#091426] placeholder:text-[#45474c]/50 focus:border-[#4b41e1] focus:ring-2 focus:ring-[#4b41e1]/20 outline-none transition-all resize-none"
          placeholder="Paste your resume content here..."
          rows={5}
          value={resumeText.startsWith("[PDF") ? "" : resumeText}
          onChange={(e) => setResumeText(e.target.value)}
        />
      </div>
    </div>
  );
}