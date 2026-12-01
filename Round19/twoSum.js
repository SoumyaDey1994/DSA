/**
 * Date: 1st December, 2026
 * Problem Statement: Two Sum
 * Given an array of integers nums and an integer target,
 * return indices of the two numbers that add up to the target.
 * You must assume that:
 *      Each input has exactly one solution, and you cannot use the same element twice.
 *      You can return the answer in any order.
 * Example 1:
 *      nums = [2, 7, 11, 15]
 *      target = 9
 *      output = [0, 1]
 * Example 2:
 *      nums = [3, 2, 4]
 *      target = 6
 *      output = [1, 2]
 * Example 3:
 *      nums = [-1, 3, 8, 2, -4, 7]
 *      target = 5
 *      output = [1, 3]
 */
function find2SumIndices(numbers, target) {
  if (!numbers || numbers.length === 0) return;

  const complementMap = new Map();

  for (let index = 0; index < numbers.length; index++) {
    const curr = numbers[index];
    const complement = target - curr;
    if (complementMap.has(complement)) {
      return [complementMap.get(complement), index];
    }

    complementMap.set(curr, index);
  }

  return [-1];
}

let nums = [2, 7, 11, 15];
let targetSum = 9;
console.log(
  `TwoSum indices of [${nums}] for sum ${targetSum} are: [${find2SumIndices(
    nums,
    targetSum,
  )}]`,
);

nums = [3, 2, 4];
targetSum = 6;
console.log(
  `TwoSum indices of [${nums}] for sum ${targetSum} are: [${find2SumIndices(
    nums,
    targetSum,
  )}]`,
);

nums = [-1, 3, 8, 2, -4, 7];
targetSum = 5;
console.log(
  `TwoSum indices of [${nums}] for sum ${targetSum} are: [${find2SumIndices(
    nums,
    targetSum,
  )}]`,
);

nums = [1, 5];
targetSum = 6;
console.log(
  `TwoSum indices of [${nums}] for sum ${targetSum} are: [${find2SumIndices(
    nums,
    targetSum,
  )}]`,
);

nums = [1, 3, 4, 3, 7];
targetSum = 6;
console.log(
  `TwoSum indices of [${nums}] for sum ${targetSum} are: [${find2SumIndices(
    nums,
    targetSum,
  )}]`,
);

nums = [2, 3, 6, 7];
targetSum = 11;
console.log(
  `TwoSum indices of [${nums}] for sum ${targetSum} are: [${find2SumIndices(
    nums,
    targetSum,
  )}]`,
);
