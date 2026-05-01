const FOOTER_LINKS = ["ARTIFACTS", "PROTOCOLS", "SIGNALS", "SECTORS", "ARCHIVE"];

function Footer() {
  return (
    <footer className="footer-terminal border-t-4 border-primary noise-overlay">
      <div className="footer-strip border-b-2 flex justify-between items-center px-4 py-2">
        <span className="ascii-bar font-mono text-primary">▓▓▓▓▒▒░░</span>
        <span className="font-mono text-muted-foreground uppercase" style={{ fontSize: 10, letterSpacing: "0.2em" }}>
          TRANSMISSION END — FREQUENCY CLEAR
        </span>
        <span className="ascii-bar font-mono text-primary">▓▓▓▓▒▒░░</span>
      </div>

      <div className="footer-grid">
        <div className="footer-col">
          <div className="font-bebas text-foreground" style={{ fontSize: "3rem", lineHeight: 0.8, marginBottom: 16 }}>
            DIGITAL<br /><span className="text-primary orange-glow">JUNKYARD</span>
          </div>
          <div className="font-mono text-muted-foreground uppercase" style={{ fontSize: 10, lineHeight: 1.6 }}>
            Artifact repository.<br />
            Est. sector 7G.<br />
            All data corrupted.
          </div>
        </div>

        <div className="footer-col">
          <div className="font-mono text-primary uppercase" style={{ fontSize: 10, letterSpacing: "0.4em", marginBottom: 24 }}>
            // SECTORS
          </div>
          <nav className="footer-nav">
            {FOOTER_LINKS.map((link) => (
              <a key={link} href="#">▶ {link}</a>
            ))}
          </nav>
        </div>

        <div className="footer-col">
          <div className="font-mono text-primary uppercase" style={{ fontSize: 10, letterSpacing: "0.4em", marginBottom: 24 }}>
            // BROADCAST
          </div>
          <div className="font-vt text-accent green-glow uppercase" style={{ fontSize: "2.5rem", marginBottom: 8 }}>
            ON AIR
          </div>
          <div className="font-mono text-muted-foreground uppercase" style={{ fontSize: 10, lineHeight: 1.6 }}>
            FREQ: 88.7 MHz<br />
            SIGNAL: WEAK<br />
            ENCODE: VOID_NET/v2
          </div>
          <pre className="font-mono text-primary" style={{ fontSize: 10, marginTop: 16, opacity: 0.5 }}>
            [▓▓▓▓▓░░░░░]{"\n"}SIGNAL: 42%
          </pre>
        </div>

        <div className="footer-col" style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
          <div className="rust-border" style={{ padding: 16, background: "rgba(0,0,0,0.4)" }}>
            <div className="font-mono text-destructive uppercase blink" style={{ fontSize: 10, letterSpacing: "0.1em", marginBottom: 8 }}>
              ⚠ SYSTEM WARNING
            </div>
            <p className="font-mono text-muted-foreground uppercase" style={{ fontSize: 10, lineHeight: 1.6, margin: 0 }}>
              This terminal is monitored.<br />
              All access attempts logged.<br />
              Unauthorized use is a federal offense.
            </p>
          </div>
          <div className="font-mono uppercase" style={{ fontSize: 9, color: "rgba(255,255,255,0.2)", letterSpacing: "0.1em", marginTop: 24 }}>
            © 197█ — ABANDONED INDUSTRIES CORP.<br />
            ALL RIGHTS FORGOTTEN.
          </div>
        </div>
      </div>

      <div className="footer-bottom border-t-2 border-border py-2" style={{ textAlign: "center" }}>
        <span className="font-mono uppercase" style={{ fontSize: 9, color: "rgba(255,255,255,0.2)", letterSpacing: "0.3em" }}>
          &gt;&gt;&gt; END OF TRANSMISSION // NODE_ID: 0xDEADBEEF // CHECKSUM: FAILED &lt;&lt;&lt;
        </span>
      </div>
    </footer>
  );
}

export default Footer;