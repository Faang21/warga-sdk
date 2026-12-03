import crypto from "node:crypto";

/**
 * Constant-time HMAC-SHA256 webhook signature verifier for UMKM merchant integrations.
 * Prevents timing side-channel attacks and rejects forged webhook callbacks.
 */
export function verifyWebhookSignature(rawBody, signatureHex, webhookSecret) {
  if (!rawBody || !signatureHex || !webhookSecret) return false;
  const expected = crypto
    .createHmac("sha256", String(webhookSecret))
    .update(typeof rawBody === "string" ? rawBody : JSON.stringify(rawBody))
    .digest("hex");

  const cleanSig = String(signatureHex).trim().toLowerCase().replace(/^sha256=/, "");
  if (cleanSig.length !== expected.length || !/^[0-9a-f]+$/.test(cleanSig)) {
    return false;
  }
  return crypto.timingSafeEqual(Buffer.from(cleanSig, "hex"), Buffer.from(expected, "hex"));
}

/**
 * Helper to generate an HMAC-SHA256 signature for local testing.
 */
export function signWebhookPayload(rawBody, webhookSecret) {
  return crypto
    .createHmac("sha256", String(webhookSecret))
    .update(typeof rawBody === "string" ? rawBody : JSON.stringify(rawBody))
    .digest("hex");
}
