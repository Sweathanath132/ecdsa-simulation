// We wait until the entire HTML page is loaded before running our script
document.addEventListener('DOMContentLoaded', () => {

    // --- 1. GRAB ALL THE UI ELEMENTS ---
    // Get all the elements we need to interact with

    // Key Generation Card
    const genBtn = document.getElementById('gen-keys-btn');
    const privKeyText = document.getElementById('private-key');
    const pubKeyText = document.getElementById('public-key');

    // Signing Card
    const signBtn = document.getElementById('sign-btn');
    const msgSignText = document.getElementById('message-sign');
    const sigRText = document.getElementById('sig-r');
    const sigSText = document.getElementById('sig-s');

    // Verification Card
    const verifyBtn = document.getElementById('verify-btn');
    const msgVerifyText = document.getElementById('message-verify');
    const pubKeyVerifyText = document.getElementById('public-key-verify');
    const sigRVerifyText = document.getElementById('sig-r-verify');
    const sigSVerifyText = document.getElementById('sig-s-verify');
    const statusText = document.getElementById('status');

    // --- 2. INITIALIZE THE ELLIPTIC CURVE ---
    // We are using 'secp256k1', the same curve Bitcoin uses.
    // 'ec' is now an object that can perform curve operations.
    const ec = new elliptic.ec('secp256k1');
    let keyPair = null; // We'll store our generated key pair in this variable

    // --- 3. SET UP EVENT LISTENERS (BUTTON CLICKS) ---

    // --- GENERATE KEYS BUTTON ---
    genBtn.addEventListener('click', () => {
        // Generate a new key pair
        keyPair = ec.genKeyPair();
        
        // Get the private key in hexadecimal format
        const privateKey = keyPair.getPrivate('hex');
        // Get the public key in (compressed) hexadecimal format
        const publicKey = keyPair.getPublic('hex');

        // Display the keys in the textareas
        privKeyText.value = privateKey;
        pubKeyText.value = publicKey;

        // --- Auto-fill the verification card for convenience ---
        pubKeyVerifyText.value = publicKey;
        msgVerifyText.value = msgSignText.value; // Copy the default message

        // Clear old signatures and status
        sigRText.value = "";
        sigSText.value = "";
        sigRVerifyText.value = "";
        sigSVerifyText.value = "";
        statusText.textContent = "Status: (New keys generated)";
        statusText.className = ""; // Resets to default style
    });

    // --- SIGN MESSAGE BUTTON ---
    signBtn.addEventListener('click', () => {
        if (!keyPair) {
            alert("Please generate a key pair first!");
            return;
        }

        // Get the message from the signing textarea
        const message = msgSignText.value;
        // Hash the message using SHA-256
        const msgHash = sha256(message);

        // Sign the hash with our private key
        // The 'sign' method uses the private key stored in 'keyPair'
        const signature = keyPair.sign(msgHash);

        // Get the 'r' and 's' components of the signature in hexadecimal
        const r = signature.r.toString(16);
        const s = signature.s.toString(16);

        // Display the signature
        sigRText.value = r;
        sigSText.value = s;

        // --- Auto-fill the verification card for convenience ---
        sigRVerifyText.value = r;
        sigSVerifyText.value = s;
        msgVerifyText.value = message; // Ensure message is also in sync

        // Reset status
        statusText.textContent = "Status: (Message Signed - Ready to Verify)";
        statusText.className = ""; // Resets to default style
    });

    // --- VERIFY SIGNATURE BUTTON ---
    verifyBtn.addEventListener('click', () => {
        try {
            // Get all the data from the verification textareas
            const message = msgVerifyText.value;
            const publicKey = pubKeyVerifyText.value;
            const r = sigRVerifyText.value;
            const s = sigSVerifyText.value;

            // We can't verify if any field is empty
            if (!message || !publicKey || !r || !s) {
                alert("All fields in the verification card must be filled!");
                return;
            }

            // Hash the message (must be the *exact* same message)
            const msgHash = sha256(message);

            // Re-create the public key object from the hex string
            // We use 'keyFromPublic' (not 'genKeyPair')
            const pubKey = ec.keyFromPublic(publicKey, 'hex');

            // Create the signature object from r and s hex strings
            const sig = { r: r, s: s };

            // THE BIG MOMENT: Verify the signature!
            // This checks if the 'msgHash' and 'sig' match the 'pubKey'
            const isValid = pubKey.verify(msgHash, sig);

            // Display the result
            if (isValid) {
                statusText.textContent = "Status: VALID ✅";
                statusText.className = "valid";
            } else {
                statusText.textContent = "Status: INVALID ❌";
                statusText.className = "invalid";
            }
        } catch (err) {
            // This will catch errors if the key/sig is badly formatted
            console.error(err);
            statusText.textContent = `Status: ERROR ⚠️ (Bad Input)`;
            statusText.className = "invalid";
        }
    });

}); // End of DOMContentLoaded