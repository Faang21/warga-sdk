# Changelog

## 1.5.2 — 2026-12-09
- **Supply-Chain & Client Hardening (Anti-Tamper TokenList + Offline Fallback + Multi-Chain Registry):**
  - Added bundled browser-native **`VERIFIED_TOKEN_LIST`** & **`validateTokenList()`**: `WargaClient.getTokenList()` strictly verifies every pinned asset address against `CONTRACTS` (rejecting counterfeit/hijacked API responses with `TOKENLIST_TAMPERED`) and falls back seamlessly to the verified offline list on transport/HTTP errors or `{ localOnly: true }`.
  - Expanded **`scanTransactionLocal()`** anti-drainer coverage: added detection for unlimited `increaseAllowance(address,uint256)` (`0x39509351`), Permit2 `approve` (`0x87517c45` max uint160) & Permit2 signature selectors (`0x2b67b570`, `0x30f28b7a`), unlimited ERC-2612 `permit` values (`0xd5054bfd`), and `transferOwnership` (`0xf2fde38b`).
  - Added multi-network presets **`ARBITRUM_ONE`** (`42161`), **`ARBITRUM_SEPOLIA`** (`421614`), **`WARGA_NETWORKS`**, and **`CONTRACTS_BY_CHAIN`** (explicitly marking Arbitrum One contracts `pendingDeployment` behind independent external security audit).

## 1.5.1 — 2026-12-04
- **Synced with `warga-contracts v2.2.0` (External Technical Review Hardening):**
  - Updated ABIs & helpers for **`WargaBridgeVault` v2.2** (M-of-N Multi-Relayer `attestRelease`, Optimistic Challenge Window `finalizeRelease`, Guardian `vetoRelease`).
  - Updated ABIs & helpers for **`WargaMultiCurrencyVault` v2.2** (M-of-N Multi-Oracle `submitOraclePrice`, ERC-4626 LP share `depositLiquidity` & ALWAYS-OPEN `withdrawLiquidity` with `0.20%` fee accrual).
  - Updated ABIs & helpers for **`MerchantEscrow` v2.2** (`submitDisputeEvidence`, `resolveDisputeSplit`, 14-day permissionless `claimAbandonedDispute`).
  - Added canonical live L1 address for **`CONTRACTS.QuantumGuardVault`** (`0x3b4bf11dc77385f73842e4953545234f9cd8c1d6`).


## 1.5.0 — 2026-12-04
- **Synced with `warga-contracts v2.1.0` (`14` verified Vyper `0.4.3` contracts):**
  - Added full browser-native ABIs & `CONTRACTS` addresses for `WargaMultiCurrencyVault`, `WargaBridgeVault`, `WargaRegionalToken`, `WargaTokenRegistry`, and all 9 ASEAN/APAC regional settlement tokens (`USDC`, `MYR`, `THB`, `SGD`, `AUD`, `VND`, `KHR`, `BND`, `PHP`).
  - Added high-level helpers: `WargaMultiCurrencyVault`, `WargaBridgeVault`, `WargaTokenRegistry`, and `WargaRegionalToken` (exported in both ESM and CJS `dist/index.cjs`).
  - Added `WargaClient.getLiveOracleRates()` and `WargaClient.getTokenList()`.
  - Updated `tokenlist/warga.tokenlist.json` to all 13 official L1 tokens with verified `logoURI` and `flagURI`.


All notable changes to `@warganetwork/sdk` are documented in this file.

## [1.4.1] - 2026-12-04

### Added
- **Synced `warga-contracts` `v2.0.0-rc2` ABIs:** Updated inlined `QuantumGuardVault` ABI (`compute_rotate_commit_hash`, two-phase commit-reveal anti-frontrun `rotate_anchor`, 2-step `propose_owner`/`accept_owner`, `VaultPauseToggled`) and `WargaSwapV3Pool` ABI (runtime fee-on-transfer guard & full NatSpec).
- **New High-Level `WargaQuantumVault` Helper + Extended `WargaPool`:** Added `WargaQuantumVault` (`getState`, `computeCommitHash`, `computeRotateCommitHash`, `commitWithdrawal`, `revealAndExecute`, `rotateAnchor`) plus `WargaPool.addLiquidity()`, `removeLiquidity()`, and `getLpBalance()` with complete TypeScript definitions (`src/index.d.ts`).
- **Automated ABI Re-inlining & Expanded Test Suite (`17/17` live tests PASS):** `npm run build` now regenerates both `src/abis/index.js` and `dist/index.cjs` deterministically from `src/abis/*.abi.json`.

## [1.4.0] - 2026-12-03

### Added
- **Multi-RPC Automatic Failover (`fallbackRpcUrls`):** `WargaClient` automatically fails over to backup RPC endpoints on transient network/5xx errors without losing deterministic JSON-RPC error semantics.
- **Offline Zero-Trust Transaction Scanner (`scanTransactionLocal`):** Strictly validates transaction schemas and detects `approve(max_uint256)`, `setApprovalForAll(true)`, `permit`, and phishing origins 100% locally in the browser with zero dependency on external servers.
- **Full Transaction & Event Helpers:** Added `estimateGas()`, `getTransactionCount()`, `sendRawTransaction()`, `getTransactionReceipt()`, `waitForTransaction()`, `getLogs()`, and browser-native `pollLogs()`.
- **Standard ERC-20 LP Token ABI (`WRG-LP`):** Synced updated `WargaSwapV3Pool.vy` (`implements: IERC20` LP token) and `MerchantEscrow.vy` (`resolve_dispute` + 24h timelock) into `src/abis/index.js` & `dist/index.cjs` (`16/16` live CI tests PASS).

## [1.3.0] - 2026-12-03

### Added
- **High-Level Zero-Dependency Contract Helpers (`src/helpers.js`):** Added `WargaEscrow`, `WargaPool` (with `quoteSwap` & `computeMinOut`), and `WargaKycBadge` (`verifyBadge`, `mintBadge`, `revokeBadge`) working with optional `ethers` v6 / `viem` peer dependencies.
- **Resilient Networking:** Added automatic exponential-backoff retry (`retries`, `retryDelayMs`) on transient `429`/`5xx`/network failures and `batchRpc([...])` on `WargaClient`.
- **Hardened v2 Contract ABIs Synced:** Updated all 10 inlined Vyper `0.4.3` ABIs (`claim_expired_order`, `open_dispute`, `set_daily_mint_limit`, `propose_owner`/`accept_owner`, AMM `toggle_pause`, ERC-5192 `Unlocked`) across ESM (`src/abis/index.js`) and CJS (`dist/index.cjs`).
- **Expanded CI Test Suite (`13/13 PASS`):** Verified retry/backoff, `batchRpc`, high-level wrappers, browser purity across `src/index.js` + `src/abis/index.js` + `src/helpers.js`, dual ESM+CJS parity, and live RPC + NIST FIPS 204 `ML-DSA-65` verification.

## [1.2.0] - 2026-12-03

### Added
- **Real NIST FIPS 204 (`ML-DSA-65` / Dilithium3) Client Methods:** Added `getPqcPubKey()`, `getPqcAttestation()`, and `verifyMLDSA65()` on `WargaClient`, plus standalone browser/Node `@noble/post-quantum` example in `examples/quantum/mldsa65-sign-and-verify.js`.
- **On-Chain Shor-Resistant Vault Support:** Embedded `QuantumGuardVaultAbi` (10th Vyper `0.4.3` ABI) in `src/abis/index.js` & `dist/index.cjs` + pure WebCrypto browser-native `computeQuantumAnchor()` helper (zero `node:*` imports).
- **Expanded OpenAPI & Live CI Tests (`11/11 PASS`):** Documented `/api/pqc/pubkey`, `/api/pqc/attestation`, and `/api/pqc/verify` in `openapi/warga-public-api.yaml` and verified live NIST FIPS 204 `ML-DSA-65` signatures in `npm run test:live`.

## [1.1.0] - 2026-12-03

### Fixed
- **Full Browser & Edge Runtime Compatibility:** Removed all `node:fs` and `node:path` imports from `src/index.js`. All 9 compiled Vyper `0.4.3` contract ABIs are now embedded as pure tree-shakeable JS exports in `src/abis/index.js`, working natively in browsers, Cloudflare Workers, Deno, Bun, and Node.js `>= 18`.

### Added
- **Dual ESM + CommonJS Package Exports:** Added `dist/index.cjs` and `scripts/build-cjs.mjs` (`npm run build`) with `"sideEffects": false` for tree-shaking and full `import` + `require()` compatibility.
- **Structured Error Handling:** Exported `WargaRpcError` (with `.code`, `.method`, `.status`) and timeout abort handling on `WargaClient`.
- **Real-World Integration Examples:** Added `examples/escrow/lock-and-release.js`, `examples/swap/quote-and-swap.js`, `examples/kyc-badge/check-and-mint-badge.js`, `examples/hardhat/hardhat.config.js`, `examples/foundry/foundry.toml`, and `examples/merchant-webhook/verify-webhook.js`.
- **Ecosystem Standards:** Added verified Uniswap-standard `tokenlist/warga.tokenlist.json` (18 decimals matched to `.vy` sources) and `openapi/warga-public-api.yaml` (OpenAPI `3.0.3`, 5 live-verified public routes).
- **Expanded CI Verification (`10` Tests):** Added browser-purity guard (zero `node:*` imports in `src/`), ESM/CJS parity test, TokenList/OpenAPI/Webhook tests, and opt-in live RPC integration check (`npm run test:live`).

## [1.0.0] - 2026-12-03

### Added
- Initial release of `@warganetwork/sdk` with `WARGA_MAINNET` (`882026`), `WARGA_TESTNET` (`2027`), 9 verified Vyper `0.4.3` contract addresses & ABIs, `WargaClient`, `formatWrg`, `parseWrg`, TypeScript definitions, and GitHub Actions CI.
