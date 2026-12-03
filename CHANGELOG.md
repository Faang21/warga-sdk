# Changelog

All notable changes to `@warganetwork/sdk` are documented in this file.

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
