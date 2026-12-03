<p align="center">
  <img src="./assets/logo-transparent.png" alt="Warga Network & UMKM Rumahan Digital Logo" width="140" />
</p>

# `@warganetwork/sdk` — Official Warga Network Layer-1 & WargaPay Web3 SDK

[![Warga SDK CI](https://github.com/Faang21/warga-sdk/actions/workflows/sdk-ci.yml/badge.svg)](https://github.com/Faang21/warga-sdk/actions/workflows/sdk-ci.yml)

Zero-dependency JavaScript / TypeScript client SDK and verified **Vyper `0.4.3`** contract ABIs for **Warga Network Layer-1** (`Chain ID: 882026`, RPC: `https://warganetwork.org/rpc`) and **UMKM Rumahan Digital**.

Works natively with plain Node.js (`>= 18`), modern browsers, **`ethers` v6**, and **`viem`**.

## Installation

Install directly from GitHub:

```bash
npm install github:Faang21/warga-sdk
```

Or once published to npm:

```bash
npm install @warganetwork/sdk
```

## Quick Start (Zero-Dependency `WargaClient`)

```js
import { WargaClient, CONTRACTS, ABIS, WARGA_MAINNET } from "@warganetwork/sdk";

const client = new WargaClient();

console.log("Chain ID:", await client.getChainId()); // 882026
console.log("Latest Block:", await client.getBlockNumber());

const balance = await client.getBalance("0x2cba461c86d314195b5d8e99c93d551fd4f74435");
console.log("WRG Balance:", balance.wrg);

// Anti-drainer heuristic scan before signing
const scan = await client.scanTransaction({
  to: CONTRACTS.WargaCoin,
  data: "0x095ea7b3...",
});
console.log("Tx Risk Level:", scan);
```

## Using with `ethers` v6

```js
import { ethers } from "ethers";
import { WARGA_MAINNET, CONTRACTS, ABIS } from "@warganetwork/sdk";

const provider = new ethers.JsonRpcProvider(WARGA_MAINNET.rpcUrls.default.http[0], {
  name: WARGA_MAINNET.name,
  chainId: WARGA_MAINNET.id,
});

const wrg = new ethers.Contract(CONTRACTS.WargaCoin, ABIS.WargaCoin, provider);
const totalSupply = await wrg.totalSupply();
console.log("Fixed Genesis Supply:", ethers.formatEther(totalSupply), "WRG");
```

## Using with `viem`

```js
import { createPublicClient, http } from "viem";
import { WARGA_MAINNET, CONTRACTS, ABIS } from "@warganetwork/sdk";

const publicClient = createPublicClient({
  chain: WARGA_MAINNET,
  transport: http(),
});

const locked = await publicClient.readContract({
  address: CONTRACTS.MerchantKYCBadgeNFT,
  abi: ABIS.MerchantKYCBadgeNFT,
  functionName: "supportsInterface",
  args: ["0xb45a3c0e"], // ERC-5192 Soulbound
});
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

## Run Tests

```bash
npm test
```

## Security & Audit

- Smart Contract Suite & Titanoboa 10k Invariant CI: https://github.com/Faang21/warga-contracts
- Security Audit Report: https://github.com/Faang21/warga-contracts/blob/main/SECURITY_AUDIT.md
- Developer Portal: https://warganetwork.org/developer

## License

MIT License — PT UMKM RUMAHAN DIGITAL
