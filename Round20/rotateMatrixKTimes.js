/**
 * Date: 1st January, 2027
 * Problem Statement: Rotate Array by k Steps
 * You are given an integer array nums of size n.
 * Rotate the array to the right by k steps, where k is a non-negative integer.
 * Rotating the array means shifting each element k positions to the right,
 * and elements that go beyond the end of the array wrap around to the beginning.
 * Example 1:
 *      nums = [1,2,3,4,5,6,7], k = 3
 *      output: [5,6,7,1,2,3,4]
 *      explanation:
 *          Step 1 → [7,1,2,3,4,5,6]
 *          Step 2 → [6,7,1,2,3,4,5]
 *          Step 3 → [5,6,7,1,2,3,4]
 * Example 2:
 *      nums = [-1,-100,3,99], k = 2
 *      output: [3,99,-1,-100]
 *      explanation:
 *          Step 1 → [99,-1,-100,3]
 *          Step 2 → [3,99,-1,-100]
 */
function rotateListInPlace(numbers, k) {
  if (!numbers || numbers.length === 0) return;
  if (!k) return;

  const numLength = numbers.length;
  k = k % numLength;

  function reverse(start, end) {
    while (start < end) {
      const temp = numbers[start];
      numbers[start] = numbers[end];
      numbers[end] = temp;

      start++;
      end--;
    }
  }

  reverse(0, numLength - 1);
  reverse(0, k - 1);
  reverse(k, numLength - 1);

  return numbers;
}

let nums = [1, 2, 3, 4, 5, 6, 7],
  k = 3;
console.log(
  `Post rotation ${k} times, the list becomes: [${rotateListInPlace(nums, k)}]`,
);

((nums = [-1, -100, 3, 99]), (k = 2));
console.log(
  `Post rotation ${k} times, the list becomes: [${rotateListInPlace(nums, k)}]`,
);

((nums = [3, 5, 6, 8, 9, 0, 1]), (k = 2));
console.log(
  `Post rotation ${k} times, the list becomes: [${rotateListInPlace(nums, k)}]`,
);

((nums = [3, 5, 6, 9, 0, 1]), (k = 11));
console.log(
  `Post rotation ${k} times, the list becomes: [${rotateListInPlace(nums, k)}]`,
);
