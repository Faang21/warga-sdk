/**
 * Real NIST FIPS 204 (ML-DSA-65 / CRYSTALS-Dilithium3) Post-Quantum Signing & Verification Example
 * Works in modern browsers and Node.js >= 18 using audited @noble/post-quantum.
 *
 * Install: npm install @noble/post-quantum github:Faang21/warga-sdk
 */
import { ml_dsa65 } from "@noble/post-quantum/ml-dsa.js";
import { WargaClient } from "@warganetwork/sdk";

/**
 * 1. Generate a local NIST FIPS 204 ML-DSA-65 keypair, sign a message, and verify locally.
 */
export function localMLDSA65Demo(message = "Warga Network L1 Post-Quantum Attestation") {
  const { publicKey, secretKey } = ml_dsa65.keygen();
  const msgBytes = new TextEncoder().encode(message);
  const signature = ml_dsa65.sign(msgBytes, secretKey);
  const isValid = ml_dsa65.verify(signature, msgBytes, publicKey);

  return {
    standard: "NIST FIPS 204 (ML-DSA-65)",
    publicKeyBytes: publicKey.length,   // 1,952 bytes
    signatureBytes: signature.length,   // 3,309 bytes
    isValid,
  };
}

/**
 * 2. Fetch a live ML-DSA-65 attestation from Warga Network L1 and independently verify it locally!
 */
export async function verifyLiveWargaAttestation() {
  const client = new WargaClient();
  const [pubkeyRes, attRes] = await Promise.all([
    client.getPqcPubKey(),
    client.getPqcAttestation(),
  ]);

  const hexToBytes = (hex) => {
    const clean = hex.replace(/^0x/i, "");
    const out = new Uint8Array(clean.length / 2);
    for (let i = 0; i < out.length; i++) out[i] = parseInt(clean.slice(i * 2, i * 2 + 2), 16);
    return out;
  };

  const pubKeyBytes = hexToBytes(pubkeyRes.publicKeyHex);
  const sigBytes = hexToBytes(attRes.signatureHex);
  const msgBytes = new TextEncoder().encode(attRes.message);

  const verifiedLocally = ml_dsa65.verify(sigBytes, msgBytes, pubKeyBytes);
  return {
    message: attRes.message,
    fingerprint: pubkeyRes.fingerprintSha256,
    verifiedLocally,
  };
}
