import { useReadContract, useWriteContract, useWaitForTransactionReceipt } from 'wagmi';
import { GUESS_GAME_ABI, CONTRACT_ADDRESS } from './abi';
import { base } from 'wagmi/chains';
import { parseEther } from 'viem';

// Hook 读取奖励金额
export function usePrizeAmount() {
  return useReadContract({
    address: CONTRACT_ADDRESS,
    abi: GUESS_GAME_ABI,
    functionName: 'prizeAmount',
    chainId: base.id,
  });
}

// Hook 读取合约所有者
export function useOwner() {
  return useReadContract({
    address: CONTRACT_ADDRESS,
    abi: GUESS_GAME_ABI,
    functionName: 'owner',
    chainId: base.id,
  });
}

// Hook 提交猜测
export function useSubmitGuess() {
  const { data: hash, writeContract, isPending, error } = useWriteContract();

  const submitGuess = (guessNumber: number) => {
    // 根据合约要求，需要支付至少 0.01 ETH
    writeContract({
      address: CONTRACT_ADDRESS,
      abi: GUESS_GAME_ABI,
      functionName: 'guessNumber',
      args: [guessNumber], // uint8 类型，范围 1-10
      value: parseEther('0.01'), // 支付 0.01 ETH
      chainId: base.id,
    });
  };

  return {
    submitGuess,
    hash,
    isPending,
    error,
  };
}

// Hook 等待交易确认
export function useGuessReceipt(hash: `0x${string}` | undefined) {
  return useWaitForTransactionReceipt({
    hash,
    chainId: base.id,
  });
}
