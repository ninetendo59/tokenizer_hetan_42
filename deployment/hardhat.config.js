const path = require("path");
const fs = require("fs");

// Ensure root has access to node_modules when root is configured as "../"
const rootModules = path.resolve(__dirname, "../node_modules");
const localModules = path.resolve(__dirname, "node_modules");
if (!fs.existsSync(rootModules) && fs.existsSync(localModules)) {
  try {
    fs.symlinkSync("deployment/node_modules", rootModules, "junction");
  } catch (e) {}
}

require("@nomicfoundation/hardhat-toolbox");
require("dotenv").config({ path: path.resolve(__dirname, ".env") });


module.exports = {
  solidity: "0.8.20",
  networks: {
    sepolia: {
      url: process.env.INFURA_RPC_SEPOLIA || "",
      accounts: process.env.ETH_PRIVATE_KEY ? [process.env.ETH_PRIVATE_KEY] : [],
      chainId: 11155111,
    },
  },
  etherscan: {
    apiKey: process.env.ETHERSCAN_API_KEY || "",
  },
  paths: {
    root: "../",
    sources: "./code",
    cache: "./deployment/cache",
    artifacts: "./deployment/artifacts",
  },
};