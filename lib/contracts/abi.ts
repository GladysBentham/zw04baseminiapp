// 猜数字游戏合约 ABI
// 合约地址: 0xb38c1d27f15d79684d58c4082784a14d3fd84189
// 
// BaseGuess 合约 ABI - 根据实际合约源码生成

export const GUESS_GAME_ABI = [
  // 玩家猜数字函数
  {
    name: 'guessNumber',
    type: 'function',
    stateMutability: 'payable',
    inputs: [{ name: '_guessedNumber', type: 'uint8' }],
    outputs: [],
  },
  // 读取游戏设置
  {
    name: 'owner',
    type: 'function',
    stateMutability: 'view',
    inputs: [],
    outputs: [{ name: '', type: 'address' }],
  },
  {
    name: 'prizeAmount',
    type: 'function',
    stateMutability: 'view',
    inputs: [],
    outputs: [{ name: '', type: 'uint256' }],
  },
  // 提款函数（仅所有者）
  {
    name: 'withdraw',
    type: 'function',
    stateMutability: 'nonpayable',
    inputs: [],
    outputs: [],
  },
  // 事件
  {
    name: 'GuessSuccess',
    type: 'event',
    inputs: [
      { name: 'player', type: 'address', indexed: false },
      { name: 'guessedNumber', type: 'uint8', indexed: false },
      { name: 'correctNumber', type: 'uint8', indexed: false },
    ],
  },
  {
    name: 'GuessFailure',
    type: 'event',
    inputs: [
      { name: 'player', type: 'address', indexed: false },
      { name: 'guessedNumber', type: 'uint8', indexed: false },
      { name: 'correctNumber', type: 'uint8', indexed: false },
    ],
  },
] as const;

export const CONTRACT_ADDRESS = '0xb38c1d27f15d79684d58c4082784a14d3fd84189' as const;
