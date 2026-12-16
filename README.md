<p align="center">
  <img src="./assets/logo-transparent.png" alt="Warga Network & UMKM Rumahan Digital Logo" width="140" />
</p>

# `@warganetwork/sdk` — Official Warga Network Layer-1 & WargaPay Web3 SDK

[![Warga SDK CI](https://github.com/Faang21/warga-sdk/actions/workflows/sdk-ci.yml/badge.svg)](https://github.com/Faang21/warga-sdk/actions/workflows/sdk-ci.yml)
[![npm version](https://img.shields.io/npm/v/@warganetwork/sdk.svg)](https://www.npmjs.com/package/@warganetwork/sdk)

**Browser-native**, zero-dependency JavaScript / TypeScript client SDK (**dual ESM + CommonJS**, tree-shakeable inlined ABIs — **zero `node:fs` / `node:path` imports**) and verified **Vyper `0.4.3`** contract ABIs for **Warga Network Layer-1** (`Chain ID: 882026`, RPC: `https://warganetwork.org/rpc`) and **UMKM Rumahan Digital**.

Works natively in **modern browsers**, **Cloudflare Workers / Edge runtimes**, **Deno**, **Bun**, **Node.js `>= 18`**, **`ethers` v6**, and **`viem`**.

## 🌐 BNB Smart Chain (BSC) Mainnet Deployment

| Asset / Contract | Network | Contract Address | Explorer & Liquidity |
| :--- | :--- | :--- | :--- |
| **WargaCoin (`$WRG`)** | BNB Smart Chain (Chain ID `56`) | `0x2c5756e699C897a68A6390040c5FdD3Aa04bc76e` | [View on BscScan](https://bscscan.com/token/0x2c5756e699C897a68A6390040c5FdD3Aa04bc76e) |

> **Dual-Chain Architecture:** Warga Network bridges real-world Indonesian MSME transactions on [umkmrumahan.com](https://umkmrumahan.com) with live BEP-20 `$WRG` liquidity on **BNB Smart Chain (Chain ID `56`)** and our 14-contract Vyper `0.4.3` settlement suite on **Warga Network L1 (Chain ID `882026`)**.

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
  WargaQuantumVault,
  WargaMultiCurrencyVault,
  WargaBridgeVault,
  WargaTokenRegistry,
  WargaRegionalToken,
  CONTRACTS,
  ABIS,
  WargaRpcError,
} from "@warganetwork/sdk";

// CommonJS (Node.js)
const {
  WargaClient,
  WargaMultiCurrencyVault,
  WargaBridgeVault,
  WargaTokenRegistry,
  CONTRACTS,
  ABIS,
} = require("@warganetwork/sdk");
```

### High-Level Contract Helpers (`v1.5.2` — Pinned TokenList, Expanded Anti-Drainer, Vault, Bridge, Registry, Escrow, Pool, KYC, Quantum)

```js
import { ethers } from "ethers";
import {
  WargaClient,
  WargaMultiCurrencyVault,
  WargaBridgeVault,
  WargaTokenRegistry,
  WargaRegionalToken,
  WargaEscrow,
  WargaPool,
  WargaKycBadge,
  CONTRACTS,
  parseWrg,
} from "@warganetwork/sdk";

// 1. Live Multi-Source FX + AMM Oracle & 13-Token TokenList
const client = new WargaClient();
const oracle = await client.getLiveOracleRates(); // OpenER + ECB + Indodax + Binance + AMM
const tokenList = await client.getTokenList();    // 13 verified L1 tokens with logoURI & flagURI

// 2. Unified Autonomous 13-Currency Swap Vault (USDC -> MYR / IDR / THB / SGD / WRG)
const multiVault = WargaMultiCurrencyVault.create(ethers.Contract, signer);
const { netOut } = await multiVault.quoteSwap(CONTRACTS.USDCToken, CONTRACTS.MYRToken, 100_000000n);
const minOut = (netOut * 9950n) / 10000n; // 0.50% slippage guard
await multiVault.swapExactIn(CONTRACTS.USDCToken, CONTRACTS.MYRToken, 100_000000n, minOut, signer.address, Math.floor(Date.now() / 1000) + 600);

// 3. Autonomous 1:1 Cross-Chain Bridge Vault (BSC / Ethereum / Polygon <-> Warga L1)
const bridge = WargaBridgeVault.create(ethers.Contract, signer);
await bridge.lockForBridge(CONTRACTS.USDCToken, 100_000000n, 882026, signer.address);

// 4. On-Chain Token & Logo Registry + Regional Token Metadata
const registry = WargaTokenRegistry.create(ethers.Contract, provider);
const myrMeta = await WargaRegionalToken.create(ethers.Contract, provider, CONTRACTS.MYRToken).getMetadata();

// 5. Escrow, AMM Pool & Soulbound e-KYC Badge
const escrow = WargaEscrow.create(ethers.Contract, signer);
await escrow.lockOrder(ethers.id("ORD-001"), merchantAddr, parseWrg("50000"));
const pool = WargaPool.create(ethers.Contract, provider);
const { amountOut } = await pool.quoteSwap(CONTRACTS.WargaCoin, parseWrg("100"), 50);
const badge = WargaKycBadge.create(ethers.Contract, provider);
const { isErc5192, isLocked } = await badge.verifyBadge(1);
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

## Verified Contract Addresses (`Chain ID 882026` — Synced with `warga-contracts v2.3.0`)

### Core Protocol, Autonomous Vaults & Cross-Chain Bridge

| Contract | Address | Source Code (`Vyper 0.4.3`) |
| :--- | :--- | :--- |
| `WargaCoin` (`WRG`) | `0x71c7656ec7ab88b098defb751b7401b5f6d8976f` | [WargaCoin.vy](https://github.com/Faang21/warga-contracts/blob/main/WargaCoin.vy) |
| `WargaMultiCurrencyVault` | `0xf5ae069f0ca51cab83ef4a57769f90164e206e65` | [WargaMultiCurrencyVault.vy](https://github.com/Faang21/warga-contracts/blob/main/WargaMultiCurrencyVault.vy) |
| `WargaBridgeVault` | `0xa0612232b5afdc09315b5a20394e38586c78bed6` | [WargaBridgeVault.vy](https://github.com/Faang21/warga-contracts/blob/main/WargaBridgeVault.vy) |
| `WargaTokenRegistry` | `0x4d272b4ae298ce31bed33a1f821e5250322b38dd` | [WargaTokenRegistry.vy](https://github.com/Faang21/warga-contracts/blob/main/WargaTokenRegistry.vy) |
| `WargaSwapV3Pool` | `0xc6e96ec9b017e3c924e6a0332a89e839dffcbbe7` | [WargaSwapV3Pool.vy](https://github.com/Faang21/warga-contracts/blob/main/WargaSwapV3Pool.vy) |
| `WrgVault` | `0xb59057f75ab910c587993d84a56da7c5b8442fdc` | [WrgVault.vy](https://github.com/Faang21/warga-contracts/blob/main/WrgVault.vy) |
| `MerchantEscrow` | `0x8fab0a68e8f0722c20f1285c30fb97d735e575fe` | [MerchantEscrow.vy](https://github.com/Faang21/warga-contracts/blob/main/MerchantEscrow.vy) |
| `MerchantKYCBadgeNFT` | `0x05c622c9664b2876e0dd69fcbb20f0aaef3becc1` | [MerchantKYCBadgeNFT.vy](https://github.com/Faang21/warga-contracts/blob/main/MerchantKYCBadgeNFT.vy) |
| `ValidatorRegistry` | `0x069ccee0cb1fc3ee67eb0772188b1fdd1103df9e` | [ValidatorRegistry.vy](https://github.com/Faang21/warga-contracts/blob/main/ValidatorRegistry.vy) |
| `QuantumGuardVault` | `0x3b4bf11dc77385f73842e4953545234f9cd8c1d6` | [QuantumGuardVault.vy](https://github.com/Faang21/warga-contracts/blob/main/QuantumGuardVault.vy) |

### Multi-Currency ASEAN / APAC & Stablecoin Settlement Contracts (`12` Settlement Tokens + `WRG`)

| Contract | Currency / Region | Address | Source Code (`Vyper 0.4.3`) |
| :--- | :--- | :--- | :--- |
| `IDRToken` | `IDR` 🇮🇩 Indonesia | `0x4044b274536c7e4d371cfe47f9c3dd4d7811b26c` | [IDRToken.vy](https://github.com/Faang21/warga-contracts/blob/main/IDRToken.vy) |
| `USDTToken` | `USDT` Global USD | `0x99ed79a6435be307d025d61831c8688b2a7ff7cb` | [USDTToken.vy](https://github.com/Faang21/warga-contracts/blob/main/USDTToken.vy) |
| `USDCToken` | `USDC` Global USD | `0xf2882d309c0c8711df113ab8336627936183cd38` | [WargaRegionalToken.vy](https://github.com/Faang21/warga-contracts/blob/main/WargaRegionalToken.vy) |
| `JPYToken` | `JPY` 🇯🇵 Japan | `0xbae92c718537c5e4eb8b230bc060af4a43450536` | [JPYToken.vy](https://github.com/Faang21/warga-contracts/blob/main/JPYToken.vy) |
| `MYRToken` | `MYR` 🇲🇾 Malaysia | `0x485fcbabe014fbb9b0b05942d8121d3d08cef15a` | [WargaRegionalToken.vy](https://github.com/Faang21/warga-contracts/blob/main/WargaRegionalToken.vy) |
| `THBToken` | `THB` 🇹🇭 Thailand | `0x22d8a9d24ba4088435e38fd32f007da8a734cfc0` | [WargaRegionalToken.vy](https://github.com/Faang21/warga-contracts/blob/main/WargaRegionalToken.vy) |
| `SGDToken` | `SGD` 🇸🇬 Singapore | `0x8b5bb89e1c68c9b82d4fbce502d1c80d4dfe19e3` | [WargaRegionalToken.vy](https://github.com/Faang21/warga-contracts/blob/main/WargaRegionalToken.vy) |
| `AUDToken` | `AUD` 🇦🇺 Australia | `0xacfb55cf63212e8c38e43465b2367939438fb94a` | [WargaRegionalToken.vy](https://github.com/Faang21/warga-contracts/blob/main/WargaRegionalToken.vy) |
| `VNDToken` | `VND` 🇻🇳 Vietnam | `0x8e77b07cc64aba56a6fc5ff8578174685e96d6d8` | [WargaRegionalToken.vy](https://github.com/Faang21/warga-contracts/blob/main/WargaRegionalToken.vy) |
| `KHRToken` | `KHR` 🇰🇭 Cambodia | `0xd0ba1b489822955e996569d16f2caa62c1267c60` | [WargaRegionalToken.vy](https://github.com/Faang21/warga-contracts/blob/main/WargaRegionalToken.vy) |
| `BNDToken` | `BND` 🇧🇳 Brunei | `0x2dfd24cd7d46754e67c811eec033dc742ac3023b` | [WargaRegionalToken.vy](https://github.com/Faang21/warga-contracts/blob/main/WargaRegionalToken.vy) |
| `PHPToken` | `PHP` 🇵🇭 Philippines | `0xd0641e4ec24da458ee124ae5ac075b9459a4b274` | [WargaRegionalToken.vy](https://github.com/Faang21/warga-contracts/blob/main/WargaRegionalToken.vy) |

> **Network Scope Note:** All 22 deployed contract addresses above (10 core protocol contracts + 12 settlement tokens) are live on **Warga Network L1 (Chain ID `882026`)** and empirically verifiable via `eth_getCode` against `https://warganetwork.org/rpc` (and standby DR node DC-2). **BNB Smart Chain (BSC Mainnet, Chain ID `56`)** BEP-20 `$WRG` is live at `0x2c5756e699C897a68A6390040c5FdD3Aa04bc76e` ([BscScan](https://bscscan.com/token/0x2c5756e699C897a68A6390040c5FdD3Aa04bc76e)); full BSC multi-chain escrow & vault addresses will be added after independent third-party audit completion of `warga-contracts v2.3.0`.

## Developer Resources Included

- **Uniswap-Standard TokenList (`13` Tokens):** [`tokenlist/warga.tokenlist.json`](tokenlist/warga.tokenlist.json) (`WRG`, `IDR`, `USDT`, `USDC`, `JPY`, `MYR`, `THB`, `SGD`, `AUD`, `VND`, `KHR`, `BND`, `PHP` — `Chain ID 882026`, with verified `logoURI` & `flagURI`)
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

- Smart Contract Suite & Titanoboa 17.5k+ Invariant Fuzzing CI (`18/18 PASS`): https://github.com/Faang21/warga-contracts
- Sanitized Security Audit Report (`v2.3.0`): https://github.com/Faang21/warga-contracts/blob/main/SECURITY_AUDIT.md
- Formal Threat Model, Custodial Boundary & OpSec Policy: https://github.com/Faang21/warga-contracts/blob/main/THREAT_MODEL.md
- SDK Security Policy & Responsible Disclosure: [`SECURITY.md`](SECURITY.md)
- Developer Portal: https://warganetwork.org/developer

## License

MIT License — PT UMKM RUMAHAN DIGITAL
