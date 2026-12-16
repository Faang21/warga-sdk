export interface WargaChainConfig {
  readonly id: number;
  readonly chainIdHex: string;
  readonly name: string;
  readonly network: string;
  readonly nativeCurrency: {
    readonly name: string;
    readonly symbol: string;
    readonly decimals: number;
  };
  readonly rpcUrls: {
    readonly default: { readonly http: readonly string[] };
    readonly public: { readonly http: readonly string[] };
  };
  readonly blockExplorers: {
    readonly default: { readonly name: string; readonly url: string };
  };
  readonly iconUrls?: readonly string[];
  readonly testnet?: boolean;
}

export type AbiEntry = Readonly<Record<string, unknown>>;

export declare const WARGA_MAINNET: WargaChainConfig;
export declare const WARGA_TESTNET: WargaChainConfig;
export declare const BSC_MAINNET: WargaChainConfig;
export declare const BSC_TESTNET: WargaChainConfig;
export declare const ARBITRUM_ONE: WargaChainConfig;
export declare const ARBITRUM_SEPOLIA: WargaChainConfig;
export declare const WARGA_NETWORKS: Readonly<Record<number, WargaChainConfig>>;
export declare const VERIFIED_TOKEN_LIST: Readonly<Record<string, unknown>>;

export declare const CONTRACTS: Readonly<{
  WargaCoin: string;
  WrgVault: string;
  MerchantEscrow: string;
  ValidatorRegistry: string;
  MerchantKYCBadgeNFT: string;
  IDRToken: string;
  USDTToken: string;
  JPYToken: string;
  WargaSwapV3Pool: string;
  QuantumGuardVault: string;
  WargaMultiCurrencyVault: string;
  WargaBridgeVault: string;
  WargaTokenRegistry: string;
  USDCToken: string;
  MYRToken: string;
  THBToken: string;
  SGDToken: string;
  AUDToken: string;
  VNDToken: string;
  KHRToken: string;
  BNDToken: string;
  PHPToken: string;
}>;
export declare const CONTRACTS_BY_CHAIN: Readonly<Record<number, Readonly<Record<string, unknown>>>>;

export declare const WargaCoinAbi: readonly AbiEntry[];
export declare const WrgVaultAbi: readonly AbiEntry[];
export declare const MerchantEscrowAbi: readonly AbiEntry[];
export declare const ValidatorRegistryAbi: readonly AbiEntry[];
export declare const MerchantKYCBadgeNFTAbi: readonly AbiEntry[];
export declare const IDRTokenAbi: readonly AbiEntry[];
export declare const USDTTokenAbi: readonly AbiEntry[];
export declare const JPYTokenAbi: readonly AbiEntry[];
export declare const WargaSwapV3PoolAbi: readonly AbiEntry[];
export declare const QuantumGuardVaultAbi: readonly AbiEntry[];

export declare const ABIS: Readonly<
  Record<keyof typeof CONTRACTS | "QuantumGuardVault", readonly AbiEntry[]>
>;

export declare class WargaRpcError extends Error {
  code: number | string | null;
  method: string | null;
  status: number | null;
  constructor(message: string, opts?: { code?: number | string | null; method?: string | null; status?: number | null });
}

export interface WargaClientOptions {
  rpcUrl?: string;
  fallbackRpcUrls?: string[];
  apiBaseUrl?: string;
  chainId?: number;
  testnet?: boolean;
  timeoutMs?: number;
  retries?: number;
  retryDelayMs?: number;
  fetch?: typeof globalThis.fetch;
}

export interface BalanceResult {
  address: string;
  wei: bigint;
  wrg: string;
}

export declare function formatWrg(wei: bigint | string | number, maxDecimals?: number): string;
export declare function parseWrg(amount: string | number): bigint;
export declare function isValidAddress(address: string): boolean;
export declare function computeQuantumAnchor(secretPreimage: string | Uint8Array): Promise<string>;
export declare function scanTransactionLocal(tx: { to?: string; data?: string; input?: string; origin?: string; domain?: string }): {
  isSafe: boolean;
  riskLevel: "LOW" | "MEDIUM" | "HIGH" | "CRITICAL";
  drainerDetected: boolean;
  reasons: string[];
  source: "local-offline";
};

export declare class WargaClient {
  rpcUrl: string;
  fallbackRpcUrls: string[];
  apiBaseUrl: string;
  timeoutMs: number;
  retries: number;
  retryDelayMs: number;
  constructor(options?: WargaClientOptions);
  rpc<T = unknown>(method: string, params?: unknown[]): Promise<T>;
  batchRpc(calls: ReadonlyArray<{ method: string; params?: unknown[] }>): Promise<unknown[]>;
  getChainId(): Promise<number>;
  getBlockNumber(): Promise<number>;
  getGasPrice(): Promise<bigint>;
  getBalance(address: string, blockTag?: string): Promise<BalanceResult>;
  getTransactionCount(address: string, blockTag?: string): Promise<number>;
  estimateGas(txObject: Record<string, unknown>): Promise<bigint>;
  sendRawTransaction(signedTxHex: string): Promise<string>;
  getTransactionReceipt(txHash: string): Promise<Record<string, unknown> | null>;
  waitForTransaction(txHash: string, opts?: { timeoutMs?: number; pollMs?: number }): Promise<Record<string, unknown>>;
  getLogs(filter?: Record<string, unknown>): Promise<unknown[]>;
  pollLogs(filter: Record<string, unknown>, onLogs: (logs: unknown[]) => void, opts?: { intervalMs?: number }): () => void;
  lookupWallet(query: string): Promise<Record<string, unknown>>;
  getPqcStatus(): Promise<Record<string, unknown>>;
  getPqcPubKey(): Promise<Record<string, unknown>>;
  getPqcAttestation(): Promise<Record<string, unknown>>;
  verifyMLDSA65(message: string, signatureHex: string, publicKeyHex?: string | null): Promise<Record<string, unknown>>;
  scanTransaction(txPayload: Record<string, unknown>, opts?: { localOnly?: boolean }): Promise<Record<string, unknown>>;
  getLiveOracleRates(): Promise<Record<string, unknown>>;
  getTokenList(opts?: { localOnly?: boolean; fallbackOffline?: boolean; strictVerify?: boolean }): Promise<Record<string, unknown>>;
}

export declare function validateTokenList<T extends Record<string, unknown>>(tokenList: T): T;

export declare class WargaEscrow {
  contract: any;
  constructor(contract: any);
  static create(ethersContractCtor: any, signerOrProvider: any, address?: string): WargaEscrow;
  lockOrder(orderId: string, merchant: string, amountWei: bigint): Promise<any>;
  lockOrderWithTimeout(orderId: string, merchant: string, amountWei: bigint, timeoutSeconds: number): Promise<any>;
  openDispute(orderId: string, reason: string): Promise<any>;
  releaseEscrow(orderId: string): Promise<any>;
  refundEscrow(orderId: string, reason: string): Promise<any>;
  claimExpiredOrder(orderId: string): Promise<any>;
  resolveDispute(orderId: string, releaseToMerchant: boolean, resolutionNote: string): Promise<any>;
  getOrder(orderId: string): Promise<any>;
}

export declare class WargaPool {
  contract: any;
  constructor(contract: any);
  static create(ethersContractCtor: any, signerOrProvider: any, address?: string): WargaPool;
  static computeMinOut(quotedOutWei: bigint | string | number, slippageBps?: number): bigint;
  getReserves(): Promise<[bigint, bigint]>;
  quoteSwap(tokenIn: string, amountInWei: bigint, slippageBps?: number): Promise<{ amountOut: bigint; minAmountOut: bigint }>;
  swap(tokenIn: string, amountInWei: bigint, minAmountOutWei: bigint, recipient: string): Promise<any>;
  addLiquidity(amount0Desired: bigint, amount1Desired: bigint, amount0Min: bigint, amount1Min: bigint, recipient: string): Promise<any>;
  removeLiquidity(liquidityWei: bigint, amount0Min: bigint, amount1Min: bigint, recipient: string): Promise<any>;
  getLpBalance(account: string): Promise<bigint>;
}

export declare class WargaKycBadge {
  contract: any;
  constructor(contract: any);
  static create(ethersContractCtor: any, signerOrProvider: any, address?: string): WargaKycBadge;
  verifyBadge(tokenId: bigint | number): Promise<{ isErc5192: boolean; isLocked: boolean; owner: string; uri: string }>;
  mintBadge(recipient: string, storeId: string, storeName: string, kycHash: string, metadataUri: string): Promise<any>;
  revokeBadge(tokenId: bigint | number): Promise<any>;
}

export declare class WargaQuantumVault {
  contract: any;
  constructor(contract: any);
  static create(ethersContractCtor: any, signerOrProvider: any, address: string): WargaQuantumVault;
  getState(): Promise<{
    owner: string;
    pendingOwner: string;
    currentAnchor: string;
    minCommitBlocks: bigint;
    nonce: bigint;
    paused: boolean;
  }>;
  computeCommitHash(
    secretPreimage: Uint8Array | string,
    nextPqAnchor: string,
    recipient: string,
    token: string,
    amountWei: bigint,
    committer: string,
    vaultNonce: bigint | number
  ): Promise<string>;
  computeRotateCommitHash(
    secretPreimage: Uint8Array | string,
    nextPqAnchor: string,
    committer: string,
    vaultNonce: bigint | number
  ): Promise<string>;
  commitWithdrawal(commitHash: string): Promise<any>;
  revealAndExecute(
    secretPreimage: Uint8Array | string,
    nextPqAnchor: string,
    recipient: string,
    token: string,
    amountWei: bigint
  ): Promise<any>;
  rotateAnchor(secretPreimage: Uint8Array | string, nextPqAnchor: string): Promise<any>;
}

export declare class WargaMultiCurrencyVault {
  contract: any;
  constructor(contract: any);
  static create(ethersContractCtor: any, signerOrProvider: any, address?: string): WargaMultiCurrencyVault;
  quoteSwap(tokenIn: string, tokenOut: string, amountInWei: bigint): Promise<{ netOut: bigint; feeTotal: bigint; burnAmount: bigint }>;
  swapExactIn(tokenIn: string, tokenOut: string, amountInWei: bigint, minAmountOutWei: bigint, recipient: string, deadline: bigint | number): Promise<any>;
  commitQuantumSwap(commitmentBytes32: string): Promise<any>;
  revealAndSwap(recipient: string, tokenIn: string, tokenOut: string, amountInWei: bigint, minAmountOutWei: bigint, deadline: bigint | number, saltBytes32: string): Promise<any>;
}

export declare class WargaBridgeVault {
  contract: any;
  constructor(contract: any);
  static create(ethersContractCtor: any, signerOrProvider: any, address?: string): WargaBridgeVault;
  lockForBridge(token: string, amountWei: bigint, targetChainId: bigint | number, recipient: string): Promise<any>;
  releaseFromBridge(depositId: string, token: string, recipient: string, amountWei: bigint, sourceChainId: bigint | number, pqcAttestationHash: string): Promise<any>;
  isDepositProcessed(depositId: string): Promise<boolean>;
}

export declare class WargaTokenRegistry {
  contract: any;
  constructor(contract: any);
  static create(ethersContractCtor: any, signerOrProvider: any, address?: string): WargaTokenRegistry;
  getTokenBySymbol(symbol: string): Promise<any>;
  getTokenCount(): Promise<bigint>;
}

export declare class WargaRegionalToken {
  contract: any;
  constructor(contract: any);
  static create(ethersContractCtor: any, signerOrProvider: any, address: string): WargaRegionalToken;
  getMetadata(): Promise<{ name: string; symbol: string; countryCode: string; logoUri: string; flagUri: string; tokenUri: string }>;
}
