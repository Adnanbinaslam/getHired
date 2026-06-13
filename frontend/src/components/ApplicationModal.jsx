export default function ApplicationModal({ mode = "create", form, setForm, onSave, onClose }) {
  const isEdit = mode === "edit";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#191c1e]/40 backdrop-blur-sm">
      <div className="bg-white rounded-4xl shadow-2xl border border-[#c5c6cd] w-full max-w-xl p-10 relative">
        <button onClick={onClose} className="absolute top-6 right-6 text-[#45474c] hover:text-[#091426] transition-colors">
          <span className="material-symbols-outlined">close</span>
        </button>

        <div className="mb-8">
          <h3 className="text-3xl font-bold text-[#091426]" style={{ fontFamily: "Plus Jakarta Sans, sans-serif", letterSpacing: "-0.02em" }}>
            {isEdit ? "Edit Application" : "Create Application"}
          </h3>
          <p className="text-[#45474c] mt-2 text-base">
            {isEdit ? "Update the details of your job application." : "Enter the details of your new job opportunity to track it."}
          </p>
        </div>

        <div className="space-y-6">
          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-[#3c475a] uppercase tracking-wider">Company Name</label>
            <input
              className="w-full bg-[#f2f4f6] border border-[#c5c6cd] rounded-xl p-3.5 text-base text-[#091426] placeholder:text-[#45474c]/50 focus:border-[#4b41e1] focus:ring-2 focus:ring-[#4b41e1]/20 outline-none transition-all"
              placeholder="e.g. Stripe, Google, Acme Corp"
              value={form.company}
              onChange={(e) => setForm({ ...form, company: e.target.value })}
            />
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-[#3c475a] uppercase tracking-wider">Role Title</label>
            <input
              className="w-full bg-[#f2f4f6] border border-[#c5c6cd] rounded-xl p-3.5 text-base text-[#091426] placeholder:text-[#45474c]/50 focus:border-[#4b41e1] focus:ring-2 focus:ring-[#4b41e1]/20 outline-none transition-all"
              placeholder="e.g. Senior Product Designer"
              value={form.role}
              onChange={(e) => setForm({ ...form, role: e.target.value })}
            />
          </div>

          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-[#3c475a] uppercase tracking-wider">Current Status</label>
              <div className="relative">
                <select
                  className="w-full bg-[#f2f4f6] border border-[#c5c6cd] rounded-xl p-3.5 text-base text-[#091426] focus:border-[#4b41e1] focus:ring-2 focus:ring-[#4b41e1]/20 outline-none appearance-none cursor-pointer"
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value })}
                >
                  <option>Applied</option>
                  <option>Got Revert</option>
                  <option>Interviewing</option>
                  <option>Offer</option>
                  <option>Rejected</option>
                </select>
                <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-[#45474c] pointer-events-none">
                  expand_more
                </span>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="block text-xs font-bold text-[#3c475a] uppercase tracking-wider">Date Applied</label>
              <input
                type="date"
                className="w-full bg-[#f2f4f6] border border-[#c5c6cd] rounded-xl p-3.5 text-base text-[#091426] focus:border-[#4b41e1] focus:ring-2 focus:ring-[#4b41e1]/20 outline-none transition-all"
                value={form.dateApplied?.split("T")[0] || ""}
                onChange={(e) => setForm({ ...form, dateApplied: e.target.value })}
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="block text-xs font-bold text-[#3c475a] uppercase tracking-wider">Notes</label>
            <textarea
              className="w-full bg-[#f2f4f6] border border-[#c5c6cd] rounded-xl p-3.5 text-base text-[#091426] placeholder:text-[#45474c]/50 focus:border-[#4b41e1] focus:ring-2 focus:ring-[#4b41e1]/20 outline-none transition-all resize-none"
              placeholder="Any notes about this application..."
              rows={3}
              value={form.notes}
              onChange={(e) => setForm({ ...form, notes: e.target.value })}
            />
          </div>
        </div>

        <div className="mt-10 flex justify-end gap-4">
          <button
            onClick={onClose}
            className="px-8 py-3.5 rounded-xl border border-[#c5c6cd] text-xs font-bold text-[#45474c] hover:bg-[#e6e8ea] transition-colors tracking-wider uppercase"
          >
            Cancel
          </button>
          <button
            onClick={onSave}
            className={`px-8 py-3.5 rounded-xl text-white text-xs font-bold transition-all shadow-md tracking-wider uppercase ${
              isEdit ? "bg-[#4b41e1] hover:bg-[#645efb]" : "bg-[#091426] hover:bg-[#091426]/90"
            }`}
          >
            {isEdit ? "Save Changes" : "Save Application"}
          </button>
        </div>
      </div>
    </div>
  );
}