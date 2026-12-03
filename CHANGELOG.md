# Changelog

All notable changes to `@warganetwork/sdk` are documented in this file.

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
