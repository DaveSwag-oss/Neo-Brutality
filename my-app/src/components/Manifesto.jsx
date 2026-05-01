const MANIFESTO_ITEMS = [
  "01 // RAW OVER REFINED",
  "02 // NOISE IS SIGNAL",
  "03 // RUST IS BEAUTY",
  "04 // CHAOS IS STRUCTURE",
  "05 // THE GLITCH IS TRUTH",
  "06 // ALL SYSTEMS FAIL",
  "07 // PRESERVE THE WRECK",
];

const FACILITY_DATA = [
  ["FOUNDED", "1971"],
  ["WORKERS", "████"],
  ["INCIDENTS", "47"],
  ["SECTORS", "9-ACTIVE"],
  ["ARTIFACTS", "1,337"],
  ["STATUS", "ABANDONED"],
];

const NAV_LINKS = ["ARTIFACTS", "PROTOCOLS", "SIGNALS", "SECTORS", "ARCHIVE"];

function Manifesto() {
  return (
    <section className="manifesto-section noise-overlay">
      <div className="manifesto-bg-text font-bebas" aria-hidden="true">
        INDUSTRIAL
      </div>

      <div className="manifesto-container">

        {/* Quote column */}
        <div className="manifesto-col quote-col">
          <blockquote className="font-oswald quote-text">
            "THE MACHINE<br />
            <span className="text-primary orange-glow">NEVER</span><br />
            SLEEPS."
          </blockquote>
          <div className="font-mono text-muted uppercase label-bottom" style={{ fontSize: 10, letterSpacing: "0.1em" }}>
            — SYS/ANON // NODE-001
          </div>
        </div>

        {/* Manifesto column */}
        <div className="manifesto-col manifesto-col-main">
          <div className="manifesto-content-wrapper">
            <div className="font-mono text-primary orange-glow uppercase tracking-heavy mb-4" style={{ fontSize: 10 }}>
              ⚠ MANIFESTO v1.0 ⚠
            </div>
            <div className="font-mono text-muted manifesto-list" style={{ fontSize: 12, lineHeight: 1.6 }}>
              {MANIFESTO_ITEMS.map((item) => (
                <p key={item}>{item}</p>
              ))}
            </div>
          </div>
          <div className="approved-stamp-wrapper">
            <div className="approved-stamp font-bebas text-primary orange-glow">
              APPROVED
            </div>
          </div>
        </div>

        {/* Data column */}
        <div className="manifesto-col data-col">
          <div className="footer-nav-section mb-10">
            <div className="font-mono text-primary uppercase tracking-heavy mb-4" style={{ fontSize: 10 }}>
              // SECTORS
            </div>
            <nav className="footer-nav">
              {NAV_LINKS.map((link) => (
                <a key={link} href="#">▶ {link}</a>
              ))}
            </nav>
          </div>

          <div className="facility-data-section">
            <div className="font-mono text-accent green-glow uppercase tracking-heavy mb-4" style={{ fontSize: 10 }}>
              ▶ FACILITY DATA
            </div>
            <div>
              {FACILITY_DATA.map(([key, val]) => (
                <div key={key} className="facility-row">
                  <span className="font-mono text-muted uppercase" style={{ fontSize: 10, letterSpacing: "0.1em" }}>{key}</span>
                  <span className="font-vt" style={{ fontSize: 20 }}>{val}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default Manifesto;