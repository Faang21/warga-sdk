import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import {
  WARGA_MAINNET,
  WARGA_TESTNET,
  CONTRACTS,
  ABIS,
  WargaCoinAbi,
  QuantumGuardVaultAbi,
  WargaClient,
  WargaRpcError,
  WargaEscrow,
  WargaPool,
  WargaKycBadge,
  WargaQuantumVault,
  formatWrg,
  parseWrg,
  isValidAddress,
  computeQuantumAnchor,
  scanTransactionLocal,
} from "../src/index.js";
import hardhatConfig from "../examples/hardhat/hardhat.config.js";
import {
  verifyWebhookSignature,
  signWebhookPayload,
} from "../examples/merchant-webhook/verify-webhook.js";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(import.meta.url);

test("browser compatibility guard: src/ contains ZERO Node.js fs/path/url imports", () => {
  for (const rel of ["src/index.js", "src/abis/index.js", "src/helpers.js"]) {
    const src = fs.readFileSync(path.join(ROOT, rel), "utf8");
    for (const forbidden of ["node:fs", "node:path", "node:url", "readFileSync", "from 'fs'", 'from "fs"']) {
      assert.equal(src.includes(forbidden), false, `Forbidden Node builtin "${forbidden}" found in ${rel}`);
    }
  }
  assert.ok(Array.isArray(WargaCoinAbi) && WargaCoinAbi.length > 10);
});

test("dual ESM + CommonJS parity: dist/index.cjs matches src/index.js exports", () => {
  const cjs = require(path.join(ROOT, "dist/index.cjs"));
  assert.equal(cjs.WARGA_MAINNET.id, WARGA_MAINNET.id);
  assert.equal(cjs.CONTRACTS.WargaCoin, CONTRACTS.WargaCoin);
  assert.equal(Object.keys(cjs.ABIS).length, 14);
  assert.equal(cjs.formatWrg(cjs.parseWrg("12.5")), "12.5");
  assert.equal(typeof cjs.WargaClient, "function");
  assert.equal(typeof cjs.WargaRpcError, "function");
  assert.equal(typeof cjs.WargaEscrow, "function");
  assert.equal(typeof cjs.WargaPool, "function");
  assert.equal(typeof cjs.WargaKycBadge, "function");
  assert.equal(typeof cjs.computeQuantumAnchor, "function");
});

test("network constants match Warga Network L1 Mainnet (882026) and Testnet (2027)", () => {
  assert.equal(WARGA_MAINNET.id, 882026);
  assert.equal(WARGA_MAINNET.chainIdHex, "0xd756a");
  assert.equal(WARGA_MAINNET.nativeCurrency.symbol, "WRG");
  assert.ok(WARGA_MAINNET.iconUrls.length >= 1);
  assert.equal(WARGA_TESTNET.id, 2027);
  assert.equal(WARGA_TESTNET.testnet, true);
});

test("all 22 deployed contract addresses and 14 Vyper 0.4.3 ABIs are valid", () => {
  const names = Object.keys(CONTRACTS);
  assert.equal(names.length, 22);
  const regionalSet = new Set(["USDCToken","MYRToken","THBToken","SGDToken","AUDToken","VNDToken","KHRToken","BNDToken","PHPToken"]);
  for (const name of names) {
    assert.equal(isValidAddress(CONTRACTS[name]), true, `Invalid address for ${name}`);
    const abiKey = regionalSet.has(name) ? "WargaRegionalToken" : name;
    assert.equal(Array.isArray(ABIS[abiKey]), true, `Missing ABI array for ${abiKey}`);
    assert.ok(ABIS[abiKey].length > 5, `ABI too small for ${abiKey}`);
  }
  const wrgFuncs = ABIS.WargaCoin.filter((e) => e.type === "function").map((e) => e.name);
  assert.equal(wrgFuncs.includes("mint"), false, "WargaCoin ABI must not expose mint()");
  assert.equal(wrgFuncs.includes("burn"), true, "WargaCoin ABI must expose burn()");
});

test("formatWrg and parseWrg maintain exact 18-decimal precision", () => {
  assert.equal(parseWrg("1"), 1000000000000000000n);
  assert.equal(parseWrg("5.25"), 5250000000000000000n);
  assert.equal(formatWrg(5250000000000000000n), "5.25");
  assert.equal(formatWrg("0xde0b6b3a7640000"), "1");
  assert.throws(() => parseWrg("-10"));
  assert.throws(() => parseWrg("1.0000000000000000001"));
});

test("WargaClient handles JSON-RPC calls, structured WargaRpcError, and invalid addresses", async () => {
  const mockFetch = async (_url, opts) => {
    const body = JSON.parse(opts.body);
    const map = {
      eth_chainId: "0xd756a",
      eth_blockNumber: "0x1d1d2fd",
      eth_gasPrice: "0x3b9aca00",
      eth_getBalance: "0x4563918244f40000",
    };
    if (!(body.method in map)) {
      return {
        ok: true,
        json: async () => ({ jsonrpc: "2.0", id: body.id, error: { code: -32601, message: "Method not implemented" } }),
      };
    }
    return {
      ok: true,
      json: async () => ({ jsonrpc: "2.0", id: body.id, result: map[body.method] }),
    };
  };

  const client = new WargaClient({ fetch: mockFetch });
  assert.equal(await client.getChainId(), 882026);
  assert.equal(await client.getBlockNumber(), 30528253);
  assert.equal(await client.getGasPrice(), 1000000000n);

  const bal = await client.getBalance(CONTRACTS.WargaCoin);
  assert.equal(bal.wrg, "5");

  await assert.rejects(() => client.getBalance("not-an-address"), /Invalid EVM address/);
  await assert.rejects(
    () => client.rpc("admin_nodeInfo"),
    (err) => err instanceof WargaRpcError && err.code === -32601 && err.method === "admin_nodeInfo"
  );
});

test("Uniswap TokenList (tokenlist/warga.tokenlist.json) matches all 13 live contracts & metadata", () => {
  const list = JSON.parse(fs.readFileSync(path.join(ROOT, "tokenlist/warga.tokenlist.json"), "utf8"));
  assert.equal(list.tokens.length, 13);
  const expectedMap = {
    WRG: CONTRACTS.WargaCoin,
    IDR: CONTRACTS.IDRToken,
    USDT: CONTRACTS.USDTToken,
    USDC: CONTRACTS.USDCToken,
    JPY: CONTRACTS.JPYToken,
    MYR: CONTRACTS.MYRToken,
    THB: CONTRACTS.THBToken,
    SGD: CONTRACTS.SGDToken,
    AUD: CONTRACTS.AUDToken,
    VND: CONTRACTS.VNDToken,
    KHR: CONTRACTS.KHRToken,
    BND: CONTRACTS.BNDToken,
    PHP: CONTRACTS.PHPToken,
  };
  for (const tok of list.tokens) {
    assert.equal(tok.chainId, 882026);
    assert.ok(tok.decimals === 18 || tok.decimals === 6, `Unexpected decimals for ${tok.symbol}`);
    assert.equal(tok.address.toLowerCase(), expectedMap[tok.symbol].toLowerCase());
    assert.ok(tok.logoURI.startsWith("https://warganetwork.org/"));
  }
});

test("OpenAPI 3.0.3 spec & Hardhat/Foundry configs contain verified endpoints", () => {
  const spec = fs.readFileSync(path.join(ROOT, "openapi/warga-public-api.yaml"), "utf8");
  assert.ok(spec.includes("openapi: 3.0.3"));
  for (const route of ["/rpc:", "/api/warganetwork/explorer/overview:", "/api/warganetwork/explorer/lookup:", "/api/pqc/status:", "/api/pqc/scan-tx:"]) {
    assert.ok(spec.includes(route), `Missing OpenAPI route ${route}`);
  }

  assert.equal(hardhatConfig.networks.wargaMainnet.chainId, 882026);
  assert.equal(hardhatConfig.networks.wargaMainnet.url, "https://warganetwork.org/rpc");

  const foundryToml = fs.readFileSync(path.join(ROOT, "examples/foundry/foundry.toml"), "utf8");
  assert.ok(foundryToml.includes('warga_mainnet = "https://warganetwork.org/rpc"'));
});

test("Merchant HMAC-SHA256 webhook verifier accepts valid signatures and rejects tampered payloads", () => {
  const secret = "test_merchant_webhook_secret_key";
  const payload = JSON.stringify({ order_id: "ORD-001", amount_idr: 50000, status: "PAID" });
  const sig = signWebhookPayload(payload, secret);

  assert.equal(verifyWebhookSignature(payload, sig, secret), true);
  assert.equal(verifyWebhookSignature(payload, `sha256=${sig}`, secret), true);
  assert.equal(verifyWebhookSignature(payload.replace("50000", "99999"), sig, secret), false);
  assert.equal(verifyWebhookSignature(payload, "deadbeef", secret), false);
});

test("browser-native WebCrypto computeQuantumAnchor & QuantumGuardVault ABI integrity", async () => {
  assert.ok(Array.isArray(QuantumGuardVaultAbi) && QuantumGuardVaultAbi.length >= 10);
  const funcs = QuantumGuardVaultAbi.filter((e) => e.type === "function").map((e) => e.name);
  assert.ok(funcs.includes("commit_withdrawal"));
  assert.ok(funcs.includes("reveal_and_execute"));
  assert.ok(funcs.includes("rotate_anchor"));

  const preimage = "0x" + "11".repeat(32);
  const anchor = await computeQuantumAnchor(preimage);
  assert.match(anchor, /^0x[0-9a-f]{64}$/);
  await assert.rejects(() => computeQuantumAnchor("too-short"), /at least 32 bytes/);
});

test("live Warga Network Mainnet RPC & NIST FIPS 204 ML-DSA-65 integration test (WARGA_LIVE_TEST=1)", { skip: process.env.WARGA_LIVE_TEST !== "1" }, async () => {
  const client = new WargaClient({ timeoutMs: 8000 });
  const chainId = await client.getChainId();
  assert.equal(chainId, 882026);

  const blockNumber = await client.getBlockNumber();
  assert.ok(blockNumber > 30_000_000, `Unexpected block height: ${blockNumber}`);

  const pqc = await client.getPqcStatus();
  assert.equal(pqc.success, true);

  const pk = await client.getPqcPubKey();
  assert.equal(pk.algorithm, "ML-DSA-65");
  assert.equal(pk.publicKeyBytes, 1952);

  const att = await client.getPqcAttestation();
  assert.equal(att.signatureBytes, 3309);
  assert.equal(att.verified_self, true);

  const vOk = await client.verifyMLDSA65(att.message, att.signatureHex, pk.publicKeyHex);
  assert.equal(vOk.valid, true);
  const vBad = await client.verifyMLDSA65(att.message + "TAMPERED", att.signatureHex, pk.publicKeyHex);
  assert.equal(vBad.valid, false);

  await assert.rejects(
    () => client.rpc("admin_nodeInfo"),
    (err) => err instanceof WargaRpcError && err.code === -32601
  );
});


test("WargaClient auto-retries transient HTTP 503 errors and executes batchRpc()", async () => {
  let attempts = 0;
  const flakyFetch = async (_url, opts) => {
    const body = JSON.parse(opts.body);
    if (body.method === "eth_chainId" && attempts < 2) {
      attempts++;
      return { ok: false, status: 503, json: async () => ({}) };
    }
    const resMap = { eth_chainId: "0xd756a", eth_blockNumber: "0x1d1d2fd", eth_gasPrice: "0x3b9aca00" };
    return { ok: true, status: 200, json: async () => ({ jsonrpc: "2.0", id: body.id, result: resMap[body.method] }) };
  };

  const client = new WargaClient({ fetch: flakyFetch, retries: 2, retryDelayMs: 5 });
  assert.equal(await client.getChainId(), 882026);
  assert.equal(attempts, 2);

  const [cid, blk, gas] = await client.batchRpc([
    { method: "eth_chainId" },
    { method: "eth_blockNumber" },
    { method: "eth_gasPrice" },
  ]);
  assert.equal(cid, "0xd756a");
  assert.equal(blk, "0x1d1d2fd");
  assert.equal(gas, "0x3b9aca00");
});

test("High-level wrappers (WargaEscrow, WargaPool, WargaKycBadge) & v2 ABI coverage", async () => {
  // Verify v2 hardened functions exist in ABIs
  const escFuncs = ABIS.MerchantEscrow.filter((e) => e.type === "function").map((e) => e.name);
  assert.ok(escFuncs.includes("claim_expired_order") && escFuncs.includes("open_dispute") && escFuncs.includes("resolve_dispute") && escFuncs.includes("propose_operator"));

  const idrFuncs = ABIS.IDRToken.filter((e) => e.type === "function").map((e) => e.name);
  assert.ok(idrFuncs.includes("set_daily_mint_limit") && idrFuncs.includes("propose_owner"));

  const poolFuncs = ABIS.WargaSwapV3Pool.filter((e) => e.type === "function").map((e) => e.name);
  assert.ok(poolFuncs.includes("toggle_pause") && poolFuncs.includes("recover_stray_token"));

  // Test WargaEscrow wrapper
  const escrow = new WargaEscrow({
    lock_order: async (id, m, amt) => ({ id, m, amt }),
    claim_expired_order: async (id) => ({ claimed: id }),
  });
  const locked = await escrow.lockOrder("0x11", CONTRACTS.WrgVault, 100n);
  assert.equal(locked.amt, 100n);
  assert.equal((await escrow.claimExpiredOrder("0x11")).claimed, "0x11");

  // Test WargaPool slippage calculation & quoteSwap
  assert.equal(WargaPool.computeMinOut(10000n, 50), 9950n);
  const pool = new WargaPool({ get_amount_out: async () => 10000n });
  const q = await pool.quoteSwap(CONTRACTS.WargaCoin, 100n, 100);
  assert.equal(q.amountOut, 10000n);
  assert.equal(q.minAmountOut, 9900n);

  // Test WargaKycBadge wrapper
  const badge = new WargaKycBadge({
    supportsInterface: async () => true,
    locked: async () => true,
    ownerOf: async () => CONTRACTS.WrgVault,
    tokenURI: async () => "ipfs://kyc-1",
  });
  const v = await badge.verifyBadge(1);
  assert.equal(v.isErc5192, true);
  assert.equal(v.isLocked, true);
});


test("WargaClient fails over cleanly to fallbackRpcUrls when primary RPC is down", async () => {
  const seenUrls = [];
  const failoverFetch = async (url, opts) => {
    seenUrls.push(url);
    if (url === "https://primary-down.invalid/rpc") {
      return { ok: false, status: 503, json: async () => ({}) };
    }
    const body = JSON.parse(opts.body);
    return { ok: true, status: 200, json: async () => ({ jsonrpc: "2.0", id: body.id, result: "0xd756a" }) };
  };

  const client = new WargaClient({
    rpcUrl: "https://primary-down.invalid/rpc",
    fallbackRpcUrls: ["https://backup-ok.invalid/rpc"],
    fetch: failoverFetch,
    retries: 0,
  });
  assert.equal(await client.getChainId(), 882026);
  assert.deepEqual(seenUrls, ["https://primary-down.invalid/rpc", "https://backup-ok.invalid/rpc"]);
});

test("Offline scanTransactionLocal validates schema strictly and detects drainers with zero backend calls", () => {
  assert.throws(() => scanTransactionLocal({ to: "bad-address", data: "0x" }), /Invalid transaction recipient/);
  assert.throws(() => scanTransactionLocal({ to: CONTRACTS.WargaCoin, data: "not-hex" }), /Invalid hex calldata/);

  const unlimitedApprove = "0x095ea7b3" + "0".repeat(24) + "11".repeat(20) + "f".repeat(64);
  const res1 = scanTransactionLocal({ to: CONTRACTS.WargaCoin, data: unlimitedApprove });
  assert.equal(res1.isSafe, false);
  assert.equal(res1.drainerDetected, true);
  assert.equal(res1.riskLevel, "HIGH");
  assert.equal(res1.source, "local-offline");

  const setApprovalTrue = "0xa22cb465" + "0".repeat(24) + "22".repeat(20) + "0".repeat(63) + "1";
  const res2 = scanTransactionLocal({ to: CONTRACTS.MerchantKYCBadgeNFT, data: setApprovalTrue });
  assert.equal(res2.riskLevel, "CRITICAL");
  assert.equal(res2.drainerDetected, true);

  const safeTransfer = scanTransactionLocal({ to: CONTRACTS.WargaCoin, data: "0x" });
  assert.equal(safeTransfer.isSafe, true);
  assert.equal(safeTransfer.riskLevel, "LOW");
});

test("WargaClient tx lifecycle helpers (estimateGas, sendRawTransaction, waitForTransaction) & ERC-20 LP ABI", async () => {
  const poolFuncs = ABIS.WargaSwapV3Pool.filter((e) => e.type === "function").map((e) => e.name);
  for (const fn of ["transfer", "approve", "transferFrom", "balanceOf", "totalSupply"]) {
    assert.ok(poolFuncs.includes(fn), `Missing standard ERC-20 LP function ${fn} on WargaSwapV3Pool`);
  }

  let polls = 0;
  const mockTxFetch = async (_url, opts) => {
    const body = JSON.parse(opts.body);
    if (body.method === "eth_estimateGas") return { ok: true, json: async () => ({ jsonrpc: "2.0", id: body.id, result: "0x5208" }) };
    if (body.method === "eth_sendRawTransaction") return { ok: true, json: async () => ({ jsonrpc: "2.0", id: body.id, result: "0x" + "ab".repeat(32) }) };
    if (body.method === "eth_getTransactionReceipt") {
      polls++;
      return { ok: true, json: async () => ({ jsonrpc: "2.0", id: body.id, result: polls >= 2 ? { status: "0x1", blockNumber: "0x1d1d2fd" } : null }) };
    }
    return { ok: true, json: async () => ({ jsonrpc: "2.0", id: body.id, result: "0x1" }) };
  };

  const client = new WargaClient({ fetch: mockTxFetch, fallbackRpcUrls: [] });
  assert.equal(await client.estimateGas({ to: CONTRACTS.WargaCoin }), 21000n);
  const hash = await client.sendRawTransaction("0xdeadbeef");
  const receipt = await client.waitForTransaction(hash, { timeoutMs: 2000, pollMs: 10 });
  assert.equal(receipt.status, "0x1");
  assert.equal(polls, 2);
});

test("WargaQuantumVault helper & v2.0.0-rc2 anti-frontrun rotate_anchor + 2-step owner ABI coverage", async () => {
  const qFuncs = ABIS.QuantumGuardVault.filter((e) => e.type === "function").map((e) => e.name);
  for (const fn of ["compute_commit_hash", "compute_rotate_commit_hash", "commit_withdrawal", "reveal_and_execute", "rotate_anchor", "propose_owner", "accept_owner", "toggle_pause"]) {
    assert.ok(qFuncs.includes(fn), `Missing QuantumGuardVault v2.0.0-rc2 function ${fn}`);
  }
  const qEvents = ABIS.QuantumGuardVault.filter((e) => e.type === "event").map((e) => e.name);
  assert.ok(qEvents.includes("VaultPauseToggled") && qEvents.includes("OwnerProposed") && qEvents.includes("OwnerTransferred"));

  const qv = new WargaQuantumVault({
    owner: async () => CONTRACTS.WrgVault,
    pending_owner: async () => "0x0000000000000000000000000000000000000000",
    current_pq_anchor: async () => "0x" + "aa".repeat(32),
    min_commit_blocks: async () => 2n,
    nonce: async () => 1n,
    paused: async () => false,
    compute_rotate_commit_hash: async () => "0x" + "bb".repeat(32),
    commit_withdrawal: async (h) => ({ committed: h }),
    rotate_anchor: async (_s, next) => ({ rotatedTo: next }),
  });
  const st = await qv.getState();
  assert.equal(st.minCommitBlocks, 2n);
  assert.equal(st.nonce, 1n);
  const rc = await qv.computeRotateCommitHash("0x1234", "0x" + "cc".repeat(32), CONTRACTS.WrgVault, 1n);
  assert.equal(rc, "0x" + "bb".repeat(32));
  assert.equal((await qv.commitWithdrawal(rc)).committed, rc);
  assert.equal((await qv.rotateAnchor("0x1234", "0x" + "cc".repeat(32))).rotatedTo, "0x" + "cc".repeat(32));

  // Verify CJS bundle also exports WargaQuantumVault
  const require = createRequire(import.meta.url);
  const cjs = require("../dist/index.cjs");
  assert.equal(typeof cjs.WargaQuantumVault, "function");
});

test("v1.5.0: All 14 Vyper 0.4.3 ABIs, MultiCurrencyVault, BridgeVault, Registry, RegionalToken & 13-token TokenList", async () => {
  const {
    WargaMultiCurrencyVault,
    WargaBridgeVault,
    WargaTokenRegistry,
    WargaRegionalToken,
  } = await import("../src/index.js");

  assert.equal(Object.keys(ABIS).length, 14);
  for (const name of ["WargaMultiCurrencyVault", "WargaBridgeVault", "WargaRegionalToken", "WargaTokenRegistry"]) {
    assert.ok(Array.isArray(ABIS[name]) && ABIS[name].length > 5, `Missing ABI for ${name}`);
  }
  assert.equal(CONTRACTS.WargaMultiCurrencyVault, "0xf5ae069f0ca51cab83ef4a57769f90164e206e65");
  assert.equal(CONTRACTS.WargaBridgeVault, "0xa0612232b5afdc09315b5a20394e38586c78bed6");
  assert.equal(CONTRACTS.WargaTokenRegistry, "0x4d272b4ae298ce31bed33a1f821e5250322b38dd");
  assert.equal(CONTRACTS.MYRToken, "0x485fcbabe014fbb9b0b05942d8121d3d08cef15a");

  const mv = new WargaMultiCurrencyVault({
    quote_swap: async () => [415000000000000000000n, 1250000000000000000n, 200000000000000000n],
  });
  const q = await mv.quoteSwap(CONTRACTS.USDCToken, CONTRACTS.MYRToken, 100_000000n);
  assert.equal(q.netOut, 415000000000000000000n);

  const bv = new WargaBridgeVault({
    processed_deposits: async () => true,
  });
  assert.equal(await bv.isDepositProcessed("0x" + "11".repeat(32)), true);

  const reg = new WargaTokenRegistry({
    token_count: async () => 13n,
  });
  assert.equal(await reg.getTokenCount(), 13n);

  const rt = new WargaRegionalToken({
    name: async () => "Warga Ringgit Malaysia",
    symbol: async () => "MYR",
    country_code: async () => "MY",
    logo_uri: async () => "https://warganetwork.org/assets/tokens/myr.png",
    flag_uri: async () => "https://warganetwork.org/assets/tokens/myr.png",
    token_uri: async () => '{"symbol":"MYR"}',
  });
  const md = await rt.getMetadata();
  assert.equal(md.symbol, "MYR");

  const require = createRequire(import.meta.url);
  const cjs = require("../dist/index.cjs");
  assert.equal(typeof cjs.WargaMultiCurrencyVault, "function");
  assert.equal(typeof cjs.WargaBridgeVault, "function");
  assert.equal(typeof cjs.WargaTokenRegistry, "function");
  assert.equal(typeof cjs.WargaRegionalToken, "function");
});

test("v1.5.2: Pinned getTokenList integrity verification, offline fallback & multi-network registry", async () => {
  const {
    ARBITRUM_ONE,
    ARBITRUM_SEPOLIA,
    WARGA_NETWORKS,
    CONTRACTS_BY_CHAIN,
    VERIFIED_TOKEN_LIST,
    validateTokenList,
  } = await import("../src/index.js");

  assert.equal(ARBITRUM_ONE.id, 42161);
  assert.equal(ARBITRUM_SEPOLIA.id, 421614);
  assert.equal(WARGA_NETWORKS[882026].id, 882026);
  assert.equal(CONTRACTS_BY_CHAIN[42161].pendingDeployment, true);
  assert.equal(VERIFIED_TOKEN_LIST.tokens.length, 13);
  assert.equal(validateTokenList(VERIFIED_TOKEN_LIST).tokens.length, 13);

  // Spoofed USDT address from compromised API MUST be rejected!
  const spoofedClient = new WargaClient({
    fetch: async () => ({
      ok: true,
      json: async () => ({
        tokens: [{ chainId: 882026, symbol: "USDT", address: "0x000000000000000000000000000000000000dead" }],
      }),
    }),
  });
  await assert.rejects(
    () => spoofedClient.getTokenList(),
    (err) => err instanceof WargaRpcError && err.code === "TOKENLIST_TAMPERED"
  );

  // Offline / HTTP 503 fallback gracefully returns VERIFIED_TOKEN_LIST
  const offlineClient = new WargaClient({
    fetch: async () => ({ ok: false, status: 503, json: async () => ({}) }),
  });
  const fallbackList = await offlineClient.getTokenList();
  assert.equal(fallbackList.tokens.length, 13);
  assert.equal((await offlineClient.getTokenList({ localOnly: true })).tokens[0].symbol, "WRG");

  // Expanded anti-drainer coverage: increaseAllowance max uint256, Permit2 unlimited approve, unlimited permit
  const incDrain = scanTransactionLocal({
    to: CONTRACTS.IDRToken,
    data: "0x39509351" + "0".repeat(24) + "11".repeat(20) + "f".repeat(64),
  });
  assert.equal(incDrain.drainerDetected, true);
  assert.equal(incDrain.riskLevel, "HIGH");

  const permit2Max = scanTransactionLocal({
    to: CONTRACTS.USDCToken,
    data: "0x87517c45" + "0".repeat(24) + "22".repeat(20) + "0".repeat(24) + "33".repeat(20) + "0".repeat(24) + "f".repeat(40) + "0".repeat(64),
  });
  assert.equal(permit2Max.drainerDetected, true);
  assert.equal(permit2Max.riskLevel, "HIGH");

  const permitMax = scanTransactionLocal({
    to: CONTRACTS.USDCToken,
    data: "0xd5054bfd" + "0".repeat(64) + "0".repeat(64) + "f".repeat(64),
  });
  assert.equal(permitMax.drainerDetected, true);
  assert.equal(permitMax.riskLevel, "HIGH");

  // Verify CJS parity for new v1.5.2 exports
  const cjs = require("../dist/index.cjs");
  assert.equal(cjs.ARBITRUM_ONE.id, 42161);
  assert.equal(cjs.VERIFIED_TOKEN_LIST.tokens.length, 13);
  assert.equal(typeof cjs.validateTokenList, "function");
});
