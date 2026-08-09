import { useContext, useState } from "react";
import { mfaContext } from "../context/MFAContext";

export default function MfaProfilePanel() {

    const { addNewMfaProfile } = useContext(mfaContext)
    const [service, setService] = useState("");//Service input state;
    const [email, setEmail] = useState(""); //Email input state;

    // Form submission handel function; 
    const handleFormSubmit = (e) => {
        // prevent browser default behaviour
        e.preventDefault();

        // Check for accoun details provsion;
        if (service.trim() === "" || email.trim() === "") return alert("Security Alert ⚠️: Account details cannot be left blank! ");
        // Else , run the fire function to update the profiles database ; 
        addNewMfaProfile(service, email);
        // Finally reset the input boxes to the original exmppty states; 
        setEmail("")
        setService("");

    }
    return(
        <div style={{background: "#1e293b", padding: "25px", borderRadius: "8px", border: "1px solid #334155", boxSizing: "border-box" }}>
            <h3 style={{textAlign: "center", fontFamily: "sans-serif", color: "whitesmoke"}}> Welcome the left control panel</h3>
            <form style={{marginBottom: "15px"}} onSubmit={handleFormSubmit}>
                {/* Service Naem input box */}
               <div style={{marginBottom: "15px"}}>
                 <label style={{display: "block", marginBottom: "6px", fontWeight: "bold", fontSize: "11px", color: "#cbd5e1", fontFamily: "monospace" }}>
                    Enter Identity Key
                </label>
                <input type="text" style={{width: "100%", padding: "10px", borderRadius: "4px", border: "1px solid #475569", background: "#0f172a", color: "#38bdf8", fontFamily: "monospace", fontSize: "13px", boxSizing: "border-box", outline: "none"}} value={service} onChange={(e) => setService(e.target.value)} placeholder="e.g..Github Enterprise"/>
               </div>
               {/* Email Input Box */}
               <div style={{marginBottom: "15px"}}>
                <label style={{ display: "block", marginBottom: "6px", fontWeight: "bold", fontSize: "11px", color: "#cbd5e1", fontFamily: "monospace"}}>
                Registered Email
                </label>
                <input type="email" style={{ width: "100%", padding: "10px", borderRadius: "4px", border: "1px solid #475569", background: "#0f172a", color: "#38bdf8", fontFamily: "monospace", fontSize: "13px", boxSizing: "border-box", outline: "none"}} value={email} onChange={(e) => setEmail(e.target.value)} placeholder = "e.g..denis@company.com"/>
               </div>
               <button type="submit" style={{width: "100%", padding: "12px", background: "#06b6d4", color: "#0f172a", border: "none", borderRadius: "6px", fontWeight: "bold", cursor: "pointer", fontSize: "12px", fontFamily: "monospace", display: "flex", justifyContent: "center", alignItems: "center", boxShadow: "0 4px 6px -1px rgb(0 0 0 / 0.3)", transition: "all 0.2s" }}>
               Link Profile
               </button>
            </form>
        </div>
    )
}