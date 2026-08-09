import { createContext, useEffect, useState } from "react";

// Initialise The global Multi-Factor Engines;
export const mfaContext = createContext();

const generateMfaToken = () => {
    return Math.floor(100000 + Math.random() * 900000).toString()//Secure six digit code generator function;
}

export function MfaContextProvider({ children }) {

    //  Globla functional monitoring states; >> local storage check first <<
    const [authAccounts, setAuthAccounts] = useState(() => {
        const cachedAccountsStrings = localStorage.getItem("mfa_secure_string_key")

        return cachedAccountsStrings ? JSON.parse(cachedAccountsStrings) : [
            { id: "SEC-01", serviceName: "GitHub Enterprise", accountEmail: "denis@github.com", activeToken: "582914" },
            { id: "SEC-02", serviceName: "Google Cloud Console", accountEmail: "denis@google.com", activeToken: "194052" },
            { id: "SEC-03", serviceName: "AWS Root Terminal", accountEmail: "denis@amazon.aws", activeToken: "740291" }
        ];
    });

    // Timer count-down state
    const [remainingSeconds, setRemainingSeconds] = useState(30);

    //Count down timer listener; 
    useEffect(() => {
        const countDownTimer = setInterval(() => {
            setRemainingSeconds((prevTime) => {
                // If the clock hits 1 second, run the update logic; 👇👇
                if (prevTime <= 1) {
                    // Update all the secure tokens;
                    setAuthAccounts((currentAccounts) => {
                        const retokenedArray = currentAccounts.map((account) => (
                            { ...account, activeToken: generateMfaToken() }// call the MFA Token generator function to inject new codes for each profile;
                        ))
                        // Update the local storage with new generated secure tokens per profile ; 
                        localStorage.setItem("mfa_secure_string_key", JSON.stringify(retokenedArray));
                        return retokenedArray; // Tell React to receive new updated array objects;
                    })
                    return 30; // Reset the timer to baseline start >> 30 seconds;
                }
                return prevTime - 1; // Continue decrementing 1 second until we reach 1 to run update;
            });

        }, 1000)
        return () => clearInterval(countDownTimer); // Run the clean up function after a successful update;
    }, [])

    // THe Cross-Tab window Listener;
    useEffect(() => {
        // Set the synchronisation handler function
        const handleCrossTabsync = (e) => {
            //Check the incoming local storage key matches the old one saved;
            if (e.key === "mfa_secure_string_key" && e.newValue) {
                setAuthAccounts(JSON.parse(e.newValue));
                setRemainingSeconds(30) // force the timer to reset to the baseline start of 30<<
            }
        }

        window.addEventListener("storage", handleCrossTabsync)  // Attach a listener to the window obect to catch live updates ;
        //  Disconnect the event after a sueccessful cross tab synchronisation
        return () => window.removeEventListener("storage", handleCrossTabsync)
    }, []);

    //  Utility function to add new profiles ;
    const addNewMfaProfile = (serviceName, accountEmail) => {
        if (!serviceName.trim() || !accountEmail.trim()) return;
        // Generate a unique 2-digit code to follow the existing profile structure;
        const newAccountId = `SEC-${Math.floor(10 + Math.random() * 90)}`;

        //Add a new acount profile if credentials have been provided; 
        setAuthAccounts((currentAccounts) => {
            const expandedArray = [...currentAccounts, { id: newAccountId, serviceName: serviceName.trim(), accountEmail: accountEmail.trim(), activeToken: generateMfaToken() }] // New expanded array of objects;
            localStorage.setItem("mfa_secure_string_key", JSON.stringify(expandedArray)) //Update the local storage to reflect new account changes;
            return expandedArray;
        }
        );

    }

    return (
        <mfaContext.Provider value={{ addNewMfaProfile, authAccounts, setAuthAccounts, remainingSeconds, setRemainingSeconds }}>
            {children}
        </mfaContext.Provider>
    )

}


