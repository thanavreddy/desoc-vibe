// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";

contract CreatorCoin is ERC20 {
    address public creator;

    constructor(string memory name_, string memory symbol_) ERC20(name_, symbol_) {
        creator = msg.sender;
    }

    function mintTo(address to, uint256 amount) external {
        require(msg.sender == creator, "only creator can mint");
        _mint(to, amount);
    }
}

contract CreatorCoinFactory {
    event Created(address indexed creator, address coinAddress);

    function create(string memory name_, string memory symbol_) external returns (address) {
        CreatorCoin coin = new CreatorCoin(name_, symbol_);
        emit Created(msg.sender, address(coin));
        return address(coin);
    }
}
