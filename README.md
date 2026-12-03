<p align="center">
  <img src="./assets/logo-transparent.png" alt="Warga Network & UMKM Rumahan Digital Logo" width="140" />
</p>

# `@warganetwork/sdk` — Official Warga Network Layer-1 & WargaPay Web3 SDK

[![Warga SDK CI](https://github.com/Faang21/warga-sdk/actions/workflows/sdk-ci.yml/badge.svg)](https://github.com/Faang21/warga-sdk/actions/workflows/sdk-ci.yml)
[![npm version](https://img.shields.io/npm/v/@warganetwork/sdk.svg)](https://www.npmjs.com/package/@warganetwork/sdk)

**Browser-native**, zero-dependency JavaScript / TypeScript client SDK (**dual ESM + CommonJS**, tree-shakeable inlined ABIs — **zero `node:fs` / `node:path` imports**) and verified **Vyper `0.4.3`** contract ABIs for **Warga Network Layer-1** (`Chain ID: 882026`, RPC: `https://warganetwork.org/rpc`) and **UMKM Rumahan Digital**.

Works natively in **modern browsers**, **Cloudflare Workers / Edge runtimes**, **Deno**, **Bun**, **Node.js `>= 18`**, **`ethers` v6**, and **`viem`**.

## Installation

Install from the official [npm registry](https://www.npmjs.com/package/@warganetwork/sdk):

```bash
npm install @warganetwork/sdk
```

Both ESM (`import`) and CommonJS (`require`) work out of the box:

```js
// ESM / Modern Browser / TypeScript
import {
  WargaClient,
  WargaEscrow,
  WargaPool,
  WargaKycBadge,
  CONTRACTS,
  ABIS,
  WargaRpcError,
} from "@warganetwork/sdk";

// CommonJS (Node.js)
const { WargaClient, WargaEscrow, WargaPool, CONTRACTS, ABIS } = require("@warganetwork/sdk");
```

### High-Level Contract Helpers (`WargaEscrow`, `WargaPool`, `WargaKycBadge`)

```js
import { ethers } from "ethers";
import { WargaEscrow, WargaPool, WargaKycBadge, parseWrg } from "@warganetwork/sdk";

const escrow = WargaEscrow.create(ethers.Contract, signer);
await escrow.lockOrder(ethers.id("ORD-001"), merchantAddr, parseWrg("50000"));
// If undisputed & past expiry, buyer reclaims funds directly:
// await escrow.claimExpiredOrder(ethers.id("ORD-001"));

const pool = WargaPool.create(ethers.Contract, provider);
const { amountOut, minAmountOut } = await pool.quoteSwap(CONTRACTS.WargaCoin, parseWrg("100"), 50);

const badge = WargaKycBadge.create(ethers.Contract, provider);
const { isErc5192, isLocked, owner } = await badge.verifyBadge(1);
```

## Quick Start & Structured Error Handling

```js
import { WargaClient, CONTRACTS, WargaRpcError } from "@warganetwork/sdk";

const client = new WargaClient({ timeoutMs: 8000 });

try {
  console.log("Chain ID:", await client.getChainId()); // 882026
  console.log("Latest Block:", await client.getBlockNumber());

  const balance = await client.getBalance("0x2cba461c86d314195b5d8e99c93d551fd4f74435");
  console.log("WRG Balance:", balance.wrg);

  // Anti-drainer heuristic scan before signing
  const scan = await client.scanTransaction({
    to: CONTRACTS.WargaCoin,
    data: "0x095ea7b3...",
  });
  console.log("Tx Risk Analysis:", scan.analysis);
} catch (err) {
  if (err instanceof WargaRpcError) {
    console.error(`RPC Error [${err.code ?? err.status}] on ${err.method}:`, err.message);
  } else {
    throw err;
  }
}
```

## Real-World Integration Examples

### 1. Lock & Release `MerchantEscrow.vy` (`ethers` v6)

```js
import { ethers } from "ethers";
import { WARGA_MAINNET, CONTRACTS, ABIS, parseWrg } from "@warganetwork/sdk";

const provider = new ethers.JsonRpcProvider(WARGA_MAINNET.rpcUrls.default.http[0], WARGA_MAINNET.id);
const buyer = new ethers.Wallet(process.env.BUYER_PRIVATE_KEY, provider);
const idr = new ethers.Contract(CONTRACTS.IDRToken, ABIS.IDRToken, buyer);
const escrow = new ethers.Contract(CONTRACTS.MerchantEscrow, ABIS.MerchantEscrow, buyer);

const orderId = ethers.id("ORD-UMKM-2026-001");
const amount = parseWrg("50000"); // 50,000 IDR (18 decimals)

await (await idr.approve(CONTRACTS.MerchantEscrow, amount)).wait(1);
await (await escrow.lock_order(orderId, merchantAddress, amount)).wait(1);
// Full end-to-end lock & buyer release script: examples/escrow/lock-and-release.js
```

### 2. Quote & Swap on `WargaSwapV3Pool.vy` (Constant Product $x \cdot y = k$ + Slippage Guard)

```js
import { ethers } from "ethers";
import { WARGA_MAINNET, CONTRACTS, ABIS, parseWrg } from "@warganetwork/sdk";

const pool = new ethers.Contract(CONTRACTS.WargaSwapV3Pool, ABIS.WargaSwapV3Pool, signer);
const amountIn = parseWrg("100");
const quotedOut = await pool.get_amount_out(CONTRACTS.WargaCoin, amountIn);
const minOut = (quotedOut * 9950n) / 10000n; // 0.50% slippage guard

await (await pool.swap(CONTRACTS.WargaCoin, amountIn, minOut, signer.address)).wait(1);
// Full swap script: examples/swap/quote-and-swap.js
```

### 3. Verify ERC-5192 Soulbound `MerchantKYCBadgeNFT.vy` (`viem`)

```js
import { createPublicClient, http } from "viem";
import { WARGA_MAINNET, CONTRACTS, MerchantKYCBadgeNFTAbi } from "@warganetwork/sdk";

const publicClient = createPublicClient({ chain: WARGA_MAINNET, transport: http() });

const [isErc5192, isLocked] = await Promise.all([
  publicClient.readContract({
    address: CONTRACTS.MerchantKYCBadgeNFT,
    abi: MerchantKYCBadgeNFTAbi,
    functionName: "supportsInterface",
    args: ["0xb45a3c0e"],
  }),
  publicClient.readContract({
    address: CONTRACTS.MerchantKYCBadgeNFT,
    abi: MerchantKYCBadgeNFTAbi,
    functionName: "locked",
    args: [1n],
  }),
]);
// Full verify & minter script: examples/kyc-badge/check-and-mint-badge.js
```

## Verified Contract Addresses (`Chain ID 882026`)

| Contract | Address | Source Code |
| :--- | :--- | :--- |
| `WargaCoin` (`WRG`) | `0x71c7656ec7ab88b098defb751b7401b5f6d8976f` | [WargaCoin.vy](https://github.com/Faang21/warga-contracts/blob/main/WargaCoin.vy) |
| `WrgVault` | `0xb59057f75ab910c587993d84a56da7c5b8442fdc` | [WrgVault.vy](https://github.com/Faang21/warga-contracts/blob/main/WrgVault.vy) |
| `MerchantEscrow` | `0x8fab0a68e8f0722c20f1285c30fb97d735e575fe` | [MerchantEscrow.vy](https://github.com/Faang21/warga-contracts/blob/main/MerchantEscrow.vy) |
| `MerchantKYCBadgeNFT` | `0x05c622c9664b2876e0dd69fcbb20f0aaef3becc1` | [MerchantKYCBadgeNFT.vy](https://github.com/Faang21/warga-contracts/blob/main/MerchantKYCBadgeNFT.vy) |
| `WargaSwapV3Pool` | `0xc6e96ec9b017e3c924e6a0332a89e839dffcbbe7` | [WargaSwapV3Pool.vy](https://github.com/Faang21/warga-contracts/blob/main/WargaSwapV3Pool.vy) |
| `ValidatorRegistry` | `0x069ccee0cb1fc3ee67eb0772188b1fdd1103df9e` | [ValidatorRegistry.vy](https://github.com/Faang21/warga-contracts/blob/main/ValidatorRegistry.vy) |
| `IDRToken` | `0x4044b274536c7e4d371cfe47f9c3dd4d7811b26c` | [IDRToken.vy](https://github.com/Faang21/warga-contracts/blob/main/IDRToken.vy) |
| `USDTToken` | `0x99ed79a6435be307d025d61831c8688b2a7ff7cb` | [USDTToken.vy](https://github.com/Faang21/warga-contracts/blob/main/USDTToken.vy) |
| `JPYToken` | `0xbae92c718537c5e4eb8b230bc060af4a43450536` | [JPYToken.vy](https://github.com/Faang21/warga-contracts/blob/main/JPYToken.vy) |

> **Network Scope Note:** The addresses above are live genesis-deployed contracts on **Warga Network L1 (Chain ID `882026`)** (verifiable via `eth_getCode` against `https://warganetwork.org/rpc`). **Arbitrum One** deployment addresses will be published here only after independent third-party audit completion of `warga-contracts` `v2.0.0-rc1` (and will use native Arbitrum USDC/USDT instead of custodial fiat wrappers).

## Developer Resources Included

- **Uniswap-Standard TokenList:** [`tokenlist/warga.tokenlist.json`](tokenlist/warga.tokenlist.json) (`WRG`, `IDR`, `USDT`, `JPY` — `Chain ID 882026`, `18` decimals)
- **OpenAPI 3.0.3 Public API Spec (Postman / Swagger ready, 8 live endpoints incl. NIST FIPS 204 ML-DSA-65):** [`openapi/warga-public-api.yaml`](openapi/warga-public-api.yaml)
- **Post-Quantum NIST FIPS 204 (`ML-DSA-65`) + `QuantumGuardVault` Example:** [`examples/quantum/mldsa65-sign-and-verify.js`](examples/quantum/mldsa65-sign-and-verify.js)
- **Examples:** [`examples/escrow/`](examples/escrow/lock-and-release.js), [`examples/swap/`](examples/swap/quote-and-swap.js), [`examples/kyc-badge/`](examples/kyc-badge/check-and-mint-badge.js), [`examples/hardhat/`](examples/hardhat/hardhat.config.js), [`examples/foundry/`](examples/foundry/foundry.toml), [`examples/merchant-webhook/`](examples/merchant-webhook/verify-webhook.js)
- **Version History:** [`CHANGELOG.md`](CHANGELOG.md)

## Build & Run Tests

```bash
# Rebuild CommonJS bundle (dist/index.cjs)
npm run build

# Run offline unit, browser-purity, ESM/CJS parity, TokenList & OpenAPI tests
npm test

# Run full suite INCLUDING live RPC integration test against https://warganetwork.org/rpc
npm run test:live
```

## Security & Audit

- Smart Contract Suite & Titanoboa 10k Invariant CI: https://github.com/Faang21/warga-contracts
- Sanitized Security Audit Report: https://github.com/Faang21/warga-contracts/blob/main/SECURITY_AUDIT.md
- Developer Portal: https://warganetwork.org/developer

## License

MIT License — PT UMKM RUMAHAN DIGITAL
