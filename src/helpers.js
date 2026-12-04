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

  async submitDisputeEvidence(orderId, evidenceHashBytes32) {
    return this.contract.submit_dispute_evidence(orderId, evidenceHashBytes32);
  }

  async resolveDisputeSplit(orderId, merchantAmountWei, resolutionNote) {
    return this.contract.resolve_dispute_split(orderId, merchantAmountWei, resolutionNote);
  }

  async claimAbandonedDispute(orderId) {
    return this.contract.claim_abandoned_dispute(orderId);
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

  async addLiquidity(amount0Desired, amount1Desired, amount0Min, amount1Min, recipient) {
    return this.contract.add_liquidity(amount0Desired, amount1Desired, amount0Min, amount1Min, recipient);
  }

  async removeLiquidity(liquidityWei, amount0Min, amount1Min, recipient) {
    return this.contract.remove_liquidity(liquidityWei, amount0Min, amount1Min, recipient);
  }

  async getLpBalance(account) {
    return this.contract.balanceOf(account);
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

/**
 * High-level helper wrapper for QuantumGuardVault.vy v2.1 (Two-Phase SHA-256 Commit-Reveal
 * on BOTH withdrawals AND anti-frontrun anchor rotations, plus 2-step ownership handover).
 */
export class WargaQuantumVault {
  constructor(contract) {
    if (!contract) {
      throw new Error("Pass an initialized QuantumGuardVault contract instance.");
    }
    this.contract = contract;
  }

  static create(ethersContractCtor, signerOrProvider, address) {
    if (!address) {
      throw new Error("Pass the deployed QuantumGuardVault contract address.");
    }
    return new WargaQuantumVault(new ethersContractCtor(address, ABIS.QuantumGuardVault, signerOrProvider));
  }

  async getState() {
    const [owner, pendingOwner, currentAnchor, minCommitBlocks, nonce, paused] = await Promise.all([
      this.contract.owner(),
      this.contract.pending_owner(),
      this.contract.current_pq_anchor(),
      this.contract.min_commit_blocks(),
      this.contract.nonce(),
      this.contract.paused(),
    ]);
    return { owner, pendingOwner, currentAnchor, minCommitBlocks, nonce, paused };
  }

  async computeCommitHash(secretPreimage, nextPqAnchor, recipient, token, amountWei, committer, vaultNonce) {
    return this.contract.compute_commit_hash(secretPreimage, nextPqAnchor, recipient, token, amountWei, committer, vaultNonce);
  }

  async computeRotateCommitHash(secretPreimage, nextPqAnchor, committer, vaultNonce) {
    return this.contract.compute_rotate_commit_hash(secretPreimage, nextPqAnchor, committer, vaultNonce);
  }

  async commitWithdrawal(commitHash) {
    return this.contract.commit_withdrawal(commitHash);
  }

  async revealAndExecute(secretPreimage, nextPqAnchor, recipient, token, amountWei) {
    return this.contract.reveal_and_execute(secretPreimage, nextPqAnchor, recipient, token, amountWei);
  }

  async rotateAnchor(secretPreimage, nextPqAnchor) {
    return this.contract.rotate_anchor(secretPreimage, nextPqAnchor);
  }
}

/**
 * High-level helper wrapper for WargaMultiCurrencyVault.vy v2.1 (13-currency autonomous swap vault
 * with live oracle staleness/deviation circuit breakers, slippage protection, and QuantumGuard commit-reveal).
 */
export class WargaMultiCurrencyVault {
  constructor(contract) {
    if (!contract) throw new Error("Pass an initialized WargaMultiCurrencyVault contract instance.");
    this.contract = contract;
  }

  static create(ethersContractCtor, signerOrProvider, address = CONTRACTS.WargaMultiCurrencyVault) {
    return new WargaMultiCurrencyVault(new ethersContractCtor(address, ABIS.WargaMultiCurrencyVault, signerOrProvider));
  }

  async depositLiquidity(token, amountWei) {
    return this.contract.deposit_liquidity(token, amountWei);
  }

  async withdrawLiquidity(token, sharesWei, minAmountOutWei = 1n) {
    return this.contract.withdraw_liquidity(token, sharesWei, minAmountOutWei);
  }

  async submitOraclePrice(token, roundId, priceUsdE8) {
    return this.contract.submit_oracle_price(token, roundId, priceUsdE8);
  }

  async quoteSwap(tokenIn, tokenOut, amountInWei) {
    const [netOut, feeTotal, burnAmt] = await this.contract.quote_swap(tokenIn, tokenOut, amountInWei);
    return { netOut: BigInt(netOut), feeTotal: BigInt(feeTotal), burnAmount: BigInt(burnAmt) };
  }

  async swapExactIn(tokenIn, tokenOut, amountInWei, minAmountOutWei, recipient, deadline) {
    return this.contract.swap_exact_in(tokenIn, tokenOut, amountInWei, minAmountOutWei, recipient, deadline);
  }

  async commitQuantumSwap(commitmentBytes32) {
    return this.contract.commit_quantum_swap(commitmentBytes32);
  }

  async revealAndSwap(recipient, tokenIn, tokenOut, amountInWei, minAmountOutWei, deadline, saltBytes32) {
    return this.contract.reveal_and_swap(recipient, tokenIn, tokenOut, amountInWei, minAmountOutWei, deadline, saltBytes32);
  }
}

/**
 * High-level helper wrapper for WargaBridgeVault.vy v2.1 (autonomous 1:1 cross-chain lock & release vault
 * deployable on Arbitrum One, BSC, Polygon, Base, Ethereum, and Warga Network L1).
 */
export class WargaBridgeVault {
  constructor(contract) {
    if (!contract) throw new Error("Pass an initialized WargaBridgeVault contract instance.");
    this.contract = contract;
  }

  static create(ethersContractCtor, signerOrProvider, address = CONTRACTS.WargaBridgeVault) {
    return new WargaBridgeVault(new ethersContractCtor(address, ABIS.WargaBridgeVault, signerOrProvider));
  }

  async lockForBridge(token, amountWei, targetChainId, recipient) {
    return this.contract.lock_for_bridge(token, amountWei, targetChainId, recipient);
  }

  async attestRelease(depositId, token, recipient, amountWei, sourceChainId, pqcAttestationHash) {
    return this.contract.attest_release(depositId, token, recipient, amountWei, sourceChainId, pqcAttestationHash);
  }

  async finalizeRelease(depositId) {
    return this.contract.finalize_release(depositId);
  }

  async vetoRelease(depositId, reason) {
    return this.contract.veto_release(depositId, reason);
  }

  async isDepositProcessed(depositId) {
    return this.contract.processed_deposits(depositId);
  }
}

/**
 * High-level helper wrapper for WargaTokenRegistry.vy v2.1 (on-chain 13-token logo & flag directory).
 */
export class WargaTokenRegistry {
  constructor(contract) {
    if (!contract) throw new Error("Pass an initialized WargaTokenRegistry contract instance.");
    this.contract = contract;
  }

  static create(ethersContractCtor, signerOrProvider, address = CONTRACTS.WargaTokenRegistry) {
    return new WargaTokenRegistry(new ethersContractCtor(address, ABIS.WargaTokenRegistry, signerOrProvider));
  }

  async getTokenBySymbol(symbol) {
    return this.contract.get_token_by_symbol(symbol);
  }

  async getTokenCount() {
    return this.contract.token_count();
  }
}

/**
 * High-level helper wrapper for WargaRegionalToken.vy v2.1 (ASEAN/APAC ERC-20 with on-chain logo_uri & flag_uri).
 */
export class WargaRegionalToken {
  constructor(contract) {
    if (!contract) throw new Error("Pass an initialized WargaRegionalToken contract instance.");
    this.contract = contract;
  }

  static create(ethersContractCtor, signerOrProvider, address) {
    if (!address) throw new Error("Pass a deployed WargaRegionalToken contract address (e.g. CONTRACTS.MYRToken).");
    return new WargaRegionalToken(new ethersContractCtor(address, ABIS.WargaRegionalToken, signerOrProvider));
  }

  async getMetadata() {
    const [name, symbol, countryCode, logoUri, flagUri, tokenUri] = await Promise.all([
      this.contract.name(),
      this.contract.symbol(),
      this.contract.country_code(),
      this.contract.logo_uri(),
      this.contract.flag_uri(),
      this.contract.token_uri(),
    ]);
    return { name, symbol, countryCode, logoUri, flagUri, tokenUri };
  }
}
