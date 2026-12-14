import React, { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaTerminal, FaTimes } from "react-icons/fa";
import {
  PROFILE,
  SOCIAL_LINKS,
  SKILLS,
  WORK_EXPERIENCE,
  EDUCATION,
  PROJECTS,
} from "../data/siteData";

const QUICK_COMMANDS = [
  "help",
  "about",
  "skills",
  "experience",
  "projects",
  "contact",
  "cv",
  "theme",
];

function CommandPalette({ isOpen, onClose, theme, onToggleTheme, siteHost }) {
  const [input, setInput] = useState("");
  const [history, setHistory] = useState([
    {
      cmd: "welcome",
      lines: [
        `Selamat datang di terminal interaktif ${PROFILE.shortName}.`,
        `Ketik "help" atau klik perintah cepat di atas untuk mulai.`,
      ],
    },
  ]);
  const [cmdHistory, setCmdHistory] = useState([]);
  const [historyIdx, setHistoryIdx] = useState(-1);

  const inputRef = useRef(null);
  const bodyRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [isOpen]);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [history, isOpen]);

  if (!isOpen) return null;

  const runCommand = (rawCmd) => {
    const cmd = rawCmd.trim().toLowerCase();
    if (!cmd) return;

    setCmdHistory((prev) => [rawCmd.trim(), ...prev]);
    setHistoryIdx(-1);

    if (cmd === "clear") {
      setHistory([]);
      setInput("");
      return;
    }

    let lines = [];

    switch (cmd) {
      case "help":
        lines = [
          "Perintah yang tersedia:",
          "  about       - Ringkasan profil & keahlian",
          "  skills      - Stack teknologi & peralatan",
          "  experience  - Riwayat pengalaman kerja",
          "  education   - Riwayat pendidikan",
          "  projects    - Daftar proyek utama",
          "  contact     - Email, WhatsApp & sosial media",
          "  home        - Buka halaman Beranda",
          "  cv          - Buka halaman Curriculum Vitae",
          "  repos       - Buka halaman GitHub Repo",
          "  theme       - Ganti Light / Dark mode",
          "  clear       - Bersihkan layar terminal",
        ];
        break;

      case "about":
        lines = [
          `${PROFILE.fullName} — ${PROFILE.role}`,
          `${PROFILE.subtitle} (${PROFILE.location})`,
          "",
          PROFILE.shortSummary,
        ];
        break;

      case "skills":
        lines = SKILLS.map((s) => `[${s.category}] ${s.items}`);
        break;

      case "experience":
        lines = WORK_EXPERIENCE.map(
          (w) => `• ${w.role} @ ${w.company} (${w.period})`
        );
        break;

      case "education":
        lines = EDUCATION.map((e) => `• ${e.school} — ${e.detail}`);
        break;

      case "projects":
        lines = PROJECTS.slice(-6)
          .reverse()
          .map((p) => `• ${p.title} (${p.env})`);
        lines.push("", 'Ketik "go projects" atau buka /projects untuk lengkapnya.');
        break;

      case "contact":
        lines = [
          `Email     : ${PROFILE.emails.primary} / ${PROFILE.emails.secondary}`,
          `WhatsApp  : ${PROFILE.phones.waDisplay}`,
          `Lokasi    : ${PROFILE.location}`,
          `GitHub    : ${SOCIAL_LINKS.github.label}`,
          `LinkedIn  : ${SOCIAL_LINKS.linkedin.label}`,
          `Instagram : ${SOCIAL_LINKS.instagram.label}`,
        ];
        break;

      case "theme":
        onToggleTheme();
        lines = [
          `Tema diubah ke ${theme === "dark" ? "Light Mode" : "Dark Mode"}.`,
        ];
        break;

      case "home":
      case "go home":
        navigate("/");
        onClose();
        return;

      case "cv":
      case "go cv":
        navigate("/cv");
        onClose();
        return;

      case "go projects":
        navigate("/projects");
        onClose();
        return;

      case "repos":
      case "go repos":
        navigate("/repos");
        onClose();
        return;

      default:
        lines = [
          `Perintah tidak dikenal: "${rawCmd.trim()}". Ketik "help" untuk daftar perintah.`,
        ];
        break;
    }

    setHistory((prev) => [...prev, { cmd: rawCmd.trim(), lines }]);
    setInput("");
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      runCommand(input);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      if (cmdHistory.length === 0) return;
      const nextIdx = Math.min(historyIdx + 1, cmdHistory.length - 1);
      setHistoryIdx(nextIdx);
      setInput(cmdHistory[nextIdx]);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      if (historyIdx <= 0) {
        setHistoryIdx(-1);
        setInput("");
      } else {
        const nextIdx = historyIdx - 1;
        setHistoryIdx(nextIdx);
        setInput(cmdHistory[nextIdx]);
      }
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 print:hidden"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-xl overflow-hidden bg-slate-900 text-slate-100 border border-slate-700 shadow-2xl font-mono text-xs sm:text-sm"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Title bar */}
        <div className="flex items-center justify-between px-4 py-2.5 bg-slate-800 border-b border-slate-700">
          <div className="flex items-center gap-2 text-slate-300">
            <FaTerminal className="text-orange-500" />
            <span className="font-semibold text-xs">
              {PROFILE.githubUsername}@{siteHost} — terminal
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="hidden sm:inline text-[11px] text-slate-400">
              ESC untuk tutup
            </span>
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup terminal"
              className="p-1 rounded text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
            >
              <FaTimes />
            </button>
          </div>
        </div>

        {/* Quick commands */}
        <div className="flex flex-wrap gap-1.5 px-4 py-2 bg-slate-800/60 border-b border-slate-700/80">
          {QUICK_COMMANDS.map((cmd) => (
            <button
              key={cmd}
              type="button"
              onClick={() => runCommand(cmd)}
              className="px-2 py-0.5 rounded bg-slate-800 hover:bg-orange-500 text-slate-300 hover:text-white border border-slate-700 text-[11px] transition-colors"
            >
              {cmd}
            </button>
          ))}
        </div>

        {/* Output area */}
        <div
          ref={bodyRef}
          className="p-4 h-72 sm:h-80 overflow-y-auto space-y-3 bg-slate-950/90"
        >
          {history.map((entry, idx) => (
            <div key={idx} className="space-y-1">
              <div className="flex items-center gap-2 text-orange-400">
                <span className="text-emerald-400">$</span>
                <span>{entry.cmd}</span>
              </div>
              <div className="pl-4 text-slate-300 space-y-0.5 whitespace-pre-wrap">
                {entry.lines.map((line, lIdx) => (
                  <div key={lIdx}>{line || "\u00A0"}</div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Input line */}
        <div className="flex items-center gap-2 px-4 py-3 bg-slate-900 border-t border-slate-800">
          <span className="text-emerald-400 font-bold">$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder='Ketik perintah (misal: help, about, skills, cv)...'
            className="w-full bg-transparent text-slate-100 placeholder-slate-500 focus:outline-none"
          />
        </div>
      </div>
    </div>
  );
}

export default CommandPalette;
