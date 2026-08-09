import { useContext } from "react";
import { mfaContext } from "../context/MFAContext";

export default function MfaTokenPanel() {
    // Grab the tools from the main context file to use ; 
    const { authAccounts, remainingSeconds } = useContext(mfaContext);
    const clockPercentage = (remainingSeconds / 30) * 100;

    //Function engine to safely format the token string and split; 
    const formatMfaTokenStr = (rawTokenStr) => {
        // Check for incorrect or corrupted data inputs first; 
        if (rawTokenStr.length !== 6) return rawTokenStr;
        return `${rawTokenStr.slice(0, 3)} ${rawTokenStr.slice(3)}` // Else return the formatted token;
    };

    return (
        <div style={{ background: "#0f172a", padding: "20px", borderRadius: "8px", border: "1px solid #1e293b", minHeight: "350px", boxSizing: "border-box" }}>
            {/* Timer section */}
            <div style={{ background: "#111827", padding: "15px", borderRadius: "6px", border: "1px solid #1e293b", marginBottom: "25px" }}>
                {/* Spanned small sub-titles */}
                <div style={{ display: "flex", fontFamily: "monospace", alignItems: "center", marginBottom: "8px", justifyContent: "space-between" }}>
                    <span style={{ color: "#94a3b8", fontSize: "11px", fontWeight: "bold", letterSpacing: "1px" }}>
                        Token Timer:
                    </span>
                    <span style={{ color: remainingSeconds <= 5 ? "#ef4444" : "#f59e0b", fontSize: "13px", fontWeight: "bold", transition: "color 0.2s" }}>
                        {remainingSeconds} remanining:
                    </span>
                </div>
                {/* Dynamic shrinking progress container ; */}
                <div style={{ width: "100%", height: "6px", background: "#1f2937", borderRadius: "3px", overflow: "hidden" }}>
                    <div style={{
                        width: `${clockPercentage}%`, // Dynamically set the widith of the container based on the current timer reading ;
                        height: "100%",
                        background: remainingSeconds <= 5 ? "#ef4444" : "#22c55e",
                        transition: "width 1s linear, background-color 0.3s ease"
                    }}>

                    </div>
                </div>
                {/* Active Account profiles availability check; */}
                {authAccounts.length === 0 && (
                    <div style={{ color: "#475569", textAlign: "center", marginTop: "80px", fontFamily: "monospace", fontSize: "14px" }}>
                        [No Active Linked Accounts at the moment]
                    </div>
                )}

                <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                    {/* Mapping through the main array to display all the active current profiles; */}
                    {authAccounts.map((account) => (
                        // DO this for every single Account Profile; 👇👇
                        <div key={account.id} style={{
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                            background: "#161e2e",
                            padding: "15px 20px",
                            color: "white",
                            borderRadius: "6px",
                            border: "1px solid #1f2937",
                            boxShadow: "0 2px 4px 0 rgb(0 0 0 / 0.1)"
                        }}>
                            {/* Split A for service Name and the Email; */}
                            <div >
                                <h4>{account.serviceName}</h4>
                                <p style={{ margin: "4px 0 0 0", fontFamily: "monospace", fontSize: "11px", color: "#64748b" }}>
                                    {account.accountEmail}
                                </p>
                            </div>
                            {/* Split B for the active Token Code; */}
                            <div style={{
                                fontFamily: "monospace",
                                fontSize: "26px",
                                fontWeight: "900",
                                color: remainingSeconds <= 5 ? "#64748b" : "#22d3ee", // Blurs/dims color font when token values are seconds from self-destruction!
                                letterSpacing: "1px",
                                textShadow: remainingSeconds <= 5 ? "none" : "0 0 8px rgba(34, 211, 238, 0.2)",
                                transition: "color 0.3s ease"
                            }}>
                                {/* Finally inject the live pulsing formatted Token */}
                                {formatMfaTokenStr(account.activeToken)}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )

}

