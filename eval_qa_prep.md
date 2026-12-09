# Tokenizer Peer-Evaluation Prep & Possible Q&A (Mandatory Only)

> **Scope**: Tailored specifically to your **Mandatory-only** submission (`Hetan42Coin` / `H42` on **Ethereum Sepolia** using **Solidity `^0.8.20`**, **OpenZeppelin v5.6.1**, and **Hardhat**), mapped directly against [`evalsheet.md`](./evalsheet.md) and [`en.subject.pdf`](./en.subject.pdf).

---

## 1. Pre-Evaluation Checklist & Instant-Zero Warnings (CRITICAL)

### A. Repository & Git Hygiene (`evalsheet.md` — Guidelines & Preliminaries)
The evaluator will `git clone` your repository into an **empty folder** and evaluate **only** what is inside that cloned Git repo.

- [ ] **Do NOT commit local prep/reference files**: Keep `evalsheet.md`, `en.subject.pdf`, `eval_qa_prep.md`, and the root `package-lock.json` **out of Git** (delete or move them outside the repo before your final push if needed, or ensure `git status` shows only intended project files).
- [ ] **Required root structure**:
  - `README.md` (at root)
  - `code/` (non-empty — contains `hetan42.sol`)
  - `documentation/` (non-empty — contains `documentation.md`)
  - `deployment/` (non-empty — contains `deploy.js`, `hardhat.config.js`, `package.json`, `package-lock.json`, `.env.example`, `.gitignore`)
- [ ] **Token name contains `42`**: `Hetan42Coin` satisfies this rule (no insulting terms).
- [ ] **No video file in Git**: Pushing a video file fails Preliminaries (`No video should be available on the repository. One link is allowed`). Per `en.subject.pdf` (p. 8), a demo video is optional and gives **no extra grade**.
- [ ] **NO SECRETS IN GIT (Instant 0 / Stop Flag)**: `evalsheet.md` (Deployment review) states: *"If you encounter a password/Api key you can use the appropriate flag and the evaluation stop."* Verify with `git ls-files` that **only** `deployment/.env.example` is tracked and `deployment/.env` is **never** committed or pushed.

### B. 3 Gaps Found in Your Current Repo to Fix Before Final Git Push
Inspecting your current files against `evalsheet.md` revealed 3 items you should fix (or be ready to address) before pushing for evaluation:

1. **`README.md` still has a placeholder contract address (`lines 14–15`)**:
   - Currently: `` `YOUR_DEPLOYED_CONTRACT_ADDRESS` `` and `https://sepolia.etherscan.io/address/YOUR_DEPLOYED_CONTRACT_ADDRESS#code`.
   - Both `en.subject.pdf` (p. 7) and `evalsheet.md` (lines 124–126) require the deployed smart contract address and network to be mentioned in your Git repository.
   - **Action**: Deploy and verify your contract on Sepolia, then replace `YOUR_DEPLOYED_CONTRACT_ADDRESS` in `README.md` with the real contract address and push before defense.
2. **`README.md` does not explicitly justify the programming language choice (`evalsheet.md` line 82)**:
   - `evalsheet.md` checks `README.md` for: (a) platform choice & reasoning, and (b) *"an indication on the choice of the language used"*.
   - Currently `README.md` explains choosing Ethereum Sepolia over BNB Chain, while Solidity `^0.8.20` is only mentioned in `documentation/documentation.md` (line 31).
   - **Action**: Add a short bullet/subsection in `README.md` explicitly explaining why **Solidity (`^0.8.20`)** was chosen (EVM standard, OpenZeppelin compatibility, built-in arithmetic safety, Etherscan verification support).
3. **Deployment steps are in `README.md`, not in `documentation/documentation.md` (`evalsheet.md` lines 91–94)**:
   - `evalsheet.md` checks `documentation/` for *"the actions possible with the created token **but also the way to deploy this token if needed**"*.
   - Currently `documentation/documentation.md` covers token specs, architecture, API reference, wallet usage, and demo scenarios, while the deployment commands live in `README.md` (lines 58–86).
   - **Action**: Add a brief **Deployment Guide** section to `documentation/documentation.md` (mirroring the setup/compile/deploy/verify commands from `README.md`) so the documentation folder is 100% self-contained.

### C. Live Defense Setup Checklist
Because `evalsheet.md` (line 118) requires: *"With the help of the person being evaluated, you must deploy this token"*, you will deploy **live** from the freshly cloned folder during the defense. Have ready **outside Git** (e.g., in a local private note):
- **A dedicated testnet burner wallet `ETH_PRIVATE_KEY`** (never reuse a mainnet wallet with real funds).
- **`INFURA_RPC_SEPOLIA`** endpoint URL.
- **`ETHERSCAN_API_KEY`**.
- **MetaMask** unlocked in your browser on **Sepolia Testnet** (`Chain ID: 11155111`, **Settings -> Advanced -> Show test networks = ON**):
  - **Account 1 (Deployer / Owner)**: Funded with Sepolia ETH (at least ~0.05 Sepolia ETH) to pay gas for live deployment, `transfer`, `mint`, and `burn`.
  - **Account 2 (Secondary / Non-Owner)**: Funded with a small amount of Sepolia ETH (if executing transactions from it) to receive `H42` transfers and demonstrate `mint()` failing with `OwnableUnauthorizedAccount`.

---

## 2. Core Concepts You Need to Know

### 1. Blockchain & EVM Basics
- **Smart Contract**: A program stored at a blockchain address whose bytecode (logic) and storage (`_balances`, `_totalSupply`, `_owner`) live on-chain. Once deployed, contract code is immutable.
- **Mainnet vs. Testnet (Sepolia)**:
  - **Ethereum Mainnet** uses real ETH with monetary value.
  - **Sepolia Testnet** (`Chain ID: 11155111`) runs the exact same **EVM (Ethereum Virtual Machine)** execution rules using free test ETH from faucets, satisfying `en.subject.pdf` (p. 6): *"You will never be asked to use real money to do this project."*
- **Coin vs. Token**:
  - A **Coin** (ETH on Ethereum, BNB on BSC) is native to the Layer-1 blockchain and is used to pay transaction **gas fees**.
  - A **Token** (`Hetan42Coin` / `H42`) is an asset tracked inside a smart contract deployed on top of that blockchain. You still need Sepolia ETH to pay gas whenever you send `H42`.
- **Read (`view`) vs. Write (Transaction) Calls**:
  - **Read calls** (`name()`, `symbol()`, `decimals()`, `totalSupply()`, `balanceOf()`, `owner()`, `allowance()`): Query node state locally. **Cost 0 gas** and require **no signature**.
  - **Write calls** (`deploy`, `transfer()`, `approve()`, `transferFrom()`, `mint()`, `burn()`, `burnFrom()`): Modify on-chain storage. Must be **cryptographically signed** with a private key, broadcast to validators, included in a block, and **cost gas in Sepolia ETH**.
- **Why `decimals() = 18` & Base Units (Wei)**:
  - Solidity has **no floating-point numbers** (`float`/`double`) because floating-point rounding could differ across hardware and break blockchain determinism.
  - All balances are stored as `uint256` integers. With `18` decimals, **1 whole `H42` = $10^{18}$ base units** (`1000000000000000000`). Wallets (MetaMask) and explorers (Etherscan) divide raw values by $10^{18}$ for display.

### 2. The ERC-20 Standard (EIP-20) & BEP-20
- **Fungible Token**: Every `H42` unit is identical and interchangeable with every other `H42` unit (unlike ERC-721 NFTs, where each token ID is unique).
- **6 Mandatory ERC-20 Functions**:
  1. `totalSupply()` — total circulating supply in base units.
  2. `balanceOf(address account)` — token balance of a wallet/contract.
  3. `transfer(address to, uint256 value)` — sends tokens directly from caller (`msg.sender`) to `to`.
  4. `allowance(address owner, address spender)` — checks how many tokens `spender` is still allowed to spend on behalf of `owner`.
  5. `approve(address spender, uint256 value)` — grants `spender` permission to spend up to `value` tokens from `msg.sender`.
  6. `transferFrom(address from, address to, uint256 value)` — moves `value` tokens from `from` to `to` using the caller's `allowance` (used by DEXs, escrow contracts, etc.).
- **3 Optional Metadata Functions** (implemented by OpenZeppelin `ERC20`): `name()`, `symbol()`, `decimals()`.
- **2 Standard Events** (how Etherscan & wallets track token history):
  - `Transfer(address indexed from, address indexed to, uint256 value)`
  - `Approval(address indexed owner, address indexed spender, uint256 value)`
- **ERC-20 vs. BEP-20**: BNB Smart Chain (BSC) is an EVM-compatible chain; BEP-20 is directly derived from ERC-20 with identical core functions and events (plus an optional `getOwner()` convention, analogous to our `owner()`).

### 3. How Your Tooling Pipeline Works
```text
code/hetan42.sol (Solidity ^0.8.20)
        │
        ▼  npx hardhat compile (solc)
EVM Bytecode + ABI (in deployment/artifacts/)
        │
        ▼  npx hardhat run deploy.js --network sepolia
Signed locally with ETH_PRIVATE_KEY (.env) ──► Infura JSON-RPC ──► Sepolia Validators
        │
        ▼  npx hardhat verify --network sepolia <ADDRESS> 1000000
Uploads source + constructor arg (1000000) to Sepolia Etherscan ──► Unlocks Read/Write UI
```
- **ABI (Application Binary Interface)**: JSON schema generated during compilation describing function names, input types, return types, and events so `ethers.js`, MetaMask, and Etherscan know how to encode/decode calls.

---

## 3. Code & Architecture Walkthrough (Know Every File!)

### A. `code/hetan42.sol` (32 Lines)
```solidity
// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/token/ERC20/extensions/ERC20Burnable.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract Hetan42Coin is ERC20, ERC20Burnable, Ownable {
    constructor(
        uint256 initialSupply
    ) ERC20("Hetan42Coin", "H42") Ownable(msg.sender) {
        _mint(msg.sender, initialSupply * (10 ** decimals()));
    }

    function mint(address to, uint256 amount) external onlyOwner {
        _mint(to, amount);
    }
}
```
- **Line 1 (`SPDX-License-Identifier: MIT`)**: Machine-readable license header expected by Solidity `0.8+` compilers and Etherscan verification.
- **Line 2 (`pragma solidity ^0.8.20;`)**: Compiles with `0.8.20` up to `<0.9.0`. Solidity `0.8+` includes built-in integer overflow/underflow checks.
- **Line 12 (Inheritance)**: `Hetan42Coin` inherits `ERC20`, `ERC20Burnable`, and `Ownable` from `@openzeppelin/contracts` (`^5.6.1`).
- **Lines 17–22 (`constructor`)**: Runs **once** at deployment.
  - Passes `"Hetan42Coin"` and `"H42"` to `ERC20`.
  - Passes `msg.sender` (the deployer address) to `Ownable(msg.sender)` (required explicitly in OpenZeppelin v5).
  - Mints `initialSupply * (10 ** decimals())` to `msg.sender` (`1,000,000 * 10^18` base units).
- **Lines 29–31 (`mint`)**:
  - `external`: Callable from external transactions/contracts (cannot be called internally without `this.mint()`).
  - `onlyOwner`: Modifier from `Ownable` that runs `_checkOwner()` before `_mint(to, amount)`.

> [!IMPORTANT]
> **Critical Unit Gotcha (`constructor` vs. `mint`)**:
> - `constructor(1000000)` multiplies by `10 ** decimals()`, so `1000000` means **1,000,000 whole `H42`**.
> - `mint(to, amount)` passes `amount` **directly** to `_mint(to, amount)` **without** multiplying by `10 ** decimals()`! That means `amount` is in **base units (wei)** so fractional amounts (like `0.5 H42`) can be minted.
> - During live testing on Etherscan, to mint **100 `H42`**, pass **`100000000000000000000`** (`100` followed by 18 zeros — or use Etherscan's `+` unit selector for `10^18`), **not** `100`! (Passing `100` only mints `0.0000000000000001 H42`.)

### B. Where to Show the Inherited Functions (`evalsheet.md` line 108)
`evalsheet.md` specifically warns: *"Be careful to find the functions indicated in the documentation."*
Your `documentation/documentation.md` documents `name`, `symbol`, `decimals`, `totalSupply`, `balanceOf`, `owner`, `allowance`, `transfer`, `approve`, `transferFrom`, `mint`, `burn`, and `burnFrom`. Only `constructor` and `mint` are written directly in `code/hetan42.sol`; the rest come from OpenZeppelin. Know exactly where to point the evaluator:
1. **Locally (after `npm install`)**:
   - `deployment/node_modules/@openzeppelin/contracts/token/ERC20/ERC20.sol` — `name`, `symbol`, `decimals`, `totalSupply`, `balanceOf`, `transfer`, `allowance`, `approve`, `transferFrom`, plus internal `_transfer`, `_update`, `_mint`, `_burn`.
   - `deployment/node_modules/@openzeppelin/contracts/token/ERC20/extensions/ERC20Burnable.sol` — `burn`, `burnFrom`.
   - `deployment/node_modules/@openzeppelin/contracts/access/Ownable.sol` — `owner`, `onlyOwner`, `_checkOwner`, `renounceOwnership`, `transferOwnership`.
2. **On Sepolia Etherscan**:
   - Under **Contract -> Code**, Etherscan displays all verified source files (`hetan42.sol` + the imported OpenZeppelin `.sol` files).

**How OpenZeppelin v5 `_update()` works internally** (great bonus detail to explain during code review):
- In OpenZeppelin v5, `ERC20` routes mints, burns, and transfers through one internal `_update(address from, address to, uint256 value)` function:
  - **Mint (`from == address(0)`)**: Increments `_totalSupply += value`, adds to `_balances[to]`, emits `Transfer(address(0), to, value)`.
  - **Burn (`to == address(0)`)**: Checks `_balances[from] >= value`, subtracts from `_balances[from]`, decrements `_totalSupply -= value`, emits `Transfer(from, address(0), value)`.
  - **Transfer (neither is `address(0)`)**: Checks `_balances[from] >= value`, moves balance from `_balances[from]` to `_balances[to]`, emits `Transfer(from, to, value)`.

### C. `deployment/hardhat.config.js` & `deployment/deploy.js`
- **Why does `hardhat.config.js` (lines 4–11) and `package.json` (`postinstall`) create a `node_modules` symlink at the repo root?**
  - 42 requires `code/` and `deployment/` as separate folders at the root.
  - `hardhat.config.js` sets `paths: { root: "../", sources: "./code", cache: "./deployment/cache", artifacts: "./deployment/artifacts" }`.
  - When Hardhat compiles `../code/hetan42.sol`, Solidity looks for `@openzeppelin/contracts/...` inside `../node_modules` (relative to `root`). Creating a symlink `../node_modules -> deployment/node_modules` lets compilation succeed without placing `package.json` or `node_modules` permanently in the tracked Git root (and `.gitignore` ignores `node_modules`).
- **What `deployment/deploy.js` does**:
  - Sets `initialSupply = 1000000`.
  - Loads contract factory `"Hetan42Coin"` (matching the Solidity `contract Hetan42Coin` name).
  - Calls `Hetan42Coin.deploy(initialSupply)`, waits for confirmation via `await token.waitForDeployment()`, then prints the deployed address and Sepolia Etherscan URL.

---

## 4. Possible Q&A (Mapped to `evalsheet.md`)

### Section 1: `README.md` — Platform & Language Choices
**Q1: What platforms could you have used, and why did you choose Ethereum Sepolia instead of BNB Chain (mentioned in the subject preamble), Solana, or a local Ganache/Hardhat network?**
> **A:** The subject preamble mentions BNB Chain as an example, while Chapter IV allows any blockchain platform supporting token creation. I chose **Ethereum Sepolia** (`chainId: 11155111`) for three reasons:
> 1. **Zero real-money cost**: The official BNB Smart Chain testnet faucet currently requires holding at least `0.002 BNB` on Mainnet as anti-bot protection, which conflicts with the subject rule never to spend real money. Sepolia has accessible free faucets.
> 2. **Full EVM parity**: Ethereum and BSC run the exact same EVM and Solidity semantics, so an ERC-20 contract demonstrates the exact same token mechanics as BEP-20.
> 3. **Public explorer & tooling**: A local Hardhat network wouldn't satisfy the requirement to deploy on a **public blockchain** and publish on a **public blockchain explorer**. Sepolia pairs cleanly with Infura RPC and Sepolia Etherscan.

**Q2: Why did you choose Solidity (`^0.8.20`) over another smart-contract language like Vyper or Rust?**
> **A:** Solidity is the primary language for EVM blockchains (Ethereum, BSC, Polygon). Choosing Solidity `^0.8.20` gives direct access to audited **OpenZeppelin v5** contracts (`ERC20`, `ERC20Burnable`, `Ownable`), built-in integer overflow/underflow checks (since Solidity `0.8.0`), and native support in Hardhat and Etherscan source verification. (Vyper has a smaller ecosystem; Rust is used for non-EVM chains like Solana.)

**Q3: Why did you use Hardhat instead of Remix IDE or Truffle?**
> **A:** Remix is browser-based and manual, whereas 42 requires a dedicated `deployment/` folder with reproducible scripts. Truffle was sunset by Consensys. Hardhat is the modern industry standard: it provides local compilation (`hardhat compile`), scripted deployment (`deploy.js`), `.env` isolation, and automated Etherscan verification (`hardhat verify`).

---

### Section 2: `documentation/` — Functionality & Tokenomics
**Q4: What is the purpose of `Hetan42Coin` and what actions can users perform with it?**
> **A:** `Hetan42Coin` (`H42`) is an educational/campus micro-utility token designed for peer-to-peer developer bounties, event access, and testing elastic supply mechanics.
> - **Any holder** can check balances (`balanceOf`), transfer tokens (`transfer`), approve another address/contract to spend tokens (`approve` + `transferFrom`), and permanently destroy their own tokens (`burn`) or approved tokens (`burnFrom`).
> - **Only the contract owner** (`owner()`) can mint new tokens (`mint`), transfer ownership (`transferOwnership`), or permanently renounce ownership (`renounceOwnership`).

**Q5: What is the difference between `transfer()` and `approve()` + `transferFrom()`?**
> **A:**
> - `transfer(to, amount)` is a **1-step direct push**: I send `amount` directly from my own wallet to `to`.
> - `approve(spender, amount)` + `transferFrom(from, to, amount)` is a **2-step delegated pull**: First, `from` approves `spender` (for example, a DEX, staking contract, or another user) up to a limit (`allowance`). Then `spender` calls `transferFrom(from, to, amount)` to pull tokens within that allowance. Smart contracts cannot call `transfer()` on your wallet directly, so DeFi protocols rely on `approve` + `transferFrom`.

**Q6: What is the difference between `burn()` and `burnFrom()`?**
> **A:** `burn(amount)` destroys tokens directly from the caller's (`msg.sender`) own balance and reduces `totalSupply`. `burnFrom(account, amount)` lets a third party destroy tokens from `account` **only if** `account` first granted them an `allowance` via `approve()`, deducting from both the allowance and `totalSupply`.

---

### Section 3: `code/` — Code Review, Security, Ownership & Privileges
**Q7: Explain the security model of your token. What protections are in place?**
> **A:** There are 6 layers of security:
> 1. **Minting Access Control (`Ownable` / `onlyOwner`)**: Only the `_owner` address set in the constructor can call `mint()`. Any unauthorized caller triggers `OwnableUnauthorizedAccount(caller)` and reverts.
> 2. **Audited OpenZeppelin v5 Base**: Instead of hand-rolling balance/allowance mappings (which risks subtle EIP-20 bugs), the contract inherits audited `ERC20`, `ERC20Burnable`, and `Ownable`.
> 3. **Arithmetic Overflow/Underflow Safety**: Solidity `^0.8.20` automatically reverts on overflow/underflow. OpenZeppelin only uses `unchecked` subtraction after explicitly proving `fromBalance >= value` (otherwise reverting with `ERC20InsufficientBalance`).
> 4. **Zero-Address Guards**: Transfers, mints, burns, approvals, and `transferOwnership` reject `address(0)` (`ERC20InvalidReceiver`, `ERC20InvalidSender`, `OwnableInvalidOwner`), preventing accidental loss of tokens or admin control.
> 5. **Reentrancy Resistance**: All functions update pure internal storage mappings (`_balances`, `_allowances`, `_totalSupply`) with zero external contract calls, so reentrancy is impossible.
> 6. **No Hardcoded Secrets**: Private keys and API keys are read from `.env` at runtime and excluded via `.gitignore`.

**Q8: How does ownership work? What powers does the owner have — and what can the owner NOT do?**
> **A:**
> - **Initialization**: In `constructor(...) Ownable(msg.sender)`, `_owner` is initialized to the deployer wallet address.
> - **Owner powers**: The owner can call `mint(to, amount)`, `transferOwnership(newOwner)` (handing admin rights to another wallet or a MultiSig later), and `renounceOwnership()`.
> - **Owner limitations (important!)**: The owner **cannot** pause the token, freeze/blacklist accounts, steal tokens from another user's wallet, or burn another user's tokens without an explicit `approve()` allowance from that user.

**Q9: What happens if `renounceOwnership()` is called?**
> **A:** `_owner` is set to `address(0)`. Since nobody has the private key for `0x0000...0000`, `onlyOwner` functions (`mint`, `transferOwnership`) can **never** be called again, permanently capping inflation so supply can only stay the same or decrease via `burn()`. *(Note: Do **not** call `renounceOwnership()` during your defense before testing `mint()`!)*

**Q10: Why do OpenZeppelin v5 contracts revert with `OwnableUnauthorizedAccount` or `ERC20InsufficientBalance` instead of string messages like `require(cond, "Not owner")`?**
> **A:** Solidity custom errors (introduced in Solidity `0.8.4`, standardized for tokens in EIP-6093) encode a 4-byte error selector plus typed arguments (e.g. the offending address and balance) instead of storing long ASCII strings in contract bytecode. This reduces both deployment gas and failed-transaction gas while giving clearer debugging information.

**Q11: Why is there no `SafeMath` library imported in `hetan42.sol`?**
> **A:** `SafeMath` was needed in Solidity `<0.8.0`, where arithmetic silently wrapped around on overflow/underflow. Starting in Solidity `0.8.0` (and our contract uses `^0.8.20`), checked arithmetic is built directly into the compiler, making `SafeMath` obsolete.

---

### Section 4: `deployment/` — Deployment Mechanics & Secrets
**Q12: Why is committing a *testnet* private key or Infura/Etherscan key still an instant-fail / security violation?**
> **A:** Because Ethereum Mainnet, Sepolia, and BSC all use the exact same `secp256k1` ECDSA keypair format. A private key leaked in Git gives attackers access to that address across **every** EVM mainnet too, and bots scrape Git repositories continuously to drain keys and abuse Infura/Etherscan API quotas.

**Q13: Walk me through what happens when we deploy and verify the token.**
> **A:**
> 1. `npm install` installs Hardhat, OpenZeppelin, and `dotenv` into `deployment/node_modules` and symlinks `../node_modules` so `code/hetan42.sol` imports resolve.
> 2. `npx hardhat compile` compiles `code/hetan42.sol` with `solc 0.8.20`, producing bytecode and ABI in `deployment/artifacts/`.
> 3. `npx hardhat run deploy.js --network sepolia` loads `ETH_PRIVATE_KEY` and `INFURA_RPC_SEPOLIA` from `.env`, ABI-encodes constructor argument `1000000`, signs a contract-creation transaction locally, broadcasts it via Infura, and waits for Sepolia block confirmation (`waitForDeployment()`).
> 4. `npx hardhat verify --network sepolia <CONTRACT_ADDRESS> 1000000` submits the Solidity source code, compiler version (`0.8.20`), and constructor argument (`1000000`) to Sepolia Etherscan. Etherscan recompiles it, confirms the bytecode matches on-chain bytecode, and enables the **Code**, **Read Contract**, and **Write Contract** tabs.

**Q14: Why do we pass `1000000` at the end of `npx hardhat verify --network sepolia <ADDRESS> 1000000`?**
> **A:** Constructor arguments are ABI-encoded and appended to the end of the deployment bytecode on-chain. Etherscan needs the exact same constructor argument (`1000000`) when recompiling so its generated deployment bytecode matches the transaction that created the contract.

---

### Section 5: Blockchain Explorer (Sepolia Etherscan)
**Q15: How do you read the Etherscan page and what is the difference between the Contract page and the Token Tracker page?**
> **A:**
> - **Address / Contract page** (`/address/<CONTRACT_ADDRESS>`): Shows the smart contract itself — its Sepolia ETH balance (`0 ETH`), creator address, creation transaction hash, **Contract -> Code** (verified Solidity source + green checkmark), **Read Contract**, and **Write Contract**.
> - **Token Tracker page** (`/token/<CONTRACT_ADDRESS>`): Etherscan's ERC-20 dashboard indexed from `Transfer` events — shows the token name (**`Hetan42Coin`** containing `42`), ticker (**`H42`**), **Total Supply** (`1,000,000 H42`), **Holders** count, and all **Token Transfers** (including mints from `0x000...000` and burns to `0x000...000`).

---

## 5. Live Defense Playbook (Step-by-Step Commands & Demo)

Follow this exact sequence during the evaluation:

### Step 1: Clone & Structure Check (with Evaluator)
```bash
git clone <YOUR_REPO_URL> eval_check
cd eval_check
ls -la
# Verify: README.md, code/, deployment/, documentation/ exist and are non-empty
# Verify: No .env file, no real keys, no video file in repository
```

### Step 2: Live Compile, Deploy & Verify (`deployment/`)
```bash
cd deployment
npm install
cp .env.example .env
# Paste your Sepolia ETH_PRIVATE_KEY, INFURA_RPC_SEPOLIA, and ETHERSCAN_API_KEY into .env

npx hardhat compile
npx hardhat run deploy.js --network sepolia
# Copy the printed deployed contract address <ADDR>
# Wait ~30-60 seconds so Etherscan indexes the new contract bytecode, then verify:
npx hardhat verify --network sepolia <ADDR> 1000000
```

### Step 3: Live Explorer & Wallet Actions (Sepolia Etherscan + MetaMask)
Open `https://sepolia.etherscan.io/address/<ADDR>#code` (and click the **Token Tracker** `Hetan42Coin (H42)` link to show name containing `42`, ticker `H42`, and network `Sepolia`).

1. **Read Contract Inspection (0 gas)**:
   - Open **Contract -> Read Contract**.
   - Show `name()` -> `"Hetan42Coin"`, `symbol()` -> `"H42"`, `decimals()` -> `18`, `totalSupply()` -> `1000000000000000000000000` (`1,000,000 * 10^18`), `owner()` -> your deployer address.
2. **Action 1 — Transfer via MetaMask**:
   - In MetaMask (Sepolia network, Owner account): **Tokens -> Import tokens** -> paste `<ADDR>` -> `H42` and `18` auto-fill -> import (`1,000,000 H42` appears).
   - Send `500 H42` to **Account 2**.
   - Verify on Etherscan: transaction confirmed, `balanceOf(Account 1)` = `999,500 * 10^18`, `balanceOf(Account 2)` = `500 * 10^18`.
3. **Action 2 — Authorized `mint()` (Owner)**:
   - On Etherscan **Contract -> Write Contract -> Connect to Web3** (connected as **Account 1 / Owner**).
   - Call `mint(to = <Account 1 or Account 2>, amount = 100000000000000000000)` (`100 * 10^18`).
   - Confirm in MetaMask.
   - Refresh **Read Contract**: `totalSupply()` increased by `100 H42` (`1,000,100 * 10^18`), and the transaction logs show `Transfer(0x0000...0000 -> recipient, 100 H42)`.
4. **Action 3 — Unauthorized `mint()` Blocked (Security / Privilege Proof)**:
   - Switch MetaMask to **Account 2 (Non-Owner)** and reconnect Web3 on Etherscan (click **Connected** -> disconnect -> **Connect to Web3** again so Etherscan picks up Account 2!).
   - Call `mint(...)` with the same inputs.
   - Show the simulation failure / revert error (`OwnableUnauthorizedAccount`) proving non-owners cannot inflate supply.
5. **Action 4 — Deflationary `burn()`**:
   - With Account 1 (or Account 2 holding `500 H42`), call `burn(50000000000000000000)` (`50 * 10^18`).
   - Confirm in MetaMask.
   - Refresh **Read Contract**: `totalSupply()` decreased by `50 H42`, and the transaction logs show `Transfer(burner -> 0x0000...0000, 50 H42)`.

---

## 6. Bonus Section (`MultiSig`) — What to Say (Mandatory Only)

At the end of `evalsheet.md`, when the evaluator reaches **Bonus — MultiSig**:
- Be upfront immediately: *"I only implemented the Mandatory part, not the MultiSig bonus, so this section is skipped."*
- If the evaluator asks conceptually what a **MultiSig** is and how you would add it later:
  > *"A MultiSig (multi-signature) system requires M-of-N authorized signers (for example, 2-of-3 team members via a Gnosis Safe or a custom MultiSig smart contract) to approve a transaction before it executes. Instead of a single EOA wallet holding `owner()` rights to call `mint()`, you would transfer ownership (`transferOwnership(multiSigAddress)`) to the MultiSig contract so no single compromised private key can mint tokens."*
