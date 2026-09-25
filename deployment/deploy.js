const hre = require("hardhat");

async function main() {
  const initialSupply = 1000000; // Mints 1,000,000 Hetan42Coin (H42)

  console.log("Deploying Hetan42Coin to Ethereum Sepolia...");

  // "Hetan42Coin" matches the name declared in 'contract Hetan42Coin' inside your .sol file
  const Hetan42Coin = await hre.ethers.getContractFactory("Hetan42Coin");
  const token = await Hetan42Coin.deploy(initialSupply);

  await token.waitForDeployment();
  const address = await token.getAddress();

  console.log("--------------------------------------------------");
  console.log(`Success! Hetan42Coin deployed to: ${address}`);
  console.log(`View on Sepolia Etherscan: https://sepolia.etherscan.io/address/${address}`);
  console.log("--------------------------------------------------");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});