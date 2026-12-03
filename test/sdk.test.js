import test from "node:test";
import assert from "node:assert/strict";
import {
  WARGA_MAINNET,
  WARGA_TESTNET,
  CONTRACTS,
  ABIS,
  WargaClient,
  formatWrg,
  parseWrg,
  isValidAddress,
} from "../src/index.js";

test("network constants match Warga Network L1 Mainnet (882026) and Testnet (2027)", () => {
  assert.equal(WARGA_MAINNET.id, 882026);
  assert.equal(WARGA_MAINNET.chainIdHex, "0xd756a");
  assert.equal(WARGA_MAINNET.nativeCurrency.symbol, "WRG");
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
  // Verify WargaCoin ABI has zero post-genesis mint() function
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

test("WargaClient handles JSON-RPC calls and rejects invalid addresses", async () => {
  const mockFetch = async (_url, opts) => {
    const body = JSON.parse(opts.body);
    const map = {
      eth_chainId: "0xd756a",
      eth_blockNumber: "0x1d1d2fd",
      eth_gasPrice: "0x3b9aca00",
      eth_getBalance: "0x4563918244f40000", // 5 WRG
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
  await assert.rejects(() => client.rpc("admin_nodeInfo"), /Method not implemented/);
});
