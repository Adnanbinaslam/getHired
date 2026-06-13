const getFileIcon = (filename) => {
  const ext = filename.split(".").pop().toLowerCase();
  if (ext === "pdf") return { icon: "picture_as_pdf", color: "text-red-500" };
  if (ext === "docx") return { icon: "description", color: "text-blue-500" };
  if (ext === "zip") return { icon: "folder_zip", color: "text-yellow-500" };
  return { icon: "insert_drive_file", color: "text-gray-500" };
};

const formatSize = (bytes) => {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
};

const getDisplayName = (filename) => {
  const parts = filename.split("-");
  return parts.length > 2 ? parts.slice(2).join("-") : filename;
};

export default function FileList({ files, onDownload, onDelete, searchQuery }) {
  const filtered = files.filter((f) =>
    getDisplayName(f.name).toLowerCase().includes(searchQuery.toLowerCase())
  );

  if (filtered.length === 0) {
    return (
      <p className="text-center py-8 text-[#45474c] text-sm">
        {searchQuery ? "No files match your search." : "No documents uploaded yet."}
      </p>
    );
  }

  return (
    <div className="space-y-3">
      {filtered.map((file) => {
        const { icon, color } = getFileIcon(file.name);
        const displayName = getDisplayName(file.name);
        return (
          <div
            key={file.name}
            className="bg-white border border-[#c5c6cd] rounded-xl px-6 py-4 flex items-center justify-between group hover:border-[#4b41e1]/30 hover:shadow-sm transition-all"
          >
            <div className="flex items-center gap-4">
              <span className={`material-symbols-outlined text-[28px] ${color}`}>{icon}</span>
              <div>
                <p className="text-sm font-semibold text-[#091426]">{displayName}</p>
                <p className="text-xs text-[#45474c] mt-0.5">{formatSize(file.size)}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => onDownload(file.name)}
                className="p-2 text-[#45474c] hover:text-[#4b41e1] hover:bg-[#4b41e1]/10 rounded-lg transition-all"
                title="Download"
              >
                <span className="material-symbols-outlined text-[20px]">download</span>
              </button>
              <button
                onClick={() => onDelete(file.name)}
                className="p-2 text-[#45474c] hover:text-red-500 hover:bg-red-50 rounded-lg transition-all opacity-0 group-hover:opacity-100"
                title="Delete"
              >
                <span className="material-symbols-outlined text-[20px]">delete</span>
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
}