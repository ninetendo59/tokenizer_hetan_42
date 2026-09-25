# Tokenizer — Hetan42Coin (H42)

An ERC-20 compliant digital asset built and deployed on the Ethereum Sepolia Testnet for the 42 Web3 Tokenizer project.

---

## Deployment & Network Details

* **Token Name**: Hetan42Coin
* **Token Ticker / Symbol**: H42
* **Network**: Ethereum Sepolia Testnet
* **Chain ID**: 11155111
* **Token Standard**: ERC-20 (Burnable, Ownable)
* **Contract Address**: `YOUR_DEPLOYED_CONTRACT_ADDRESS`
* **Block Explorer (Etherscan)**: [View on Sepolia Etherscan](https://sepolia.etherscan.io/address/YOUR_DEPLOYED_CONTRACT_ADDRESS#code)

---

## Architectural & Technical Choices

### 1. Token Identity & Compliance
* The name **Hetan42Coin** and ticker **H42** adhere strictly to the project rule requiring the inclusion of **42** in the token name.
* The standard 18 decimal places (`decimals() = 18`) were selected to ensure standard compatibility with EVM-based wallets (such as MetaMask) and decentralized protocols.

### 2. Platform Selection: Ethereum Sepolia
The subject allows developers the freedom to choose any blockchain platform supporting smart contracts and token standards (e.g., ERC-20 for Ethereum or BEP-20 for BSC). While the subject preamble mentions BNB Chain, Ethereum Sepolia was chosen for the following reasons:
* **Zero-Cost Accessibility**: The official BNB Chain testnet faucet now requires a minimum balance of 0.002 BNB on Mainnet as anti-bot mitigation, conflicting with the project rule that real money must never be spent.
* **EVM Parity**: Ethereum and BSC share identical EVM execution models. An ERC-20 smart contract satisfies the exact same technical mechanisms as a BEP-20 contract while maintaining accessible testnet liquidity via Sepolia.
* **Developer Tooling**: Infura RPC infrastructure and Sepolia Etherscan allow seamless deployment, automated verification, and interactive UI inspection.

### 3. Smart Contract Architecture & Security
* **OpenZeppelin Contracts v5**: The contract inherits from OpenZeppelin’s audited implementations (`ERC20`, `ERC20Burnable`, `Ownable`) to protect against standard vulnerabilities like reentrancy and improper balance tracking.
* **Access Control (`Ownable`)**: The `mint()` function is secured with the `onlyOwner` modifier. Only the deployer address possesses minting rights, safeguarding the total supply against unauthorized inflation.
* **Supply Reduction (`ERC20Burnable`)**: Token holders possess native authority to burn (destroy) their own tokens or burn authorized tokens via `burnFrom`, enabling deflationary supply dynamics.

---

## Repository Structure

```text
.
├── .gitignore
├── README.md
├── code/
│   └── hetan42.sol
├── deployment/
│   ├── .env.example
│   ├── .gitignore
│   ├── deploy.js
│   ├── hardhat.config.js
│   └── package.json
└── documentation/
    └── documentation.md
```

---

## Setup & Verification Commands

From the `deployment/` directory:

1. **Install dependencies**:
```bash
npm install
```

2. **Configure environment variables**:
```bash
cp .env.example .env
# Edit .env with your ETH_PRIVATE_KEY, INFURA_RPC_SEPOLIA, and ETHERSCAN_API_KEY
```

3. **Compile the smart contract**:
```bash
npx hardhat compile
```

4. **Deploy to Ethereum Sepolia**:
```bash
npx hardhat run deploy.js --network sepolia
```

5. **Verify contract on Sepolia Etherscan**:
```bash
npx hardhat verify --network sepolia <DEPLOYED_CONTRACT_ADDRESS> 1000000
```
