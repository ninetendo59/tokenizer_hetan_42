// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/token/ERC20/extensions/ERC20Burnable.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title hetan42
 * @dev ERC-20 token compliant with 42 project requirements.
 */
contract Hetan42Coin is ERC20, ERC20Burnable, Ownable {
    /**
     * @notice Initializes token name, symbol, and mints the initial supply to deployer.
     * @param initialSupply Amount of tokens minted at launch in whole units.
     */
    constructor(
        uint256 initialSupply
    ) ERC20("Hetan42Coin", "H42") Ownable(msg.sender) {
        // Mint initial supply directly to the contract deployer (scaled by 10^decimals)
        _mint(msg.sender, initialSupply * (10 ** decimals()));
    }

    /**
     * @notice Allows the contract owner to mint new tokens.
     * @param to Target address receiving the tokens.
     * @param amount Token quantity in base units / wei (e.g., 10^18 for 1 whole token).
     */
    function mint(address to, uint256 amount) external onlyOwner {
        _mint(to, amount);
    }
}