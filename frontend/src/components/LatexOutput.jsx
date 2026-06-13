import { useState } from "react";

export default function LatexOutput({ latex }) {
  const [copied, setCopied] = useState(false);

  if (!latex) return null;

  const handleCopy = () => {
    navigator.clipboard.writeText(latex);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-[#1e293b] rounded-xl overflow-hidden shadow-lg">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
        <div className="flex items-center gap-2 text-[#8590a6]">
          <span className="material-symbols-outlined text-[18px]">code</span>
          <span className="text-xs font-bold tracking-wider uppercase">LaTeX Output</span>
        </div>
        <button
          onClick={handleCopy}
          className="flex items-center gap-2 text-xs font-bold text-[#8590a6] hover:text-white transition-colors border border-white/20 hover:border-white/40 px-3 py-1.5 rounded-lg"
        >
          <span className="material-symbols-outlined text-[16px]">
            {copied ? "check" : "content_copy"}
          </span>
          {copied ? "Copied!" : "Copy to Clipboard"}
        </button>
      </div>

      {/* Code */}
      <div className="p-6 overflow-x-auto">
        <pre className="text-sm leading-relaxed" style={{ fontFamily: "JetBrains Mono, monospace" }}>
          {latex.split("\n").map((line, i) => {
            const highlighted = line
              .replace(/(\\.+?(?=\{|\s|$))/g, '<span style="color:#89ceff">$1</span>')
              .replace(/(\{[^}]*\})/g, '<span style="color:#c3c0ff">$1</span>')
              .replace(/(%.+)/g, '<span style="color:#8590a6">$1</span>');
            return (
              <div
                key={i}
                className="text-[#e2dfff]"
                dangerouslySetInnerHTML={{ __html: highlighted || "&nbsp;" }}
              />
            );
          })}
        </pre>
      </div>
    </div>
  );
}