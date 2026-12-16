import {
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
} from "./abis/index.js";

export {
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
};

/**
 * Warga Network Layer-1 Mainnet configuration (compatible with browsers, ethers v6, & viem).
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
  QuantumGuardVault: "0x3b4bf11dc77385f73842e4953545234f9cd8c1d6",
  WargaMultiCurrencyVault: "0xf5ae069f0ca51cab83ef4a57769f90164e206e65",
  WargaBridgeVault: "0xa0612232b5afdc09315b5a20394e38586c78bed6",
  WargaTokenRegistry: "0x4d272b4ae298ce31bed33a1f821e5250322b38dd",
  USDCToken: "0xf2882d309c0c8711df113ab8336627936183cd38",
  MYRToken: "0x485fcbabe014fbb9b0b05942d8121d3d08cef15a",
  THBToken: "0x22d8a9d24ba4088435e38fd32f007da8a734cfc0",
  SGDToken: "0x8b5bb89e1c68c9b82d4fbce502d1c80d4dfe19e3",
  AUDToken: "0xacfb55cf63212e8c38e43465b2367939438fb94a",
  VNDToken: "0x8e77b07cc64aba56a6fc5ff8578174685e96d6d8",
  KHRToken: "0xd0ba1b489822955e996569d16f2caa62c1267c60",
  BNDToken: "0x2dfd24cd7d46754e67c811eec033dc742ac3023b",
  PHPToken: "0xd0641e4ec24da458ee124ae5ac075b9459a4b274",
});

/**
 * BNB Smart Chain (BSC) Mainnet configuration (live BEP-20 $WRG liquidity).
 */
export const BSC_MAINNET = Object.freeze({
  id: 56,
  chainIdHex: "0x38",
  name: "BNB Smart Chain",
  network: "bsc-mainnet",
  nativeCurrency: { name: "BNB", symbol: "BNB", decimals: 18 },
  rpcUrls: {
    default: { http: ["https://bsc-dataseed.binance.org"] },
    public: { http: ["https://bsc-dataseed.binance.org"] },
  },
  blockExplorers: {
    default: { name: "BscScan", url: "https://bscscan.com" },
  },
});

/**
 * BNB Smart Chain (BSC) Testnet configuration.
 */
export const BSC_TESTNET = Object.freeze({
  id: 97,
  chainIdHex: "0x61",
  name: "BNB Smart Chain Testnet",
  network: "bsc-testnet",
  nativeCurrency: { name: "tBNB", symbol: "tBNB", decimals: 18 },
  rpcUrls: {
    default: { http: ["https://data-seed-prebsc-1-s1.binance.org:8545"] },
    public: { http: ["https://data-seed-prebsc-1-s1.binance.org:8545"] },
  },
  blockExplorers: {
    default: { name: "BscScan Testnet", url: "https://testnet.bscscan.com" },
  },
  testnet: true,
});

/**
 * Arbitrum One Mainnet configuration (optional EVM preset, retained for backward compatibility).
 */
export const ARBITRUM_ONE = Object.freeze({
  id: 42161,
  chainIdHex: "0xa4b1",
  name: "Arbitrum One",
  network: "arbitrum-one",
  nativeCurrency: { name: "Ether", symbol: "ETH", decimals: 18 },
  rpcUrls: {
    default: { http: ["https://arb1.arbitrum.io/rpc"] },
    public: { http: ["https://arb1.arbitrum.io/rpc"] },
  },
  blockExplorers: {
    default: { name: "Arbiscan", url: "https://arbiscan.io" },
  },
});

/**
 * Arbitrum Sepolia Testnet configuration.
 */
export const ARBITRUM_SEPOLIA = Object.freeze({
  id: 421614,
  chainIdHex: "0x66eee",
  name: "Arbitrum Sepolia",
  network: "arbitrum-sepolia",
  nativeCurrency: { name: "Sepolia Ether", symbol: "ETH", decimals: 18 },
  rpcUrls: {
    default: { http: ["https://sepolia-rollup.arbitrum.io/rpc"] },
    public: { http: ["https://sepolia-rollup.arbitrum.io/rpc"] },
  },
  blockExplorers: {
    default: { name: "Arbiscan Sepolia", url: "https://sepolia.arbiscan.io" },
  },
  testnet: true,
});

export const WARGA_NETWORKS = Object.freeze({
  882026: WARGA_MAINNET,
  2027: WARGA_TESTNET,
  56: BSC_MAINNET,
  97: BSC_TESTNET,
  42161: ARBITRUM_ONE,
  421614: ARBITRUM_SEPOLIA,
});

export const CONTRACTS_BY_CHAIN = Object.freeze({
  882026: CONTRACTS,
  56: Object.freeze({
    WargaCoin: "0x2c5756e699C897a68A6390040c5FdD3Aa04bc76e",
    canonicalUSDT: "0x55d398326f99059fF775485246999027B3197955",
    canonicalUSDC: "0x8AC76a51cc950d9822D68b83fE1Ad97B32Cd580d",
    wrgLive: true,
    auditGate: "BEP-20 $WRG live on BSC Mainnet; full escrow/vault suite gated behind independent third-party audit",
  }),
  42161: Object.freeze({
    canonicalUSDC: "0xaf88d065e77c8cc2239327c5edb3a432268e5831",
    canonicalUSDT: "0xfd086bc7cd5c481dcc9c85ebe478a1c0b69fcbb9",
    pendingDeployment: true,
    auditGate: "Independent third-party audit required prior to multi-chain deployment",
  }),
});

const PINNED_TOKEN_ADDRESS_BY_SYMBOL = Object.freeze({
  WRG: CONTRACTS.WargaCoin.toLowerCase(),
  IDR: CONTRACTS.IDRToken.toLowerCase(),
  USDT: CONTRACTS.USDTToken.toLowerCase(),
  USDC: CONTRACTS.USDCToken.toLowerCase(),
  JPY: CONTRACTS.JPYToken.toLowerCase(),
  MYR: CONTRACTS.MYRToken.toLowerCase(),
  THB: CONTRACTS.THBToken.toLowerCase(),
  SGD: CONTRACTS.SGDToken.toLowerCase(),
  AUD: CONTRACTS.AUDToken.toLowerCase(),
  VND: CONTRACTS.VNDToken.toLowerCase(),
  KHR: CONTRACTS.KHRToken.toLowerCase(),
  BND: CONTRACTS.BNDToken.toLowerCase(),
  PHP: CONTRACTS.PHPToken.toLowerCase(),
});

/**
 * Validates any TokenList response against pinned verified L1 contract addresses in CONTRACTS.
 * Prevents DNS/API compromise from injecting counterfeit token contract addresses.
 */
export function validateTokenList(tokenList) {
  if (!tokenList || typeof tokenList !== "object" || !Array.isArray(tokenList.tokens) || tokenList.tokens.length === 0) {
    throw new WargaRpcError("Invalid TokenList schema: missing tokens array", {
      code: "TOKENLIST_INVALID",
    });
  }
  for (const tok of tokenList.tokens) {
    if (!tok || typeof tok !== "object" || !isValidAddress(tok.address)) {
      throw new WargaRpcError(`Invalid token address in TokenList for ${tok?.symbol || "unknown"}`, {
        code: "TOKENLIST_INVALID",
      });
    }
    const sym = String(tok.symbol || "").toUpperCase();
    const expected = PINNED_TOKEN_ADDRESS_BY_SYMBOL[sym];
    if (expected && (tok.chainId === undefined || tok.chainId === 882026)) {
      if (tok.address.toLowerCase() !== expected) {
        throw new WargaRpcError(
          `TokenList integrity check failed for ${sym}: expected ${expected}, received ${tok.address}`,
          { code: "TOKENLIST_TAMPERED" }
        );
      }
    }
  }
  return tokenList;
}

/**
 * Structured error thrown by WargaClient on RPC / HTTP / timeout failures.
 */
export class WargaRpcError extends Error {
  constructor(message, { code = null, method = null, status = null } = {}) {
    super(message);
    this.name = "WargaRpcError";
    this.code = code;
    this.method = method;
    this.status = status;
  }
}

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
 * Browser-native (WebCrypto SHA-256) helper to compute a QuantumGuardVault.vy anchor
 * from a 32-byte+ secret preimage (string, 0x-hex, or Uint8Array). Zero Node.js imports!
 */
export async function computeQuantumAnchor(secretPreimage) {
  if (!globalThis.crypto?.subtle) {
    throw new Error("WebCrypto crypto.subtle is unavailable in this runtime.");
  }
  let bytes;
  if (secretPreimage instanceof Uint8Array) {
    bytes = secretPreimage;
  } else if (typeof secretPreimage === "string" && /^0x[0-9a-fA-F]+$/.test(secretPreimage)) {
    const clean = secretPreimage.slice(2);
    if (clean.length % 2 !== 0) throw new Error("Invalid hex preimage length");
    bytes = new Uint8Array(clean.length / 2);
    for (let i = 0; i < bytes.length; i++) {
      bytes[i] = parseInt(clean.slice(i * 2, i * 2 + 2), 16);
    }
  } else {
    bytes = new TextEncoder().encode(String(secretPreimage));
  }
  if (bytes.length < 32) {
    throw new Error("Quantum preimage must be at least 32 bytes (256-bit entropy)");
  }
  const digest = await globalThis.crypto.subtle.digest("SHA-256", bytes);
  return "0x" + Array.from(new Uint8Array(digest), (b) => b.toString(16).padStart(2, "0")).join("");
}

/**
 * Pure offline, zero-dependency transaction drainer / phishing heuristic scanner.
 * Runs 100% locally in browser or Node.js with strict input schema validation (no backend required).
 */
export function scanTransactionLocal(tx) {
  if (!tx || typeof tx !== "object") {
    throw new Error("Transaction payload must be a non-null object");
  }
  if (tx.to !== undefined && tx.to !== null && !isValidAddress(tx.to)) {
    throw new Error(`Invalid transaction recipient address: ${tx.to}`);
  }
  const rawData = String(tx.data ?? tx.input ?? "0x").trim();
  if (!/^0x[0-9a-fA-F]*$/.test(rawData) || rawData.length % 2 !== 0) {
    throw new Error("Invalid hex calldata in transaction payload");
  }

  const data = rawData.toLowerCase();
  const reasons = [];
  let riskLevel = "LOW";
  let drainerDetected = false;

  // 1. Unlimited ERC-20 approve(address,uint256) selector: 0x095ea7b3
  if (data.startsWith("0x095ea7b3") && data.length >= 138) {
    const amountHex = data.slice(74, 138);
    if (/^f{10,}/i.test(amountHex) || amountHex.includes("ffffffffffffffffffff")) {
      riskLevel = "HIGH";
      drainerDetected = true;
      reasons.push("Unlimited ERC-20 allowance approval detected (approve max uint256)");
    }
  }

  // 2. Full NFT collection control setApprovalForAll(address,bool) selector: 0xa22cb465
  if (data.startsWith("0xa22cb465") && data.length >= 138) {
    const approvedWord = data.slice(74, 138);
    if (!/^0+$/.test(approvedWord)) {
      riskLevel = "CRITICAL";
      drainerDetected = true;
      reasons.push("Full NFT collection operator approval detected (setApprovalForAll=true)");
    }
  }

  // 3. Gasless ERC-2612 permit(owner,spender,value,deadline,...) selector: 0xd5054bfd
  if (data.startsWith("0xd5054bfd")) {
    if (data.length >= 202) {
      const valueHex = data.slice(138, 202);
      if (/^f{10,}/i.test(valueHex) || valueHex.includes("ffffffffffffffffffff")) {
        riskLevel = "HIGH";
        drainerDetected = true;
        reasons.push("Unlimited ERC-2612 permit allowance detected (max uint256)");
      } else {
        if (riskLevel === "LOW") riskLevel = "MEDIUM";
        reasons.push("ERC-2612 gasless permit signature detected — verify spender & deadline carefully");
      }
    } else {
      if (riskLevel === "LOW") riskLevel = "MEDIUM";
      reasons.push("ERC-2612 gasless permit signature detected — verify spender & deadline carefully");
    }
  }

  // 4. ERC-20 increaseAllowance(address,uint256) selector: 0x39509351
  if (data.startsWith("0x39509351") && data.length >= 138) {
    const addedHex = data.slice(74, 138);
    if (/^f{10,}/i.test(addedHex) || addedHex.includes("ffffffffffffffffffff")) {
      riskLevel = "HIGH";
      drainerDetected = true;
      reasons.push("Unlimited ERC-20 increaseAllowance detected (max uint256)");
    }
  }

  // 5. Permit2 approve(token,spender,uint160 amount,uint48 expiration) selector: 0x87517c45 & Permit2 permit selectors
  if (data.startsWith("0x87517c45") && data.length >= 266) {
    const amountWord = data.slice(138, 202);
    if (amountWord.endsWith("ffffffffffffffffffffffffffffffffffffffff") || /f{16,}$/i.test(amountWord)) {
      riskLevel = "HIGH";
      drainerDetected = true;
      reasons.push("Unlimited Permit2 token approval detected (max uint160)");
    }
  } else if (data.startsWith("0x2b67b570") || data.startsWith("0x30f28b7a")) {
    if (riskLevel === "LOW") riskLevel = "MEDIUM";
    reasons.push("Permit2 signature approval detected — verify spender, amount & expiration carefully");
  }

  // 6. Governance/contract transferOwnership(address) selector: 0xf2fde38b
  if (data.startsWith("0xf2fde38b") && data.length >= 74) {
    if (riskLevel === "LOW") riskLevel = "MEDIUM";
    reasons.push("Contract transferOwnership call detected — verify new owner address");
  }

  // 7. Known phishing domain keyword patterns
  const origin = String(tx.origin ?? tx.domain ?? "").toLowerCase();
  for (const kw of ["free-airdrop", "claim-gift", "bonus-wrg-drain", "login-metamask-verify", "recovery-phrase"]) {
    if (origin.includes(kw)) {
      riskLevel = "CRITICAL";
      drainerDetected = true;
      reasons.push(`Suspicious phishing origin pattern detected: ${kw}`);
    }
  }

  return {
    isSafe: !drainerDetected,
    riskLevel,
    drainerDetected,
    reasons,
    source: "local-offline",
  };
}

/**
 * Pure zero-dependency JSON-RPC & Explorer REST client for Warga Network Layer-1.
 * Browser-native (zero Node.js built-ins), works in Chrome/Safari/Firefox, Edge Workers, Deno, Bun, and Node >= 18.
 */
export class WargaClient {
  constructor(options = {}) {
    const net =
      options.chainId && WARGA_NETWORKS[options.chainId]
        ? WARGA_NETWORKS[options.chainId]
        : options.testnet
        ? WARGA_TESTNET
        : WARGA_MAINNET;
    this.rpcUrl = options.rpcUrl || net.rpcUrls.default.http[0];
    this.fallbackRpcUrls = Array.isArray(options.fallbackRpcUrls)
      ? options.fallbackRpcUrls.filter(Boolean)
      : options.testnet
        ? []
        : ["https://warganetwork.org/rpc2", "https://umkmrumahan.com/rpc"];
    this.apiBaseUrl = (options.apiBaseUrl || "https://warganetwork.org").replace(/\/+$/, "");
    this.timeoutMs = options.timeoutMs || 10000;
    this.retries = options.retries ?? 2;
    this.retryDelayMs = options.retryDelayMs ?? 250;
    this.fetchImpl = options.fetch || globalThis.fetch;
    this._rpcId = 1;
    if (typeof this.fetchImpl !== "function") {
      throw new Error("Fetch API is unavailable. Use a modern browser, Node.js >= 18, or pass options.fetch.");
    }
  }

  async _fetchWithRetry(url, init, methodLabel) {
    let lastErr;
    for (let attempt = 0; attempt <= this.retries; attempt++) {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), this.timeoutMs);
      try {
        const res = await this.fetchImpl(url, { ...init, signal: controller.signal });
        if (res.ok) return res;
        const transient = res.status === 429 || res.status >= 500;
        lastErr = new WargaRpcError(`HTTP ${res.status} on ${methodLabel}`, { status: res.status, method: methodLabel });
        if (!transient || attempt === this.retries) throw lastErr;
      } catch (err) {
        if (err instanceof WargaRpcError) {
          lastErr = err;
          if (!err.status || (err.status !== 429 && err.status < 500) || attempt === this.retries) throw err;
        } else if (err && err.name === "AbortError") {
          lastErr = new WargaRpcError(`RPC timeout after ${this.timeoutMs}ms on ${methodLabel}`, { code: "ETIMEDOUT", method: methodLabel });
          if (attempt === this.retries) throw lastErr;
        } else {
          lastErr = new WargaRpcError(err?.message || `Network error on ${methodLabel}`, { method: methodLabel });
          if (attempt === this.retries) throw lastErr;
        }
      } finally {
        clearTimeout(timer);
      }
      await new Promise((r) => setTimeout(r, this.retryDelayMs * (attempt + 1)));
    }
    throw lastErr;
  }

  async rpc(method, params = []) {
    const endpoints = [this.rpcUrl, ...this.fallbackRpcUrls.filter((u) => u !== this.rpcUrl)];
    const payload = JSON.stringify({
      jsonrpc: "2.0",
      id: this._rpcId++,
      method,
      params,
    });

    let lastErr;
    for (let i = 0; i < endpoints.length; i++) {
      try {
        const res = await this._fetchWithRetry(
          endpoints[i],
          { method: "POST", headers: { "Content-Type": "application/json" }, body: payload },
          method
        );
        const data = await res.json();
        if (data.error) {
          throw new WargaRpcError(data.error.message || `RPC error ${data.error.code}`, {
            code: data.error.code,
            method,
          });
        }
        return data.result;
      } catch (err) {
        lastErr = err;
        // Deterministic JSON-RPC application error (e.g., -32601, revert) should NOT fail over
        if (err instanceof WargaRpcError && typeof err.code === "number") {
          throw err;
        }
      }
    }
    throw lastErr;
  }

  /**
   * Execute multiple JSON-RPC calls concurrently.
   */
  async batchRpc(calls) {
    if (!Array.isArray(calls) || calls.length === 0) return [];
    return Promise.all(calls.map((c) => this.rpc(c.method, c.params || [])));
  }

  async getTransactionCount(address, blockTag = "pending") {
    if (!isValidAddress(address)) throw new Error(`Invalid EVM address: ${address}`);
    const hex = await this.rpc("eth_getTransactionCount", [address, blockTag]);
    return Number(BigInt(hex));
  }

  async estimateGas(txObject) {
    if (!txObject || typeof txObject !== "object") throw new Error("txObject is required");
    const hex = await this.rpc("eth_estimateGas", [txObject]);
    return BigInt(hex);
  }

  async sendRawTransaction(signedTxHex) {
    if (typeof signedTxHex !== "string" || !/^0x[0-9a-fA-F]+$/.test(signedTxHex)) {
      throw new Error("signedTxHex must be a valid 0x-prefixed hex string");
    }
    return this.rpc("eth_sendRawTransaction", [signedTxHex]);
  }

  async getTransactionReceipt(txHash) {
    if (typeof txHash !== "string" || !/^0x[0-9a-fA-F]{64}$/.test(txHash)) {
      throw new Error(`Invalid transaction hash: ${txHash}`);
    }
    return this.rpc("eth_getTransactionReceipt", [txHash]);
  }

  async waitForTransaction(txHash, { timeoutMs = 30000, pollMs = 1500 } = {}) {
    const deadline = Date.now() + timeoutMs;
    while (Date.now() <= deadline) {
      const receipt = await this.getTransactionReceipt(txHash);
      if (receipt) return receipt;
      await new Promise((r) => setTimeout(r, pollMs));
    }
    throw new WargaRpcError(`Timed out waiting for transaction ${txHash}`, { code: "ETIMEDOUT", method: "eth_getTransactionReceipt" });
  }

  async getLogs(filter = {}) {
    return this.rpc("eth_getLogs", [filter]);
  }

  /**
   * Browser-native event log poller (no WebSocket required). Returns an unsubscribe function.
   */
  pollLogs(filter, onLogs, { intervalMs = 3000 } = {}) {
    let active = true;
    let lastBlock = null;
    const tick = async () => {
      if (!active) return;
      try {
        const current = await this.getBlockNumber();
        const fromBlock = lastBlock === null ? current : lastBlock + 1;
        if (fromBlock <= current) {
          const logs = await this.getLogs({
            ...filter,
            fromBlock: "0x" + fromBlock.toString(16),
            toBlock: "0x" + current.toString(16),
          });
          if (Array.isArray(logs) && logs.length > 0) onLogs(logs);
          lastBlock = current;
        }
      } catch (_) {
        // Non-fatal polling retry on next tick
      }
      if (active) setTimeout(tick, intervalMs);
    };
    tick();
    return () => {
      active = false;
    };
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
      throw new WargaRpcError(`Explorer lookup HTTP ${res.status}`, { status: res.status });
    }
    return res.json();
  }

  async getPqcStatus() {
    const res = await this.fetchImpl(`${this.apiBaseUrl}/api/pqc/status`);
    if (!res.ok) {
      throw new WargaRpcError(`PQC status HTTP ${res.status}`, { status: res.status });
    }
    return res.json();
  }

  async getPqcPubKey() {
    const res = await this.fetchImpl(`${this.apiBaseUrl}/api/pqc/pubkey`);
    if (!res.ok) {
      throw new WargaRpcError(`PQC pubkey HTTP ${res.status}`, { status: res.status });
    }
    return res.json();
  }

  async getPqcAttestation() {
    const res = await this.fetchImpl(`${this.apiBaseUrl}/api/pqc/attestation`);
    if (!res.ok) {
      throw new WargaRpcError(`PQC attestation HTTP ${res.status}`, { status: res.status });
    }
    return res.json();
  }

  async verifyMLDSA65(message, signatureHex, publicKeyHex = null) {
    const res = await this.fetchImpl(`${this.apiBaseUrl}/api/pqc/verify`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message,
        signature_hex: signatureHex,
        ...(publicKeyHex ? { public_key_hex: publicKeyHex } : {}),
      }),
    });
    if (!res.ok) {
      throw new WargaRpcError(`ML-DSA-65 verify HTTP ${res.status}`, { status: res.status });
    }
    return res.json();
  }

  async scanTransaction(txPayload, { localOnly = false } = {}) {
    // Always validate schema & run deterministic offline scanner first (zero external trust!)
    const localAnalysis = scanTransactionLocal(txPayload);
    if (localOnly) {
      return { success: true, analysis: localAnalysis };
    }
    try {
      const res = await this.fetchImpl(`${this.apiBaseUrl}/api/pqc/scan-tx`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          to: txPayload.to,
          data: txPayload.data ?? txPayload.input ?? "0x",
          ...(txPayload.origin ? { origin: txPayload.origin } : {}),
        }),
      });
      if (!res.ok) return { success: true, analysis: localAnalysis };
      const remote = await res.json();
      return {
        success: true,
        analysis: remote?.analysis?.drainerDetected ? remote.analysis : localAnalysis,
        remote: remote?.analysis || null,
      };
    } catch (_) {
      return { success: true, analysis: localAnalysis };
    }
  }
  async getLiveOracleRates() {
    const res = await this.fetchImpl(`${this.apiBaseUrl}/api/dex/oracle/rates`);
    if (!res.ok) {
      throw new WargaRpcError(`Live Oracle HTTP ${res.status}`, { status: res.status });
    }
    return res.json();
  }

  async getTokenList({ localOnly = false, fallbackOffline = true, strictVerify = true } = {}) {
    if (localOnly) {
      return VERIFIED_TOKEN_LIST;
    }
    try {
      const res = await this.fetchImpl(`${this.apiBaseUrl}/tokenlist.json`);
      if (!res.ok) {
        if (fallbackOffline) return VERIFIED_TOKEN_LIST;
        throw new WargaRpcError(`TokenList HTTP ${res.status}`, { status: res.status });
      }
      const remoteList = await res.json();
      return strictVerify ? validateTokenList(remoteList) : remoteList;
    } catch (err) {
      if (err instanceof WargaRpcError && (err.code === "TOKENLIST_TAMPERED" || err.code === "TOKENLIST_INVALID")) {
        throw err;
      }
      if (fallbackOffline) {
        return VERIFIED_TOKEN_LIST;
      }
      throw err;
    }
  }
}

export {
  WargaEscrow,
  WargaPool,
  WargaKycBadge,
  WargaQuantumVault,
  WargaMultiCurrencyVault,
  WargaBridgeVault,
  WargaTokenRegistry,
  WargaRegionalToken,
} from "./helpers.js";

export default {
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
  WargaClient,
  WargaRpcError,
  formatWrg,
  parseWrg,
  isValidAddress,
  computeQuantumAnchor,
  scanTransactionLocal,
  validateTokenList,
};
