/**
 * Real-world example: Verify ERC-5192 Soulbound KYC Badge & Mint Badge (minter role)
 * on MerchantKYCBadgeNFT.vy (ethers v6).
 *
 * Requires: npm install ethers github:Faang21/warga-sdk
 */
import { ethers } from "ethers";
import { WARGA_MAINNET, CONTRACTS, ABIS } from "@warganetwork/sdk";

const ERC5192_INTERFACE_ID = "0xb45a3c0e";

export async function verifyMerchantBadge(tokenId) {
  const provider = new ethers.JsonRpcProvider(WARGA_MAINNET.rpcUrls.default.http[0], WARGA_MAINNET.id);
  const sbt = new ethers.Contract(CONTRACTS.MerchantKYCBadgeNFT, ABIS.MerchantKYCBadgeNFT, provider);

  const [isErc5192, isLocked, owner, uri] = await Promise.all([
    sbt.supportsInterface(ERC5192_INTERFACE_ID),
    sbt.locked(tokenId),
    sbt.ownerOf(tokenId),
    sbt.tokenURI(tokenId),
  ]);

  return { isErc5192, isLocked, owner, uri };
}

export async function mintMerchantBadge({ minterPrivateKey, merchantAddress, storeId, storeName, kycSha256Hex, metadataUri }) {
  const provider = new ethers.JsonRpcProvider(WARGA_MAINNET.rpcUrls.default.http[0], WARGA_MAINNET.id);
  const minter = new ethers.Wallet(minterPrivateKey, provider);
  const sbt = new ethers.Contract(CONTRACTS.MerchantKYCBadgeNFT, ABIS.MerchantKYCBadgeNFT, minter);

  // Stores SHA-256 hash only on-chain (zero raw PII / UU PDP compliant)
  const tx = await sbt.mintBadge(merchantAddress, storeId, storeName, kycSha256Hex, metadataUri);
  const receipt = await tx.wait(1);
  return { txHash: receipt.hash };
}
