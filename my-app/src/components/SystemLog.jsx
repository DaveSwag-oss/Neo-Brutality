const INITIAL_LOGS = [
  { time: "04:13:07", level: "CRIT", msg: "Memory segment 0x7FFAA overwritten — data lost" },
  { time: "04:13:09", level: "WARN", msg: "Unauthorized access: node VOID-7 responded" },
  { time: "04:13:11", level: "INFO", msg: "Fragment #0xDEAD recovered — 43% integrity" },
  { time: "04:13:14", level: "CRIT", msg: "Sector 7G offline. Failover initiated" },
  { time: "04:13:15", level: "ERR", msg: "Core temp exceeded threshold — cooling failed" },
  { time: "04:13:18", level: "WARN", msg: "Signal detected on freq 88.7MHz — unclassified" },
  { time: "04:13:20", level: "INFO", msg: "Archive compression: artifact_dump_v7.tar.gz" },
  { time: "04:13:22", level: "ERR", msg: "Firewall bypass: packet origin unknown" },
  { time: "04:13:25", level: "INFO", msg: "Scan complete — 1,337 artifacts indexed" },
  { time: "04:13:28", level: "CRIT", msg: "SYSTEM INTEGRITY: 27% — EMERGENCY PROTOCOL" },
];

const LEVEL_CLASS = {
  CRIT: "log-crit",
  WARN: "log-warn",
  ERR: "log-err",
  INFO: "log-info",
};

const SYSTEM_STATS = [
  { label: "CPU LOAD", val: 94, color: "#ff0000" },
  { label: "MEMORY", val: 78, color: "hsl(16 100% 50%)" },
  { label: "CORRUPTION", val: 73, color: "#facc15" },
  { label: "SIGNAL STR", val: 12, color: "hsl(120 100% 40%)" },
];

function SystemLog() {
  return (
    <section style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24, padding: "48px 16px", borderBottom: "4px solid #383838" }}>

      {/* Log panel */}
      <div className="rust-border" style={{ background: "rgba(0,0,0,0.6)", overflow: "hidden", display: "flex", flexDirection: "column" }}>
        <div style={{ background: "rgba(255,255,255,0.05)", borderBottom: "2px solid #383838", padding: "8px 16px", display: "flex", justifyContent: "space-between" }}>
          <span className="font-mono text-primary orange-glow" style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.1em" }}>▶ SYSTEM_LOG</span>
          <span className="font-mono text-muted blink" style={{ fontSize: 10 }}>● LIVE</span>
        </div>
        <div style={{ height: 288, overflowY: "auto", padding: 16, display: "flex", flexDirection: "column", gap: 4 }}>
          {INITIAL_LOGS.map((log, i) => (
            <div key={i} style={{ display: "flex", gap: 12, fontFamily: "var(--font-mono)", fontSize: 12 }}>
              <span style={{ color: "#555", whiteSpace: "nowrap" }}>[{log.time}]</span>
              <span className={LEVEL_CLASS[log.level]} style={{ whiteSpace: "nowrap" }}>{log.level}</span>
              <span style={{ color: "rgba(255,255,255,0.7)" }}>{log.msg}</span>
            </div>
          ))}
          <div style={{ display: "flex", gap: 12, fontFamily: "var(--font-mono)", fontSize: 12 }}>
            <span style={{ color: "#555" }}>[04:13:30]</span>
            <span className="log-info">INFO</span>
            <span style={{ color: "rgba(255,255,255,0.7)" }}>Awaiting input<span className="blink">_</span></span>
          </div>
        </div>
      </div>

      {/* Stats panel */}
      <div className="rust-border" style={{ overflow: "hidden", display: "flex", flexDirection: "column" }}>
        <div style={{ background: "rgba(255,255,255,0.05)", borderBottom: "2px solid #383838", padding: "8px 16px" }}>
          <span className="font-mono text-primary orange-glow" style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.1em" }}>▶ SYSTEM_STATUS</span>
        </div>

        {SYSTEM_STATS.map((stat) => (
          <div key={stat.label} className="stat-row">
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end" }}>
              <span className="font-mono text-muted" style={{ fontSize: 10, textTransform: "uppercase", letterSpacing: "0.1em" }}>{stat.label}</span>
              <span className="font-vt" style={{ fontSize: 20 }}>{stat.val}%</span>
            </div>
            <div className="progress-bg">
              <div className="progress-fill" style={{ width: `${stat.val}%`, backgroundColor: stat.color }} />
            </div>
          </div>
        ))}

        <div style={{ padding: 16, fontFamily: "var(--font-mono)", fontSize: 12, color: "#555", borderTop: "2px solid #383838", background: "rgba(0,0,0,0.2)" }}>
          <pre style={{ color: "hsla(16, 100%, 50%, 0.5)", userSelect: "none", margin: 0 }}>
{`╔══════════════╗
║ ░░▓▓██▓▓░░░  ║
║ ▒▒▒▓▓▓▒▒▒▒  ║  ZONE-7
║ ░░░░▒▒▒░░░░ ║  CLASSIFIED
╚══════════════╝`}
          </pre>
        </div>
      </div>

    </section>
  );
}

export default SystemLog;