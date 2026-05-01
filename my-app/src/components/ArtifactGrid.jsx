import { useState, useEffect } from "react";

const ARTIFACTS = [
  { id: "ART-001", title: "RUST PROTOCOL", cat: "SYSTEM//BREACH", year: "20██", status: "CORRUPTED", color: "text-destructive", img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600", size: "row-span-2", desc: "Fragment recovered from Zone-4. Data partially intact." },
  { id: "ART-002", title: "VOID SIGNAL", cat: "AUDIO//CORRUPT", year: "20██", status: "ACTIVE", color: "text-accent", img: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=600", size: "", desc: "Frequency pattern detected at 3:47AM. Source unidentified." },
  { id: "ART-003", title: "IRON GHOST", cat: "VISUAL//NOISE", year: "19██", status: "CLASSIFIED", color: "text-secondary", img: "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=600", size: "", desc: "Visual artifact. Exposure causes system instability." },
  { id: "ART-004", title: "DEAD CHANNEL", cat: "NETWORK//LOST", year: "20██", status: "OFFLINE", color: "text-muted", img: "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=600", size: "col-span-2", desc: "Last ping: 4081 days ago. Node presumed destroyed." },
  { id: "ART-005", title: "TOXIC MESH", cat: "BIO//HAZARD", year: "20██", status: "DANGER", color: "text-primary", img: "https://images.unsplash.com/photo-1581090464777-f3220bbe1b8b?w=600", size: "", desc: "Biometric lock. 3 failed attempts. Alert dispatched." },
];

function ArtifactCard({ id, title, cat, year, status, color, img, size, desc }) {
  const [glitch, setGlitch] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setGlitch(true);
      setTimeout(() => setGlitch(false), 120);
    }, 3000 + Math.random() * 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className={`artifact-card rust-border ${size}`}
      style={{ filter: glitch ? "hue-rotate(90deg) contrast(1.4)" : "none" }}
    >
      <div className="card-image-wrap">
        <img src={img} alt={title} />
        <div className="id-stamp font-mono text-primary orange-glow">[{id}]</div>
        <div className={`status-badge font-mono ${color} blink`}>● {status}</div>
      </div>
      <div className="card-body">
        <div className="card-cat font-mono">{cat} // {year}</div>
        <h3 className="card-title font-bebas">{title}</h3>
        <p className="card-desc font-mono">{desc}</p>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, marginTop: 12 }}>
          <span className="text-accent green-glow font-mono">▶ RETRIEVE_DATA</span>
          <span className="text-muted font-mono">{Math.floor(Math.random() * 900 + 100)} KB</span>
        </div>
      </div>
      <div className="corner top-l" /><div className="corner top-r" />
      <div className="corner bot-l" /><div className="corner bot-r" />
    </div>
  );
}

function ArtifactGrid() {
  return (
    <section className="artifact-section noise-overlay">
      <div className="section-header">
        <div className="ascii-line font-mono">╔═══╡ ARTIFACT_DUMP ╞══════════════════════════════╗</div>
        <div className="header-flex">
          <h2 className="font-bebas main-dump-title">
            DUMP<br /><span className="text-primary orange-glow">FILES</span>
          </h2>
          <div className="stats-badge heavy-border font-mono">
            TOTAL: 1,337 ARTIFACTS<br />CLASSIFIED: 994
          </div>
          <p className="font-mono header-desc">
            RAW DATA FRAGMENTS FROM SECTORS 4–9.<br />
            HANDLE WITH EXTREME CAUTION.<br />
            <span className="text-primary">INTEGRITY NOT GUARANTEED.</span>
          </p>
        </div>
        <div className="ascii-line font-mono">╚══════════════════════════════════════════════════╝</div>
      </div>

      <div className="artifact-grid">
        {ARTIFACTS.map((artifact) => (
          <ArtifactCard key={artifact.id} {...artifact} />
        ))}
      </div>
    </section>
  );
}

export default ArtifactGrid;