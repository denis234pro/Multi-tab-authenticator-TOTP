import { mfaContext } from "./context/MFAContext";
import MfaProfilePanel from "./components/MfaProfilePanel";
import MfaTokenPanel from "./components/MfaTokenPanel";

export default function App() {

  return (
    <div style={{
      minHeight: "100vh",
      background: "#0b0f19", // Deep space industrial void background 
      padding: "40px 20px",
      boxSizing: "border-box"
    }}>
      <header style={{ maxWidth: "1200px", margin: "0 auto 30px auto", borderBottom: "1px solid #1e293b", paddingBottom: "15px" }}>
        <h1 style={{ margin: 0, fontSize: "22px", color: "#f8fafc", fontFamily: "monospace", letterSpacing: "1px" }}>
          SECURE-AUTH MFA TOKENS
        </h1>
        <p style={{ margin: "5px 0 0 0", color: "#64748b", fontSize: "12px", fontFamily: "monospace" }}>
          Real-Time TOTP Cryptographic Synchronization
        </p>
      </header>

      <div style={{
        display: "grid",
        gridTemplateColumns: "1fr 2fr", // ◄ Enforces our targeted real-estate split!
        gap: "30px",
        maxWidth: "1200px",
        margin: "0 auto"
      }}>
        <aside>
          <MfaProfilePanel />
        </aside>
        <main>
          <MfaTokenPanel />
        </main>
      </div>

    </div>
  )
}
