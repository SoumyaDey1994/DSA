/**
 * Date: 27th December, 2026
 * Problem Statement: Climbing Stairs
 * You are climbing a staircase. It takes n steps to reach the top.
 * Each time you can either climb 1 step or 2 steps.
 * In how many distinct ways can you climb to the top?
 * For a given n value
 *
 * Note: Similar to Fibonacci problem
 */
function findNoOfWaysToClimbRecursive(n) {
  if (!n || n <= 0) return 0;

  const memo = new Map();

  function findWays(n) {
    if (n === 1) return 1;
    if (n === 2) return 2;

    const key = n;
    if (memo.has(key)) return memo.get(key);

    const result = findWays(n - 1) + findWays(n - 2);
    memo.set(key, result);
    return result;
  }

  return findWays(n);
}

steps = 3;
output = findNoOfWaysToClimbRecursive(steps);
console.log(`No of ways to climb (iterative approach) ${steps} are ${output}`);

steps = 10;
output = findNoOfWaysToClimbRecursive(steps);
console.log(`No of ways to climb (iterative approach) ${steps} are ${output}`);

steps = 4;
output = findNoOfWaysToClimbRecursive(steps);
console.log(`No of ways to climb (iterative approach) ${steps} are ${output}`);

steps = 5;
output = findNoOfWaysToClimbRecursive(steps);
console.log(`No of ways to climb (iterative approach) ${steps} are ${output}`);

steps = 18;
output = findNoOfWaysToClimbRecursive(steps);
console.log(`No of ways to climb (iterative approach) ${steps} are ${output}`);
