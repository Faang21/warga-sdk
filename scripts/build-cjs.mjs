/**
 * Zero-dependency build script producing a single-file CommonJS bundle (dist/index.cjs)
 * from the browser-native ESM sources (src/abis/index.js + src/index.js + src/helpers.js).
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const abiSrc = fs.readFileSync(path.join(ROOT, "src/abis/index.js"), "utf8");
const idxSrc = fs.readFileSync(path.join(ROOT, "src/index.js"), "utf8");
const hlpSrc = fs.readFileSync(path.join(ROOT, "src/helpers.js"), "utf8");

const cjsAbis = abiSrc.replace(/^export const /gm, "const ");
const cjsIdx = idxSrc
  .replace(/^import\s+\{[\s\S]*?\}\s+from\s+"\.\/abis\/index\.js";\s*/m, "")
  .replace(/^export\s+\{[\s\S]*?\}(?:\s+from\s+"[^"]+")?;\s*/gm, "")
  .replace(/^export const /gm, "const ")
  .replace(/^export function /gm, "function ")
  .replace(/^export async function /gm, "async function ")
  .replace(/^export class /gm, "class ")
  .replace(/^export default\s+\{[\s\S]*?\};\s*$/m, "");

const cjsHlp = hlpSrc
  .replace(/^import\s+\{[\s\S]*?\}\s+from\s+"\.\/index\.js";\s*/m, "")
  .replace(/^export class /gm, "class ");

const cjsOut = `"use strict";
// Auto-generated CommonJS bundle for @warganetwork/sdk v1.3.0 (dual ESM + CJS support)

${cjsAbis}

${cjsIdx}

${cjsHlp}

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
  WargaEscrow,
  WargaPool,
  WargaKycBadge,
  formatWrg,
  parseWrg,
  isValidAddress,
  computeQuantumAnchor,
  scanTransactionLocal,
};
`;

fs.mkdirSync(path.join(ROOT, "dist"), { recursive: true });
fs.writeFileSync(path.join(ROOT, "dist/index.cjs"), cjsOut, "utf8");
console.log("Built dist/index.cjs:", Buffer.byteLength(cjsOut, "utf8"), "bytes");
