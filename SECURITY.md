# Security Policy & Responsible Disclosure — `@warganetwork/sdk`

**Package:** `@warganetwork/sdk` (npm) — `Faang21/warga-sdk`  
**Entity:** PT UMKM RUMAHAN DIGITAL — Warga Network Layer-1 (`Chain ID 882026`)  
**Current Release:** `v1.5.1` (Synced with `warga-contracts v2.2.0` Audit-Freeze)

---

## 1. Supported Versions

| SDK Version | Contract Suite Compatibility | Supported | Notes |
| :---: | :---: | :---: | :--- |
| **`1.5.x`** (`1.5.1`) | `warga-contracts v2.2.0` (`14` ABIs, `22` live L1 addresses) | ✅ Active | Zero runtime dependencies, dual ESM + CJS, `17/17` CI tests PASS |
| `1.4.x` | `warga-contracts v2.0.0-rc2` | ⚠️ Maintenance Only | Upgrade to `>= 1.5.1` for `WargaMultiCurrencyVault`, `WargaBridgeVault`, `MerchantEscrow` v2.2 ABIs |
| `< 1.4.0` | Legacy | ❌ Unsupported | Upgrade recommended |

---

## 2. Security Architecture & Supply-Chain Guarantees

- **Zero Runtime Dependencies:** `@warganetwork/sdk` ships with **zero third-party runtime dependencies**, eliminating transitive npm supply-chain and prototype-pollution attack surfaces.
- **Browser-Native Purity:** Verified automatically in CI (`npm test`) to contain **zero `node:fs` / `node:path` imports** and full ESM/CommonJS bundle parity (`dist/index.cjs`).
- **ABI & Address Integrity:** All 14 inlined ABIs are compiled directly from `Faang21/warga-contracts` (`v2.2.0`, Vyper `0.4.3`) and verified against live on-chain bytecode via `eth_getCode` on `https://warganetwork.org/rpc`.
- **No Private Key Storage or Telemetry:** The SDK never stores, transmits, or logs user private keys, mnemonics, or `QuantumGuardVault` preimages. Signing is delegated exclusively to caller-supplied `ethers` v6 / `viem` signers or browser wallets.

---

## 3. Integrator Safety Guidelines

1. **Always Verify Contract Addresses & Chain ID:** Confirm `Chain ID === 882026` (Warga Network L1) and cross-check `CONTRACTS` against [`Faang21/warga-contracts`](https://github.com/Faang21/warga-contracts) before signing high-value transactions.
2. **Enforce Slippage & Deadlines:** When calling `WargaMultiCurrencyVault` or `WargaSwapV3Pool` helpers, always pass explicit non-zero `minAmountOut` and tight transaction `deadline` values.
3. **Custodial vs. Non-Custodial Awareness:** Review the explicit custodial boundary in [`warga-contracts/THREAT_MODEL.md`](https://github.com/Faang21/warga-contracts/blob/main/THREAT_MODEL.md) when integrating regional fiat-backed settlement tokens.
4. **Pre-External Audit Notice:** Neither `@warganetwork/sdk` nor `warga-contracts v2.2.0` has yet undergone an independent third-party audit. Treat current releases as pre-audit candidates until independent third-party audit completion prior to **Arbitrum One** mainnet deployment.

---

## 4. Reporting a Vulnerability (Responsible Disclosure)

If you discover a security issue in `@warganetwork/sdk` (e.g., ABI mismatch, helper encoding/decoding bug, slippage/deadline omission, RPC parsing flaw, XSS, or browser compatibility issue):

1. **Do NOT open a public GitHub issue** for unpatched high or critical vulnerabilities.
2. Report privately via **GitHub Private Vulnerability Reporting** (*Security* tab → *Report a vulnerability*) or email **security@warganetwork.org** / **aang@umkmrumahan.com**.
3. Include affected version, minimal reproduction script, and impact assessment.

We acknowledge valid reports within **24 hours**, provide initial triage within **72 hours**, and publish patched npm releases promptly. For smart contract vulnerabilities, see [`Faang21/warga-contracts/SECURITY.md`](https://github.com/Faang21/warga-contracts/blob/main/SECURITY.md).
