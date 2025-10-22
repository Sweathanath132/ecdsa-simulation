# ECDSA Digital Signature Simulation 🔑

This is a simple, interactive web simulation of the **Elliptic Curve Digital Signature Algorithm (ECDSA)**.

This project was built to demonstrate the core concepts of digital signatures in a visual, hands-on way.

## ✨ Features

* **Key Generation:** Instantly generate a `secp256k1` private key and its corresponding public key.
* **Message Signing:** Sign any message using your private key.
* **Signature Verification:** Verify the integrity and authenticity of a message using only the public key.
* **Tamper-Proof Demo:** See how changing even a *single character* in the message instantly invalidates the signature.

## 🚀 Live Demo

[## 🚀 Live Demo

[**View the live simulation here!**](https://ecdsa-simulation.vercel.app)!]

## 🛠️ Tech Stack

* **Frontend:** HTML5, CSS3
* **Logic:** Vanilla JavaScript (ES6+)
* **Crypto Libraries:** `elliptic.js` & `js-sha256`