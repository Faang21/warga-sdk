/**
 * Zero-dependency build script producing a single-file CommonJS bundle (dist/index.cjs)
 * from the browser-native ESM sources (src/abis/index.js + src/index.js).
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const abiSrc = fs.readFileSync(path.join(ROOT, "src/abis/index.js"), "utf8");
const idxSrc = fs.readFileSync(path.join(ROOT, "src/index.js"), "utf8");

// Strip ESM import/export syntax cleanly to emit a self-contained CJS module
const cjsAbis = abiSrc.replace(/^export const /gm, "const ");
const cjsIdx = idxSrc
  .replace(/^import\s+\{[\s\S]*?\}\s+from\s+"\.\/abis\/index\.js";\s*/m, "")
  .replace(/^export\s+\{[\s\S]*?\};\s*/m, "")
  .replace(/^export const /gm, "const ")
  .replace(/^export function /gm, "function ")
  .replace(/^export async function /gm, "async function ")
  .replace(/^export class /gm, "class ")
  .replace(/^export default\s+\{[\s\S]*?\};\s*$/m, "");

const cjsOut = `"use strict";
// Auto-generated CommonJS bundle for @warganetwork/sdk (dual ESM + CJS support)

${cjsAbis}

${cjsIdx}

module.exports = {
  WARGA_MAINNET,
  WARGA_TESTNET,
  CONTRACTS,
  ABIS,
  WargaCoinAbi,
  WrgVaultAbi,
  MerchantEscrowAbi,
  ValidatorRegistryAbi,
  MerchantKYCBadgeNFTAbi,
  IDRTokenAbi,
  USDTTokenAbi,
  JPYTokenAbi,
  WargaSwapV3PoolAbi,
  QuantumGuardVaultAbi,
  WargaClient,
  WargaRpcError,
  formatWrg,
  parseWrg,
  isValidAddress,
  computeQuantumAnchor,
};
`;

fs.mkdirSync(path.join(ROOT, "dist"), { recursive: true });
fs.writeFileSync(path.join(ROOT, "dist/index.cjs"), cjsOut, "utf8");
console.log("Built dist/index.cjs:", Buffer.byteLength(cjsOut, "utf8"), "bytes");
