# 合约交互修复说明

## 问题原因

钱包显示"第三方合约执行失败"的主要原因是：

1. **ABI 不匹配**：前端代码调用的函数名 `guess` 与实际合约的函数名 `guessNumber` 不一致
2. **参数类型错误**：前端使用 `uint256`，但合约实际使用 `uint8`
3. **缺少支付金额**：合约要求支付至少 0.01 ETH，但前端没有发送 ETH
4. **数字范围错误**：合约要求 1-10 之间的数字，但前端允许任意数字

## 修复内容

### 1. 更新合约 ABI (`lib/contracts/abi.ts`)

```typescript
// 修改前：错误的函数名和参数类型
{
  name: 'guess',
  type: 'function',
  stateMutability: 'payable',
  inputs: [{ name: 'number', type: 'uint256' }],
  outputs: [],
}

// 修改后：正确的函数名和参数类型
{
  name: 'guessNumber',
  type: 'function',
  stateMutability: 'payable',
  inputs: [{ name: '_guessedNumber', type: 'uint8' }],
  outputs: [],
}
```

**关键变更：**
- ✅ 函数名从 `guess` 改为 `guessNumber`
- ✅ 参数类型从 `uint256` 改为 `uint8`
- ✅ 添加了正确的事件定义：`GuessSuccess` 和 `GuessFailure`
- ✅ 移除了不存在的函数：`targetNumber`, `prizePool`, `gameActive`
- ✅ 添加了实际存在的函数：`owner`, `prizeAmount`, `withdraw`

### 2. 修复合约交互逻辑 (`lib/contracts/guess-game.ts`)

```typescript
// 修改前：没有支付 ETH
writeContract({
  address: CONTRACT_ADDRESS,
  abi: GUESS_GAME_ABI,
  functionName: 'guess',
  args: [BigInt(guessNumber)],
  chainId: base.id,
});

// 修改后：添加支付金额
writeContract({
  address: CONTRACT_ADDRESS,
  abi: GUESS_GAME_ABI,
  functionName: 'guessNumber',
  args: [guessNumber], // uint8 类型，范围 1-10
  value: parseEther('0.01'), // 支付 0.01 ETH
  chainId: base.id,
});
```

**关键变更：**
- ✅ 添加 `value: parseEther('0.01')` 支付 0.01 ETH
- ✅ 函数名改为 `guessNumber`
- ✅ 参数直接传递数字（uint8 范围）
- ✅ 更新 Hook 函数名：`usePrizePool` → `usePrizeAmount`

### 3. 更新前端表单验证 (`components/game/GuessForm.tsx`)

```typescript
// 修改前：允许任意非负数
const isValid = guessNumber !== '' && !isNaN(parseInt(guessNumber)) && parseInt(guessNumber) >= 0;

// 修改后：限制 1-10 范围
const isValid = guessNumber !== '' && !isNaN(parseInt(guessNumber)) && 
                parseInt(guessNumber) >= 1 && parseInt(guessNumber) <= 10;
```

**关键变更：**
- ✅ 输入框限制：`min="1" max="10"`
- ✅ 验证逻辑：确保数字在 1-10 范围内
- ✅ 提示文本：明确说明需要支付 0.01 ETH
- ✅ 按钮文本：显示 "提交猜测 (0.01 ETH)"

### 4. 更新游戏信息卡片 (`components/game/GameCard.tsx`)

```typescript
// 修改前：调用不存在的函数
const { data: prizePool } = usePrizePool();
const { data: gameActive } = useGameActive();

// 修改后：调用正确的函数
const { data: prizeAmount } = usePrizeAmount();
```

**关键变更：**
- ✅ 使用 `usePrizeAmount` 读取每局奖励金额
- ✅ 移除不存在的 `gameActive` 状态
- ✅ 添加游戏规则说明

## 合约源码对照

根据您提供的合约源码：

```solidity
contract BaseGuess {
    uint8 private secretNumber;  // 1-10 的秘密数字
    address public owner;
    uint public prizeAmount = 0.01 ether;  // 每局奖励
    
    // 玩家猜数字（需要支付至少 0.01 ETH）
    function guessNumber(uint8 _guessedNumber) public payable {
        require(msg.value >= prizeAmount, "Insufficient funds to play");
        // ...
    }
}
```

## 测试建议

1. **确保钱包有足够余额**：至少 0.01 ETH + Gas 费
2. **输入范围**：只能输入 1-10 之间的整数
3. **查看交易**：点击交易哈希链接查看 Basescan 上的详情
4. **监听事件**：成功时触发 `GuessSuccess`，失败时触发 `GuessFailure`

## 注意事项

⚠️ **重要提醒：**
- 每次猜测都需要支付 0.01 ETH
- 猜对后会返还 0.01 ETH 作为奖励
- 秘密数字在每次猜对后会重新生成
- 合约地址：`0xb38c1d27f15d79684d58c4082784a14d3fd84189`

## 修复后的效果

✅ 钱包可以正确识别合约调用
✅ 交易可以成功提交到链上
✅ 用户界面显示正确的游戏规则和费用
✅ 事件可以正确触发和监听
