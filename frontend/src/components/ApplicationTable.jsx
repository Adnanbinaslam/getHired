const statusStyles = {
  Applied: "bg-gray-100 text-gray-700 border border-gray-300",
  "Got Revert": "bg-blue-100 text-blue-800 border border-blue-200",
  Interviewing: "bg-purple-100 text-purple-800 border border-purple-200",
  Offer: "bg-green-100 text-green-800 border border-green-200",
  Rejected: "bg-red-100 text-red-800 border border-red-200",
};

export default function ApplicationTable({ applications,onCreateClick, onRowClick }) {
  const formatDate = (date) =>
    new Date(date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" });

  const getInitial = (name) => name?.charAt(0).toUpperCase() || "?";

  return (
    <div className="bg-white border border-[#c5c6cd] rounded-xl overflow-hidden shadow-sm">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-[#c5c6cd] bg-[#f2f4f6]/50">
            {["Company Name", "Role", "Date Applied", "Status", ""].map((h) => (
              <th key={h} className="p-4 text-xs font-bold text-[#45474c] uppercase tracking-wider">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[#c5c6cd]/50">
          {applications.length === 0 ? (
            <tr>
              {/* <td colSpan={5} className="p-8 text-center text-[#45474c] text-sm">
                No applications yet. Click "Create Application" to get started.
              </td> */}
              <td colSpan={5} className="p-12 text-center">
                <button
                  onClick={onCreateClick}
                  className="bg-[#4b41e1] text-white px-6 py-2.5 rounded-xl text-xs font-bold flex items-center gap-2 hover:bg-[#645efb] transition-colors mx-auto"
                >
                  <span className="material-symbols-outlined text-[16px]">add</span>
                  New Application
                </button>
              </td>
            </tr>
          ) : (
            applications.map((app) => (
              <tr
                key={app._id}
                onClick={() => onRowClick(app)}
                className="hover:bg-[#f2f4f6]/30 transition-colors cursor-pointer group"
              >
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-md bg-[#eceef0] flex items-center justify-center border border-[#c5c6cd] text-[#091426] font-bold text-sm">
                      {getInitial(app.company)}
                    </div>
                    <span className="font-semibold text-[#091426] group-hover:text-[#4b41e1] transition-colors text-sm">
                      {app.company}
                    </span>
                  </div>
                </td>
                <td className="p-4 text-sm text-[#45474c]">{app.role}</td>
                <td className="p-4 text-sm text-[#45474c]">{formatDate(app.dateApplied)}</td>
                <td className="p-4">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-semibold ${statusStyles[app.status] || statusStyles["Applied"]}`}>
                    {app.status}
                  </span>
                </td>
                <td className="p-4 text-right">
                  <button className="text-[#45474c] opacity-0 group-hover:opacity-100 transition-opacity">
                    <span className="material-symbols-outlined text-[20px]">chevron_right</span>
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}