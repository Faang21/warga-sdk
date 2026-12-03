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
  formatWrg,
  parseWrg,
  isValidAddress,
  computeQuantumAnchor,
} from "../src/index.js";
import hardhatConfig from "../examples/hardhat/hardhat.config.js";
import {
  verifyWebhookSignature,
  signWebhookPayload,
} from "../examples/merchant-webhook/verify-webhook.js";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const require = createRequire(import.meta.url);

test("browser compatibility guard: src/ contains ZERO Node.js fs/path/url imports", () => {
  const indexSrc = fs.readFileSync(path.join(ROOT, "src/index.js"), "utf8");
  const abiSrc = fs.readFileSync(path.join(ROOT, "src/abis/index.js"), "utf8");
  for (const forbidden of ["node:fs", "node:path", "node:url", "readFileSync", "from 'fs'", 'from "fs"']) {
    assert.equal(indexSrc.includes(forbidden), false, `Forbidden Node builtin "${forbidden}" found in src/index.js`);
    assert.equal(abiSrc.includes(forbidden), false, `Forbidden Node builtin "${forbidden}" found in src/abis/index.js`);
  }
  assert.ok(Array.isArray(WargaCoinAbi) && WargaCoinAbi.length > 10);
});

test("dual ESM + CommonJS parity: dist/index.cjs matches src/index.js exports", () => {
  const cjs = require(path.join(ROOT, "dist/index.cjs"));
  assert.equal(cjs.WARGA_MAINNET.id, WARGA_MAINNET.id);
  assert.equal(cjs.CONTRACTS.WargaCoin, CONTRACTS.WargaCoin);
  assert.equal(Object.keys(cjs.ABIS).length, 10);
  assert.equal(cjs.formatWrg(cjs.parseWrg("12.5")), "12.5");
  assert.equal(typeof cjs.WargaClient, "function");
  assert.equal(typeof cjs.WargaRpcError, "function");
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

test("all 9 deployed contract addresses and Vyper 0.4.3 ABIs are valid", () => {
  const names = Object.keys(CONTRACTS);
  assert.equal(names.length, 9);
  for (const name of names) {
    assert.equal(isValidAddress(CONTRACTS[name]), true, `Invalid address for ${name}`);
    assert.equal(Array.isArray(ABIS[name]), true, `Missing ABI array for ${name}`);
    assert.ok(ABIS[name].length > 5, `ABI too small for ${name}`);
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

test("Uniswap TokenList (tokenlist/warga.tokenlist.json) matches live contracts & 18 decimals", () => {
  const list = JSON.parse(fs.readFileSync(path.join(ROOT, "tokenlist/warga.tokenlist.json"), "utf8"));
  assert.equal(list.tokens.length, 4);
  const expectedMap = {
    WRG: CONTRACTS.WargaCoin,
    IDR: CONTRACTS.IDRToken,
    USDT: CONTRACTS.USDTToken,
    JPY: CONTRACTS.JPYToken,
  };
  for (const tok of list.tokens) {
    assert.equal(tok.chainId, 882026);
    assert.equal(tok.decimals, 18);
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
