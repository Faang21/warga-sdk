import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ABI_DIR = path.join(__dirname, "abis");

function loadAbi(filename) {
  return JSON.parse(fs.readFileSync(path.join(ABI_DIR, filename), "utf8"));
}

/**
 * Warga Network Layer-1 Mainnet configuration (compatible with ethers v6 & viem).
 */
export const WARGA_MAINNET = Object.freeze({
  id: 882026,
  chainIdHex: "0xd756a",
  name: "Warga Network Mainnet",
  network: "warga-mainnet",
  nativeCurrency: {
    name: "WargaCoin",
    symbol: "WRG",
    decimals: 18,
  },
  rpcUrls: {
    default: { http: ["https://warganetwork.org/rpc"] },
    public: { http: ["https://warganetwork.org/rpc"] },
  },
  blockExplorers: {
    default: {
      name: "WargaScan",
      url: "https://warganetwork.org/explorer",
    },
  },
  iconUrls: [
    "https://warganetwork.org/wrg-token.png",
    "https://warganetwork.org/wrg-256.png",
  ],
});

/**
 * Warga Network Public Testnet configuration.
 */
export const WARGA_TESTNET = Object.freeze({
  id: 2027,
  chainIdHex: "0x7eb",
  name: "Warga Network Testnet",
  network: "warga-testnet",
  nativeCurrency: {
    name: "Test WargaCoin",
    symbol: "tWRG",
    decimals: 18,
  },
  rpcUrls: {
    default: { http: ["https://warganetwork.org/rpc/testnet"] },
    public: { http: ["https://warganetwork.org/rpc/testnet"] },
  },
  blockExplorers: {
    default: {
      name: "WargaScan Testnet",
      url: "https://warganetwork.org/explorer",
    },
  },
  testnet: true,
});

/**
 * Verified live Warga Network L1 (Chain ID 882026) Vyper 0.4.3 contract addresses.
 */
export const CONTRACTS = Object.freeze({
  WargaCoin: "0x71c7656ec7ab88b098defb751b7401b5f6d8976f",
  WrgVault: "0xb59057f75ab910c587993d84a56da7c5b8442fdc",
  MerchantEscrow: "0x8fab0a68e8f0722c20f1285c30fb97d735e575fe",
  ValidatorRegistry: "0x069ccee0cb1fc3ee67eb0772188b1fdd1103df9e",
  MerchantKYCBadgeNFT: "0x05c622c9664b2876e0dd69fcbb20f0aaef3becc1",
  IDRToken: "0x4044b274536c7e4d371cfe47f9c3dd4d7811b26c",
  USDTToken: "0x99ed79a6435be307d025d61831c8688b2a7ff7cb",
  JPYToken: "0xbae92c718537c5e4eb8b230bc060af4a43450536",
  WargaSwapV3Pool: "0xc6e96ec9b017e3c924e6a0332a89e839dffcbbe7",
});

/**
 * Official compiled Vyper 0.4.3 ABIs for all 9 Warga Network smart contracts.
 */
export const ABIS = Object.freeze({
  WargaCoin: loadAbi("WargaCoin.abi.json"),
  WrgVault: loadAbi("WrgVault.abi.json"),
  MerchantEscrow: loadAbi("MerchantEscrow.abi.json"),
  ValidatorRegistry: loadAbi("ValidatorRegistry.abi.json"),
  MerchantKYCBadgeNFT: loadAbi("MerchantKYCBadgeNFT.abi.json"),
  IDRToken: loadAbi("IDRToken.abi.json"),
  USDTToken: loadAbi("USDTToken.abi.json"),
  JPYToken: loadAbi("JPYToken.abi.json"),
  WargaSwapV3Pool: loadAbi("WargaSwapV3Pool.abi.json"),
});

const WEI_PER_WRG = 10n ** 18n;

/**
 * Format wei (bigint, hex string, or decimal string) into human-readable WRG string.
 */
export function formatWrg(wei, maxDecimals = 6) {
  const val = typeof wei === "bigint" ? wei : BigInt(wei);
  const negative = val < 0n;
  const abs = negative ? -val : val;
  const whole = abs / WEI_PER_WRG;
  const frac = abs % WEI_PER_WRG;
  if (frac === 0n || maxDecimals <= 0) {
    return `${negative ? "-" : ""}${whole.toString()}`;
  }
  const fracStr = frac.toString().padStart(18, "0").slice(0, maxDecimals).replace(/0+$/, "");
  return fracStr ? `${negative ? "-" : ""}${whole.toString()}.${fracStr}` : `${negative ? "-" : ""}${whole.toString()}`;
}

/**
 * Parse a decimal WRG amount (string or number) into exact wei bigint.
 */
export function parseWrg(amount) {
  const str = String(amount).trim();
  if (!/^\d+(\.\d+)?$/.test(str)) {
    throw new Error(`Invalid WRG amount: ${amount}`);
  }
  const [wholePart, fracPart = ""] = str.split(".");
  if (fracPart.length > 18) {
    throw new Error(`WRG amount exceeds 18 decimals: ${amount}`);
  }
  return BigInt(wholePart) * WEI_PER_WRG + BigInt(fracPart.padEnd(18, "0"));
}

/**
 * Validate a 20-byte hexadecimal EVM address.
 */
export function isValidAddress(address) {
  return typeof address === "string" && /^0x[0-9a-fA-F]{40}$/.test(address);
}

/**
 * Zero-dependency JSON-RPC & Explorer REST client for Warga Network Layer-1.
 */
export class WargaClient {
  constructor(options = {}) {
    const net = options.testnet ? WARGA_TESTNET : WARGA_MAINNET;
    this.rpcUrl = options.rpcUrl || net.rpcUrls.default.http[0];
    this.apiBaseUrl = (options.apiBaseUrl || "https://warganetwork.org").replace(/\/+$/, "");
    this.timeoutMs = options.timeoutMs || 10000;
    this.fetchImpl = options.fetch || globalThis.fetch;
    this._rpcId = 1;
    if (typeof this.fetchImpl !== "function") {
      throw new Error("Fetch API is unavailable. Use Node.js >= 18 or pass options.fetch.");
    }
  }

  async rpc(method, params = []) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), this.timeoutMs);
    try {
      const res = await this.fetchImpl(this.rpcUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          jsonrpc: "2.0",
          id: this._rpcId++,
          method,
          params,
        }),
        signal: controller.signal,
      });
      if (!res.ok) {
        throw new Error(`RPC HTTP ${res.status} on ${method}`);
      }
      const data = await res.json();
      if (data.error) {
        const err = new Error(data.error.message || `RPC error ${data.error.code}`);
        err.code = data.error.code;
        throw err;
      }
      return data.result;
    } finally {
      clearTimeout(timer);
    }
  }

  async getChainId() {
    const hex = await this.rpc("eth_chainId");
    return Number(BigInt(hex));
  }

  async getBlockNumber() {
    const hex = await this.rpc("eth_blockNumber");
    return Number(BigInt(hex));
  }

  async getGasPrice() {
    const hex = await this.rpc("eth_gasPrice");
    return BigInt(hex);
  }

  async getBalance(address, blockTag = "latest") {
    if (!isValidAddress(address)) {
      throw new Error(`Invalid EVM address: ${address}`);
    }
    const hex = await this.rpc("eth_getBalance", [address, blockTag]);
    const wei = BigInt(hex);
    return {
      address,
      wei,
      wrg: formatWrg(wei),
    };
  }

  async lookupWallet(query) {
    const res = await this.fetchImpl(
      `${this.apiBaseUrl}/api/warganetwork/explorer/lookup?q=${encodeURIComponent(query)}`
    );
    if (!res.ok) {
      throw new Error(`Explorer lookup HTTP ${res.status}`);
    }
    return res.json();
  }

  async getPqcStatus() {
    const res = await this.fetchImpl(`${this.apiBaseUrl}/api/pqc/status`);
    if (!res.ok) {
      throw new Error(`PQC status HTTP ${res.status}`);
    }
    return res.json();
  }

  async scanTransaction(txPayload) {
    const res = await this.fetchImpl(`${this.apiBaseUrl}/api/pqc/scan-tx`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(txPayload || {}),
    });
    if (!res.ok) {
      throw new Error(`Tx scan HTTP ${res.status}`);
    }
    return res.json();
  }
}

export default {
  WARGA_MAINNET,
  WARGA_TESTNET,
  CONTRACTS,
  ABIS,
  WargaClient,
  formatWrg,
  parseWrg,
  isValidAddress,
};
