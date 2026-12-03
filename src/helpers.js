import { CONTRACTS, ABIS } from "./index.js";

/**
 * High-level helper wrapper for MerchantEscrow.vy v2 (timeout, dispute, release, expiry refund).
 * Accepts any ethers v6 Contract instance (or custom contract adapter) — zero hard dependencies!
 */
export class WargaEscrow {
  constructor(contract) {
    if (!contract) {
      throw new Error("Pass an initialized MerchantEscrow contract instance (e.g. new ethers.Contract(CONTRACTS.MerchantEscrow, ABIS.MerchantEscrow, signer)).");
    }
    this.contract = contract;
  }

  static create(ethersContractCtor, signerOrProvider, address = CONTRACTS.MerchantEscrow) {
    return new WargaEscrow(new ethersContractCtor(address, ABIS.MerchantEscrow, signerOrProvider));
  }

  async lockOrder(orderId, merchant, amountWei) {
    return this.contract.lock_order(orderId, merchant, amountWei);
  }

  async lockOrderWithTimeout(orderId, merchant, amountWei, timeoutSeconds) {
    return this.contract.lock_order_with_timeout(orderId, merchant, amountWei, timeoutSeconds);
  }

  async openDispute(orderId, reason) {
    return this.contract.open_dispute(orderId, reason);
  }

  async releaseEscrow(orderId) {
    return this.contract.release_escrow(orderId);
  }

  async refundEscrow(orderId, reason) {
    return this.contract.refund_escrow(orderId, reason);
  }

  async claimExpiredOrder(orderId) {
    return this.contract.claim_expired_order(orderId);
  }

  async resolveDispute(orderId, releaseToMerchant, resolutionNote) {
    return this.contract.resolve_dispute(orderId, releaseToMerchant, resolutionNote);
  }

  async getOrder(orderId) {
    return this.contract.orders(orderId);
  }
}

/**
 * High-level helper wrapper for WargaSwapV3Pool.vy v2 (constant-product x*y=k AMM + slippage math).
 */
export class WargaPool {
  constructor(contract) {
    if (!contract) {
      throw new Error("Pass an initialized WargaSwapV3Pool contract instance.");
    }
    this.contract = contract;
  }

  static create(ethersContractCtor, signerOrProvider, address = CONTRACTS.WargaSwapV3Pool) {
    return new WargaPool(new ethersContractCtor(address, ABIS.WargaSwapV3Pool, signerOrProvider));
  }

  static computeMinOut(quotedOutWei, slippageBps = 50) {
    const q = BigInt(quotedOutWei);
    if (slippageBps < 0 || slippageBps >= 10000) {
      throw new Error(`Invalid slippageBps: ${slippageBps}`);
    }
    return (q * BigInt(10000 - slippageBps)) / 10000n;
  }

  async getReserves() {
    return this.contract.get_reserves();
  }

  async quoteSwap(tokenIn, amountInWei, slippageBps = 50) {
    const amountOut = await this.contract.get_amount_out(tokenIn, amountInWei);
    return {
      amountOut: BigInt(amountOut),
      minAmountOut: WargaPool.computeMinOut(amountOut, slippageBps),
    };
  }

  async swap(tokenIn, amountInWei, minAmountOutWei, recipient) {
    return this.contract.swap(tokenIn, amountInWei, minAmountOutWei, recipient);
  }
}

/**
 * High-level helper wrapper for MerchantKYCBadgeNFT.vy v2 (ERC-5192 Soulbound e-KYC NFT).
 */
export class WargaKycBadge {
  constructor(contract) {
    if (!contract) {
      throw new Error("Pass an initialized MerchantKYCBadgeNFT contract instance.");
    }
    this.contract = contract;
  }

  static create(ethersContractCtor, signerOrProvider, address = CONTRACTS.MerchantKYCBadgeNFT) {
    return new WargaKycBadge(new ethersContractCtor(address, ABIS.MerchantKYCBadgeNFT, signerOrProvider));
  }

  async verifyBadge(tokenId) {
    const [isErc5192, isLocked, owner, uri] = await Promise.all([
      this.contract.supportsInterface("0xb45a3c0e"),
      this.contract.locked(tokenId),
      this.contract.ownerOf(tokenId),
      this.contract.tokenURI(tokenId),
    ]);
    return { isErc5192, isLocked, owner, uri };
  }

  async mintBadge(recipient, storeId, storeName, kycHash, metadataUri) {
    return this.contract.mintBadge(recipient, storeId, storeName, kycHash, metadataUri);
  }

  async revokeBadge(tokenId) {
    return this.contract.revokeBadge(tokenId);
  }
}
