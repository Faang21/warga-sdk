# Security Policy & Responsible Disclosure — `@warganetwork/sdk`

**Package:** `@warganetwork/sdk` (npm) — `Faang21/warga-sdk`  
**Entity:** PT UMKM RUMAHAN DIGITAL — Warga Network Layer-1 (`Chain ID 882026`)  
**Current Release:** `v1.5.2` (Synced with `warga-contracts` + Anti-Tamper TokenList & Expanded Offline Anti-Drainer Hardening)

---

## 1. Supported Versions

| SDK Version | Contract Suite Compatibility | Supported | Notes |
| :---: | :---: | :---: | :--- |
| **`1.5.x`** (`1.5.2`) | `warga-contracts v2.2.0 / v2.3.0` (`14` ABIs, `22` live L1 addresses) | ✅ Active | Zero runtime dependencies, dual ESM + CJS, pinned `VERIFIED_TOKEN_LIST` + `validateTokenList()`, expanded `scanTransactionLocal()` (`approve`, `setApprovalForAll`, `increaseAllowance`, ERC-2612 `permit`, `Permit2`) |
| `1.4.x` | `warga-contracts v2.0.0-rc2` | ⚠️ Maintenance Only | Upgrade to `>= 1.5.1` for `WargaMultiCurrencyVault`, `WargaBridgeVault`, `MerchantEscrow` v2.2 ABIs |
| `< 1.4.0` | Legacy | ❌ Unsupported | Upgrade recommended |

---

## 2. Security Architecture & Supply-Chain Guarantees

- **Zero Runtime Dependencies:** `@warganetwork/sdk` ships with **zero third-party runtime dependencies**, eliminating transitive npm supply-chain and prototype-pollution attack surfaces.
- **Browser-Native Purity:** Verified automatically in CI (`npm test`) to contain **zero `node:fs` / `node:path` imports** and full ESM/CommonJS bundle parity (`dist/index.cjs`).
- **ABI, TokenList & Anti-Drainer Integrity:** All 14 inlined ABIs are compiled directly from `Faang21/warga-contracts` (Vyper `0.4.3`), `getTokenList()` strictly pins all verified assets against `CONTRACTS` via `validateTokenList()` (rejecting spoofed remote entries with `TOKENLIST_TAMPERED` and falling back seamlessly to bundled `VERIFIED_TOKEN_LIST`), and `scanTransactionLocal()` evaluates drainer calldata 100% locally before remote advisory checks.
- **No Private Key Storage or Telemetry:** The SDK never stores, transmits, or logs user private keys, mnemonics, or `QuantumGuardVault` preimages. Signing is delegated exclusively to caller-supplied `ethers` v6 / `viem` signers or browser wallets.

---

## 3. Integrator Safety Guidelines

1. **Always Verify Contract Addresses & Chain ID:** Confirm `Chain ID === 882026` (Warga Network L1) and cross-check `CONTRACTS` against [`Faang21/warga-contracts`](https://github.com/Faang21/warga-contracts) before signing high-value transactions.
2. **Enforce Slippage & Deadlines:** When calling `WargaMultiCurrencyVault` or `WargaSwapV3Pool` helpers, always pass explicit non-zero `minAmountOut` and tight transaction `deadline` values.
3. **Custodial vs. Non-Custodial Awareness:** Review the explicit custodial boundary in [`warga-contracts/THREAT_MODEL.md`](https://github.com/Faang21/warga-contracts/blob/main/THREAT_MODEL.md) when integrating regional fiat-backed settlement tokens.
4. **Pre-External Audit Notice:** Neither `@warganetwork/sdk` nor `warga-contracts v2.3.0` has yet undergone an independent third-party audit. Treat current releases as pre-audit candidates until independent third-party audit completion prior to full multi-chain escrow & vault deployment on **BNB Smart Chain (BSC)** (alongside live BEP-20 `$WRG` `0x2c5756e699C897a68A6390040c5FdD3Aa04bc76e`).

---

## 4. Reporting a Vulnerability (Responsible Disclosure)

If you discover a security issue in `@warganetwork/sdk` (e.g., ABI mismatch, helper encoding/decoding bug, slippage/deadline omission, RPC parsing flaw, XSS, or browser compatibility issue):

1. **Do NOT open a public GitHub issue** for unpatched high or critical vulnerabilities.
2. Report privately via **GitHub Private Vulnerability Reporting** (*Security* tab → *Report a vulnerability*) or email **security@warganetwork.org** / **aang@umkmrumahan.com**.
3. Include affected version, minimal reproduction script, and impact assessment.

We acknowledge valid reports within **24 hours**, provide initial triage within **72 hours**, and publish patched npm releases promptly. For smart contract vulnerabilities, see [`Faang21/warga-contracts/SECURITY.md`](https://github.com/Faang21/warga-contracts/blob/main/SECURITY.md).
