/**
 * Zero-dependency build script that:
 * 1. Regenerates browser-native src/abis/index.js from all 10 compiled Vyper 0.4.3 *.abi.json files.
 * 2. Produces a single-file CommonJS bundle (dist/index.cjs) for dual ESM + CJS compatibility.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const ABI_NAMES = [
  "WargaCoin",
  "WrgVault",
  "MerchantEscrow",
  "ValidatorRegistry",
  "MerchantKYCBadgeNFT",
  "IDRToken",
  "USDTToken",
  "JPYToken",
  "WargaSwapV3Pool",
  "QuantumGuardVault",
  "WargaMultiCurrencyVault",
  "WargaBridgeVault",
  "WargaRegionalToken",
  "WargaTokenRegistry",
];

// 1. Rebuild browser-native src/abis/index.js (pure JS, zero runtime filesystem imports)
const abiLines = [
  "// Auto-generated pure browser-native Vyper 0.4.3 ABIs & verified tokenlist (zero Node builtins)",
];
for (const name of ABI_NAMES) {
  const raw = JSON.parse(fs.readFileSync(path.join(ROOT, `src/abis/${name}.abi.json`), "utf8"));
  abiLines.push(`export const ${name}Abi = Object.freeze(${JSON.stringify(raw)});`);
}
const rawTokenList = JSON.parse(fs.readFileSync(path.join(ROOT, "tokenlist/warga.tokenlist.json"), "utf8"));
abiLines.push(`export const VERIFIED_TOKEN_LIST = Object.freeze(${JSON.stringify(rawTokenList)});`);
abiLines.push(
  `export const ABIS = Object.freeze({\n${ABI_NAMES.map((n) => `  ${n}: ${n}Abi,`).join("\n")}\n});\n`
);
const abiSrc = abiLines.join("\n\n");
fs.writeFileSync(path.join(ROOT, "src/abis/index.js"), abiSrc, "utf8");

// 2. Rebuild single-file CommonJS bundle dist/index.cjs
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
// Auto-generated CommonJS bundle for @warganetwork/sdk v1.5.2 (dual ESM + CJS support)

${cjsAbis}

${cjsIdx}

${cjsHlp}

module.exports = {
  WARGA_MAINNET,
  WARGA_TESTNET,
  BSC_MAINNET,
  BSC_TESTNET,
  ARBITRUM_ONE,
  ARBITRUM_SEPOLIA,
  WARGA_NETWORKS,
  CONTRACTS,
  CONTRACTS_BY_CHAIN,
  ABIS,
  VERIFIED_TOKEN_LIST,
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
  WargaMultiCurrencyVaultAbi,
  WargaBridgeVaultAbi,
  WargaRegionalTokenAbi,
  WargaTokenRegistryAbi,
  WargaClient,
  WargaRpcError,
  WargaEscrow,
  WargaPool,
  WargaKycBadge,
  WargaQuantumVault,
  WargaMultiCurrencyVault,
  WargaBridgeVault,
  WargaTokenRegistry,
  WargaRegionalToken,
  formatWrg,
  parseWrg,
  isValidAddress,
  computeQuantumAnchor,
  scanTransactionLocal,
  validateTokenList,
};
`;

fs.mkdirSync(path.join(ROOT, "dist"), { recursive: true });
fs.writeFileSync(path.join(ROOT, "dist/index.cjs"), cjsOut, "utf8");
console.log("Built src/abis/index.js:", Buffer.byteLength(abiSrc, "utf8"), "bytes");
console.log("Built dist/index.cjs:", Buffer.byteLength(cjsOut, "utf8"), "bytes");
