export default function JobDescription({ jobDescription, setJobDescription }) {
  return (
    <div className="bg-white border border-[#c5c6cd] rounded-xl p-6 shadow-sm">
      <div className="flex items-center gap-2 mb-4">
        <span className="material-symbols-outlined text-[#4b41e1] text-[20px]">work</span>
        <h3 className="text-base font-bold text-[#091426]" style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}>
          Paste Job Description
        </h3>
      </div>
      <textarea
        className="w-full bg-[#f2f4f6] border border-[#c5c6cd] rounded-xl p-4 text-sm text-[#091426] placeholder:text-[#45474c]/50 focus:border-[#4b41e1] focus:ring-2 focus:ring-[#4b41e1]/20 outline-none transition-all resize-none"
        style={{ minHeight: "380px" }}
        placeholder="Paste the full job description here..."
        value={jobDescription}
        onChange={(e) => setJobDescription(e.target.value)}
      />
    </div>
  );
}