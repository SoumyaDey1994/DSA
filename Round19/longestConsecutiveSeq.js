/**
 * Date: 7th December, 2026
 * Problem Statement: Longest Consecutive Sequence
 * given an unsorted array of integers.
 * Your task is to find the length of the longest consecutive sequence (i.e., a subsequence of numbers that appear consecutively in increasing order).
 * Constraints:
 *      1. The sequence must consist of consecutive integers appearing anywhere in the array.
 *      2. The order of elements in the original array does not matter.
 *      3. The solution should have O(n) time complexity.
 * Example 1:
 *      Input: arr = [100, 4, 200, 1, 3, 2]
 *      Output: 4
 *      Explanation: The longest consecutive sequence is [1, 2, 3, 4] (length = 4).
 * Example 2:
 *      Input: arr = [9, 1, 3, 2, 4, 20, 19, 21, 22, 23]
 *      Output: 5
 *      Explanation: The longest consecutive sequence is [19, 20, 21, 22, 23] (length = 5).
 */
function getLongestConsecutiveSequenceLength(arr) {
  if (!arr || arr.length === 0) return;

  const numSet = new Set(arr);
  const visited = new Set();

  let maxLength = 0;

  for (let i = 0; i < arr.length; i++) {
    let curr = arr[i];
    if (visited.has(curr)) continue;

    let lengthOfSeq = 1;

    while (numSet.has(curr - 1)) {
      curr = curr - 1;
      visited.add(curr - 1);
      lengthOfSeq++;
    }

    maxLength = Math.max(maxLength, lengthOfSeq);
  }

  return maxLength;
}

let arr = [100, 4, 200, 1, 3, 2];
console.log(
  `Longest Consecutive Sequence length of [${arr}] is: ${getLongestConsecutiveSequenceLength(
    arr,
  )}`,
);

arr = [9, 1, 3, 2, 4, 20, 19, 21, 22, 23];
console.log(
  `Longest Consecutive Sequence length of [${arr}] is: ${getLongestConsecutiveSequenceLength(
    arr,
  )}`,
);

arr = [5, 6, 7, 8];
console.log(
  `Longest Consecutive Sequence length of [${arr}] is: ${getLongestConsecutiveSequenceLength(
    arr,
  )}`,
);

arr = [3, 7, 10, 12, 14];
console.log(
  `Longest Consecutive Sequence length of [${arr}] is: ${getLongestConsecutiveSequenceLength(
    arr,
  )}`,
);

arr = [300, 301, 100, 120, 140];
console.log(
  `Longest Consecutive Sequence length of [${arr}] is: ${getLongestConsecutiveSequenceLength(
    arr,
  )}`,
);
