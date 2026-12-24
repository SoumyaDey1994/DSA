/**
 * Date: 24th December, 2026
 * Problem Statement: Count of Trailing Zeros in Factorial
 * Given a integer N, find out the no of trailing zeros
 * it has in N!
 * Example 1:
 *      num = 5
 *      count = 1
 * Example 2:
 *      num = 10
 *      count = 2
 * Example 3:
 *      num = 3
 *      count = 0
 */
function findTrailingZeros(number) {
  if (!number) return;
  if (number < 5) return 0;

  let countOfTrailingZero = 0;
  while (number >= 5) {
    const div = Math.floor(number / 5);
    countOfTrailingZero = countOfTrailingZero + div;
    number = div;
  }

  return countOfTrailingZero;
}

let num = 5;
console.log(`No of trailing 0s in ${num}! is: ${findTrailingZeros(num)}`);

num = 8;
console.log(`No of trailing 0s in ${num}! is: ${findTrailingZeros(num)}`);

num = 10;
console.log(`No of trailing 0s in ${num}! is: ${findTrailingZeros(num)}`);

num = 3;
console.log(`No of trailing 0s in ${num}! is: ${findTrailingZeros(num)}`);

num = 15;
console.log(`No of trailing 0s in ${num}! is: ${findTrailingZeros(num)}`);

num = 25;
console.log(`No of trailing 0s in ${num}! is: ${findTrailingZeros(num)}`);

num = 80;
console.log(`No of trailing 0s in ${num}! is: ${findTrailingZeros(num)}`);

num = 100;
console.log(`No of trailing 0s in ${num}! is: ${findTrailingZeros(num)}`);
