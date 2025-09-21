// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract SimpleStorage {
    uint256 public storedData;

    // 存数据
    function set(uint256 x) public {
        storedData = x;
    }

    // 读数据（已有 public，自动生成 getter）
    // function get() public view returns (uint256) {
    //     return storedData;
    // }
}