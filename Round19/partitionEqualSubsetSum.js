/**
 * Date: 24th December, 2026
 * Problem Statement: Partition Equal Subset Sum
 * Given an integer array nums, determine whether it can be divided into two subsets
 * such that the sum of elements in both subsets is equal.
 * You may use each element at most once.
 * Return:
 *      true → if such partition exists
 *      false → otherwise
 * Example 1:
 *      nums = [1, 5, 11, 5]
 *      output: true
 *      explanation:
 *          sum = 22, target = 11
 *          subnets: [1,5,5] = 11, [11] = 11
 *          Hence, partition exists
 */
function isEqualSumPartitionExists(numbers) {
  if (!numbers || numbers.length < 2) return false;

  const total = numbers.reduce((acc, curr) => acc + curr, 0);
  if (total % 2 === 1) return false;

  const target = total / 2;
  const dp = new Array(target).fill(false);
  dp[0] = true;

  for (let num of numbers) {
    for (let j = target; j >= num; j--) {
      dp[j] = dp[j] || dp[j - num];
    }
  }

  return dp[target];
}

let nums = [1, 5, 11, 5];
console.log(
  `Is equal partition exists in list [${nums}]: ${isEqualSumPartitionExists(nums)}`,
);

nums = [2, 5, 9];
console.log(
  `Is equal partition exists in list [${nums}]: ${isEqualSumPartitionExists(nums)}`,
);

nums = [4];
console.log(
  `Is equal partition exists in list [${nums}]: ${isEqualSumPartitionExists(nums)}`,
);

nums = [2, 2, 2, 2];
console.log(
  `Is equal partition exists in list [${nums}]: ${isEqualSumPartitionExists(nums)}`,
);

nums = [1, 2, 5];
console.log(
  `Is equal partition exists in list [${nums}]: ${isEqualSumPartitionExists(nums)}`,
);

nums = [3, 3, 3, 4, 5];
console.log(
  `Is equal partition exists in list [${nums}]: ${isEqualSumPartitionExists(nums)}`,
);
