import { useRef, useState } from "react";

export default function DropZone({ onUpload, uploading }) {
  const fileInputRef = useRef(null);
  const [dragOver, setDragOver] = useState(false);

  const handleDrop = (e) => {
    e.preventDefault();
    setDragOver(false);
    onUpload(e.dataTransfer.files[0]);
  };

  return (
    <div
      className={`border-2 border-dashed rounded-2xl p-16 flex flex-col items-center justify-center gap-4 transition-all cursor-pointer ${
        dragOver ? "border-[#4b41e1] bg-[#4b41e1]/5" : "border-[#4b41e1]/40 bg-white"
      }`}
      onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
      onDragLeave={() => setDragOver(false)}
      onDrop={handleDrop}
    >
      <div className="w-14 h-14 rounded-2xl bg-[#4b41e1]/10 flex items-center justify-center">
        <span className="material-symbols-outlined text-[#4b41e1] text-[32px]">upload_file</span>
      </div>
      <div className="text-center">
        <p className="text-lg font-bold text-[#091426]" style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}>
          Drag & drop files here
        </p>
        <p className="text-sm text-[#45474c] mt-1">PDF, DOCX, or ZIP (max. 10MB)</p>
      </div>
      <button
        onClick={() => fileInputRef.current?.click()}
        disabled={uploading}
        className="bg-[#4b41e1] hover:bg-[#645efb] disabled:opacity-60 text-white px-6 py-3 rounded-xl text-sm font-semibold flex items-center gap-2 transition-all shadow-sm"
      >
        <span className="material-symbols-outlined text-[18px]">add</span>
        {uploading ? "Uploading..." : "Browse Files"}
      </button>
      <input
        ref={fileInputRef}
        type="file"
        accept=".pdf,.docx,.zip"
        className="hidden"
        onChange={(e) => onUpload(e.target.files[0])}
      />
    </div>
  );
}