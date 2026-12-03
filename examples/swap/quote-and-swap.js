/**
 * Real-world example: Quote & execute constant-product (x * y = k) swap on WargaSwapV3Pool.vy
 * with strict slippage protection (ethers v6).
 *
 * Requires: npm install ethers github:Faang21/warga-sdk
 */
import { ethers } from "ethers";
import { WARGA_MAINNET, CONTRACTS, ABIS, parseWrg, formatWrg } from "@warganetwork/sdk";

export async function quoteAndSwap({ traderPrivateKey, tokenInAddress, amountInHuman, slippageBps = 50 }) {
  const provider = new ethers.JsonRpcProvider(WARGA_MAINNET.rpcUrls.default.http[0], WARGA_MAINNET.id);
  const trader = new ethers.Wallet(traderPrivateKey, provider);

  const pool = new ethers.Contract(CONTRACTS.WargaSwapV3Pool, ABIS.WargaSwapV3Pool, trader);
  const tokenIn = new ethers.Contract(tokenInAddress, ABIS.WargaCoin, trader);

  const amountInWei = parseWrg(amountInHuman);

  // 1. Read pool reserves & exact on-chain output quote
  const [r0, r1] = await pool.get_reserves();
  const quotedOut = await pool.get_amount_out(tokenInAddress, amountInWei);

  // 2. Apply slippage tolerance (e.g., 50 bps = 0.50%)
  const minAmountOut = (quotedOut * BigInt(10000 - slippageBps)) / 10000n;

  // 3. Approve exact swap input & execute swap
  const appTx = await tokenIn.approve(CONTRACTS.WargaSwapV3Pool, amountInWei);
  await appTx.wait(1);

  const swapTx = await pool.swap(tokenInAddress, amountInWei, minAmountOut, trader.address);
  const receipt = await swapTx.wait(1);

  return {
    reservesBefore: [formatWrg(r0), formatWrg(r1)],
    quotedOut: formatWrg(quotedOut),
    minAmountOut: formatWrg(minAmountOut),
    txHash: receipt.hash,
  };
}
