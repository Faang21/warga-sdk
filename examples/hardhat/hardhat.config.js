/**
 * Sample Hardhat configuration for Warga Network L1 (Chain ID 882026),
 * Warga Network Testnet (Chain ID 2027), and Arbitrum One (Chain ID 42161).
 *
 * Set DEPLOYER_PRIVATE_KEY in your local .env (NEVER commit real private keys).
 */
export default {
  networks: {
    wargaMainnet: {
      url: "https://warganetwork.org/rpc",
      chainId: 882026,
      accounts: process.env.DEPLOYER_PRIVATE_KEY ? [process.env.DEPLOYER_PRIVATE_KEY] : [],
      gasPrice: 1000000000, // 1 Gwei
    },
    wargaTestnet: {
      url: "https://warganetwork.org/rpc/testnet",
      chainId: 2027,
      accounts: process.env.DEPLOYER_PRIVATE_KEY ? [process.env.DEPLOYER_PRIVATE_KEY] : [],
    },
    arbitrumOne: {
      url: process.env.ARBITRUM_RPC_URL || "https://arb1.arbitrum.io/rpc",
      chainId: 42161,
      accounts: process.env.DEPLOYER_PRIVATE_KEY ? [process.env.DEPLOYER_PRIVATE_KEY] : [],
    },
  },
  etherscan: {
    apiKey: {
      wargaMainnet: "warga-public",
    },
    customChains: [
      {
        network: "wargaMainnet",
        chainId: 882026,
        urls: {
          apiURL: "https://warganetwork.org/api/warganetwork/explorer",
          browserURL: "https://warganetwork.org/explorer",
        },
      },
    ],
  },
};
