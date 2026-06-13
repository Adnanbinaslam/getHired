const timelineSteps = ["Applied", "Got Revert", "Interviewing", "Offer"];

export default function ApplicationDrawer({ app, onClose,onEdit }) {
  if (!app) return null;

  const formatDate = (date) =>
    new Date(date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

  const getTimelineStep = (status) => {
    const idx = timelineSteps.indexOf(status);
    return idx === -1 ? 0 : idx;
  };

  const currentIdx = getTimelineStep(app.status);

  return (
    <div className="fixed inset-y-0 right-0 w-full max-w-md bg-white border-l border-[#c5c6cd] shadow-2xl z-50 flex flex-col">
      {/* Header */}
      <div className="p-6 flex justify-between items-center bg-[#d8e3fb]/30">
        <h2 className="text-2xl font-bold text-[#091426]" style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}>
          {app.company}
        </h2>
        <button onClick={onClose} className="text-[#45474c] hover:text-[#091426] transition-colors">
          <span className="material-symbols-outlined">close</span>
        </button>
      </div>

      <div className="p-6 flex-1 overflow-y-auto space-y-8">
        {/* Role + Date */}
        <div>
          <h3 className="text-2xl font-bold text-[#091426]" style={{ fontFamily: "Plus Jakarta Sans, sans-serif" }}>
            {app.role}
          </h3>
          <p className="text-sm text-[#45474c] flex items-center gap-2 mt-1">
            {formatDate(app.dateApplied)}
            <span className="w-1 h-1 rounded-full bg-[#c5c6cd]" />
            {app.status}
          </p>
        </div>

        {/* Timeline */}
        <div>
          <h4 className="text-xs font-bold text-[#45474c] uppercase tracking-wider mb-4">Application Timeline</h4>
          <div className="relative pl-3 space-y-6">
            <div className="absolute left-2.5 top-2 bottom-2 w-0.5 bg-[#c5c6cd]/30" />
            {timelineSteps.map((step, idx) => {
              const done = idx < currentIdx;
              const current = idx === currentIdx;
              return (
                <div key={step} className="relative flex items-start gap-4">
                  {done ? (
                    <div className="w-6 h-6 rounded-full bg-[#34d399] flex items-center justify-center z-10 shrink-0 ring-4 ring-white">
                      <span className="material-symbols-outlined text-white text-[14px]">check</span>
                    </div>
                  ) : current ? (
                    <div className="w-6 h-6 rounded-full bg-[#091426] flex items-center justify-center z-10 shrink-0 ring-4 ring-white">
                      <div className="w-2 h-2 rounded-full bg-white" />
                    </div>
                  ) : (
                    <div className="w-6 h-6 rounded-full bg-[#e0e3e5] z-10 shrink-0 ring-4 ring-white border border-[#c5c6cd]" />
                  )}
                  <div>
                    <p className="text-sm font-semibold text-[#091426]">{step}</p>
                    <p className="text-xs text-[#45474c] mt-0.5">
                      {done ? "Completed" : current ? "Current stage" : "Pending"}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Notes */}
        {app.notes && (
          <div>
            <h4 className="text-xs font-bold text-[#45474c] uppercase tracking-wider mb-3">Candidate Notes</h4>
            <div className="bg-[#d8e3fb]/40 border border-[#bcc7de] rounded-xl p-4">
              <p className="text-sm text-[#091426] italic leading-relaxed">"{app.notes}"</p>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div className="p-6 flex gap-3">
        <button className="flex-1 py-3 bg-[#091426] text-white rounded-xl text-xs font-bold hover:bg-[#091426]/90 transition-colors shadow-md tracking-wider uppercase" onClick={onEdit}>
          Edit Application
        </button>
        <button className="px-4 py-3 border border-[#c5c6cd] rounded-xl text-[#45474c] hover:text-red-600 hover:border-red-300 transition-colors flex items-center justify-center">
          <span className="material-symbols-outlined">delete</span>
        </button>
      </div>
    </div>
  );
}