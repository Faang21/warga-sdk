/**
 * Real-world example: Lock & Release UMKM order payment via MerchantEscrow.vy (ethers v6).
 *
 * Requires: npm install ethers github:Faang21/warga-sdk
 */
import { ethers } from "ethers";
import { WARGA_MAINNET, CONTRACTS, ABIS, parseWrg } from "@warganetwork/sdk";

export async function runEscrowExample({ buyerPrivateKey, operatorPrivateKey, merchantAddress, orderCode, amountIdr }) {
  const provider = new ethers.JsonRpcProvider(WARGA_MAINNET.rpcUrls.default.http[0], {
    name: WARGA_MAINNET.name,
    chainId: WARGA_MAINNET.id,
  });

  const buyer = new ethers.Wallet(buyerPrivateKey, provider);
  const operator = new ethers.Wallet(operatorPrivateKey, provider);

  const idr = new ethers.Contract(CONTRACTS.IDRToken, ABIS.IDRToken, buyer);
  const escrowAsBuyer = new ethers.Contract(CONTRACTS.MerchantEscrow, ABIS.MerchantEscrow, buyer);
  const escrowAsOperator = new ethers.Contract(CONTRACTS.MerchantEscrow, ABIS.MerchantEscrow, operator);

  const orderId = ethers.id(orderCode); // bytes32 deterministic hash
  const amountWei = parseWrg(amountIdr);

  // 1. Approve exact order amount (never unlimited approval)
  const approveTx = await idr.approve(CONTRACTS.MerchantEscrow, amountWei);
  await approveTx.wait(1);

  // 2. Buyer locks funds into MerchantEscrow
  const lockTx = await escrowAsBuyer.lock_order(orderId, merchantAddress, amountWei);
  await lockTx.wait(1);

  // 3. After delivery confirmation, escrow operator releases funds to merchant
  const releaseTx = await escrowAsOperator.release_escrow(orderId);
  const receipt = await releaseTx.wait(1);

  return { orderId, releaseTxHash: receipt.hash };
}
