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
}>;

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
  apiBaseUrl?: string;
  testnet?: boolean;
  timeoutMs?: number;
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

export declare class WargaClient {
  rpcUrl: string;
  apiBaseUrl: string;
  timeoutMs: number;
  constructor(options?: WargaClientOptions);
  rpc<T = unknown>(method: string, params?: unknown[]): Promise<T>;
  getChainId(): Promise<number>;
  getBlockNumber(): Promise<number>;
  getGasPrice(): Promise<bigint>;
  getBalance(address: string, blockTag?: string): Promise<BalanceResult>;
  lookupWallet(query: string): Promise<Record<string, unknown>>;
  getPqcStatus(): Promise<Record<string, unknown>>;
  getPqcPubKey(): Promise<Record<string, unknown>>;
  getPqcAttestation(): Promise<Record<string, unknown>>;
  verifyMLDSA65(message: string, signatureHex: string, publicKeyHex?: string | null): Promise<Record<string, unknown>>;
  scanTransaction(txPayload: Record<string, unknown>): Promise<Record<string, unknown>>;
}
