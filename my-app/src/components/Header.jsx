import { useState, useEffect, useRef } from "react";

const ASCII_CHARS = "█▓▒░╔╗╚╝║═╠╣╦╩╬▄▀■□▪▫◆◇●○◉◈⚠⚡☢☣✕✗";

const TICKER_ITEMS = [
  "██ SECTOR 7 BREACH ██",
  "ARTIFACT #1337 — CLASSIFIED",
  "SIGNAL LOST... RECONNECTING",
  "ERROR 0x4F3A — MEMORY CORRUPT",
  "FACTORY UPTIME: 4081 DAYS",
  "HAZMAT LEVEL: CRITICAL",
  "CORE TEMPERATURE: ████°C",
  "VOID_NET PROTOCOL ACTIVE",
  "⚠ ALL CAMERAS OFFLINE ⚠",
  "COMPILING RUIN...",
  "ARTIFACT DUMP IN PROGRESS",
  "☢ RADIATION: NOMINAL ☢",
];

const RAIN_COUNT = 16;

function AsciiRain() {
  const [chars, setChars] = useState(() =>
    Array.from({ length: RAIN_COUNT }, () => ({
      left: Math.random() * 100,
      delay: Math.random() * 3,
      duration: 2 + Math.random() * 3,
      char: ASCII_CHARS[Math.floor(Math.random() * ASCII_CHARS.length)],
    }))
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setChars((prev) =>
        prev.map((c) => ({
          ...c,
          char: ASCII_CHARS[Math.floor(Math.random() * ASCII_CHARS.length)],
        }))
      );
    }, 200);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="ascii-rain-overlay">
      {chars.map((c, i) => (
        <span
          key={i}
          className="rain-char"
          style={{
            left: `${c.left}%`,
            animationDelay: `${c.delay}s`,
            animationDuration: `${c.duration}s`,
          }}
        >
          {c.char}
        </span>
      ))}
    </div>
  );
}

function Ticker() {
  const fullList = [...TICKER_ITEMS, ...TICKER_ITEMS];
  return (
    <div className="ticker-wrap">
      <div className="ticker-scroll">
        {fullList.map((item, i) => (
          <span key={i} className="ticker-item">{item}</span>
        ))}
      </div>
    </div>
  );
}

function Header() {
  const [time, setTime] = useState("");
  const [glitch, setGlitch] = useState(false);

  // Clock
  useEffect(() => {
    function updateClock() {
      const now = new Date();
      const str = [now.getHours(), now.getMinutes(), now.getSeconds()]
        .map((n) => String(n).padStart(2, "0"))
        .join(":");
      setTime(str);
    }
    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  // Breach status glitch
  useEffect(() => {
    const interval = setInterval(() => {
      setGlitch(true);
      setTimeout(() => setGlitch(false), 150);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="main-header rust-bg noise-overlay">
      <AsciiRain />

      {/* Status bar */}
      <div className="status-bar font-mono">
        <span className="text-primary orange-glow">▶ SYS:ONLINE</span>
        <span className="text-accent" style={{ opacity: glitch ? 0.2 : 1, transition: "opacity 0.1s" }}>
          ● SEC_BREACH_DETECTED
        </span>
        <span className="font-vt green-glow">{time}</span>
        <span style={{ color: "#555" }}>NODE_ID: [F4C-77B]</span>
        <span className="text-primary blink">▌</span>
      </div>

      <div className="ascii-line px-4 font-mono text-muted">
        ╔══════════════════════════════════════════════════════════════════════════════════════════════════════╗
      </div>

      {/* Main content */}
      <div className="content-body">
        <div className="classified-label font-mono">
          ⚠ CLASSIFIED // SECTOR-7G // ACCESS: ROOT ⚠
        </div>
        <div className="title-block">
          <div className="ghost-text font-bebas">DIGITAL<br />JUNKYARD</div>
          <h1 className="glitch-text font-bebas" data-text="DIGITAL">DIGITAL</h1>
          <h1 className="glitch-text font-bebas text-primary orange-glow" data-text="JUNKYARD" style={{ marginTop: "-0.12em" }}>
            JUNKYARD
          </h1>
        </div>
        <div className="subtitle-badge heavy-border font-mono">
          <p>
            ARTIFACT REPOSITORY v4.7.1<br />
            <span className="text-accent green-glow">██ SYSTEM COMPROMISED ██</span>
            {" "}— unauthorized access logged.<br />
            All data fragments corrupted. Proceed at own risk.
          </p>
        </div>
      </div>

      <div className="ascii-line px-4 font-mono text-muted" style={{ marginTop: 24 }}>
        ╠══╡ ARTIFACTS: 1,337 ╞═══╡ CORRUPTION: 73% ╞═══╡ UPTIME: 4081d 6h ╞═══╡ TEMP: ██°C ╞══╣
      </div>

      {/* HUD row */}
      <div className="hud-row" style={{ borderTop: "2px solid #383838" }}>
        <div className="hud-item" style={{ borderRight: "2px solid #383838" }}>
          <span className="label">STATUS</span>
          <span className="val text-destructive crt-glow">CRITICAL</span>
        </div>
        <div className="hud-item" style={{ borderRight: "2px solid #383838" }}>
          <span className="label">SECTOR</span>
          <span className="val text-secondary crt-glow">7-GAMMA</span>
        </div>
        <div className="hud-item" style={{ borderRight: "2px solid #383838" }}>
          <span className="label">PROTOCOL</span>
          <span className="val text-accent crt-glow">VOID_NET</span>
        </div>
        <div className="hud-item">
          <span className="label">OPERATOR</span>
          <span className="val crt-glow" style={{ color: "#555" }}>UNKNOWN</span>
        </div>
      </div>

      {/* Warning badge */}
      <div className="warning-badge rust-border font-mono">
        <div className="text-primary orange-glow">⚡ WARNING ⚡</div>
        <div>INDUSTRIAL ZONE<br />NO TRESPASSING<br />VOLTAGE: 11kV</div>
        <div className="text-accent" style={{ marginTop: 8, fontSize: 12 }}>UNIT №: 0xDEADBEEF</div>
      </div>

      <div className="scan-line-flicker" />

      <Ticker />
    </header>
  );
}

export default Header;