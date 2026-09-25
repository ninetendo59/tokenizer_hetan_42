# Hetan42Coin (H42) — Technical Whitepaper & User Manual

## 1. Project Overview & Token Concept

**Hetan42Coin (`H42`)** is an ERC-20 digital asset deployed on the Ethereum Sepolia Testnet, developed to fulfill the requirements of the 42 School Web3 Tokenizer project. The token is architected as an educational and micro-utility token designed for peer-to-peer developer reward systems, hackathon governance experiments, and automated campus utility distribution.

### Primary Use Cases
* **Peer-to-Peer Educational Bounties**: Facilitates micro-transfers between students for peer-review assistance, technical collaboration, and open-source contributions.
* **Campus Event Access**: Acts as a verifiable credential token for access to student workshops and coding competitions.
* **Elastic Supply Testing**: Allows authorized administrators to test inflation handling through controlled minting while enabling individual users to voluntarily burn supply to model deflationary tokenomics.

---

## 2. Token Specifications & Parameters

| Parameter | Value | Description |
| :--- | :--- | :--- |
| **Token Full Name** | `Hetan42Coin` | Mandatory identification constraint including "42" |
| **Ticker Symbol** | `H42` | Registered on-chain token abbreviation |
| **Blockchain Network** | Ethereum Sepolia | EVM-compatible testnet ensuring zero-cost deployment |
| **Chain ID** | `11155111` | Network identifier for wallet routing |
| **Standard** | ERC-20 | Implements EIP-20 via OpenZeppelin libraries |
| **Decimals** | `18` | Standard Ethereum divisibility ($10^{18}$ base units per whole token) |
| **Initial Supply** | `1,000,000 H42` | $1,000,000 \times 10^{18}$ base units minted to deployer upon launch |
| **Access Control** | OpenZeppelin `Ownable` | Restricts privileged mint operations to deployer |

---

## 3. Smart Contract Architecture & Security Model

The contract is implemented in Solidity `^0.8.20` and inherits from modular, audited OpenZeppelin v5.x contracts:

```text
                    +-------------------+
                    |  OpenZeppelin     |
                    |  ERC20            |
                    +---------+---------+
                            |
            +------------------+------------------+
            |                                     |
+-----------v-----------+             +-----------v-----------+
|  OpenZeppelin         |             |  OpenZeppelin         |
|  ERC20Burnable        |             |  Ownable              |
+-----------+-----------+             +-----------+-----------+
            |                                     |
            +------------------+------------------+
                            |
                    +---------v---------+
                    |   Hetan42Coin     |
                    +-------------------+
```

### Security & Privilege Architecture

* **Supply Integrity via `onlyOwner`**: Arbitrary third-party accounts are strictly barred from minting new tokens. Only the designated deployer wallet can call `mint(address to, uint256 amount)`, preventing malicious balance inflation.
* **Deflationary Primitives via `ERC20Burnable`**: Standard holders can execute `burn(amount)` or `burnFrom(account, amount)` to permanently eliminate tokens from their wallet, automatically decrementing the global `totalSupply` counter.
* **Safe Arithmetic**: Built on Solidity `^0.8.20`, all calculations include native overflow and underflow protection, halting operations if arithmetic constraints are violated.

---

## 4. Contract API Reference

### Read-Only Functions (Inspection)

* `name() -> string`: Returns `"Hetan42Coin"`.
* `symbol() -> string`: Returns `"H42"`.
* `decimals() -> uint8`: Returns `18`.
* `totalSupply() -> uint256`: Returns circulating units in wei ($10^{18}$).
* `balanceOf(address account) -> uint256`: Returns the token balance of `account`.
* `owner() -> address`: Returns the administrative address authorized to mint.
* `allowance(address owner, address spender) -> uint256`: Returns approved spending quota.

### State-Modifying Functions (Transactions)

* `transfer(address to, uint256 amount) -> bool`: Transfers `amount` units from caller to `to`.
* `approve(address spender, uint256 amount) -> bool`: Authorizes `spender` to withdraw `amount` units from caller.
* `transferFrom(address from, address to, uint256 amount) -> bool`: Moves `amount` using an active allowance.
* `mint(address to, uint256 amount)`: Restricted by `onlyOwner`. Mints `amount` base units directly to `to`.
* `burn(uint256 amount)`: Destroys `amount` base units from caller, permanently reducing `totalSupply`.
* `burnFrom(address account, uint256 amount)`: Destroys authorized tokens from `account` using caller's allowance.

---

## 5. End-User Guide: Wallet Configuration & Usage

### 5.1 Connecting MetaMask to Ethereum Sepolia

1. Open the **MetaMask** browser extension.
2. Open the network selection menu (top left) and ensure **Sepolia** is chosen.
3. If Sepolia is hidden, go to **Settings** $\rightarrow$ **Advanced** $\rightarrow$ toggle **Show test networks** to **ON**.

### 5.2 Importing Hetan42Coin

1. Ensure MetaMask is connected to **Sepolia**.
2. Navigate to the **Tokens** tab and click **Import tokens** at the bottom.
3. In the **Token contract address** field, paste your deployed contract address.
4. The symbol (`H42`) and decimals (`18`) will resolve automatically.
5. Click **Next**, then **Import**. Your balance will display immediately.

### 5.3 Sending Tokens

1. Click **Send** in MetaMask.
2. Input the destination address.
3. Select `H42` from the asset dropdown and input the desired token amount.
4. Review the estimated gas fee (paid in Sepolia ETH) and confirm the transaction.

---

## 6. Peer-Evaluation Demonstration Guide

The subject requires demonstrating functional token mechanics, access control, and ownership security during the evaluation. Perform these three minimal verification scenarios:

### Test Scenario A: Standard Transfer Execution

1. Open MetaMask on the primary account containing the initial supply (`1,000,000 H42`).
2. Transfer `500 H42` to a secondary test address.
3. Confirm the transaction and verify that:
   * The transaction shows as confirmed on [Sepolia Etherscan](https://sepolia.etherscan.io).
   * The sender wallet reflects `999,500 H42`.
   * The recipient wallet reflects `500 H42`.

### Test Scenario B: Privilege Boundary Verification (`onlyOwner`)

1. Navigate to your verified contract on [Sepolia Etherscan](https://sepolia.etherscan.io).
2. Click **Contract** $\rightarrow$ **Write Contract** $\rightarrow$ **Connect to Web3**.
3. Connect the **Deployer (Owner)** account.
4. Execute `mint(deployer_address, 100000000000000000000)` ($100 \times 10^{18}$ base units).
   * Confirm that the transaction succeeds and total supply increments.
5. Disconnect the owner account and connect a **Secondary (Non-Owner)** account.
6. Attempt to call `mint()` with identical parameters.
   * **Expected Result**: MetaMask and Etherscan display an execution simulation failure, reverting with `OwnableUnauthorizedAccount` to prove non-owners cannot mint.

### Test Scenario C: Deflationary Supply Reduction (`burn`)

1. While connected via Etherscan or direct interaction, call `burn(50000000000000000000)` ($50 \times 10^{18}$ base units).
2. Confirm the transaction.
3. Inspect `totalSupply()` under **Read Contract**:
   * Confirm that `totalSupply` decreased by 50 full tokens.


