/**
 * Date: 25th December, 2026
 * Given an array of coins of different denominations and an integer amount,
 * return the fewest number of coins needed to make up that amount.
 * If that amount cannot be made, return -1.
 * Example 1:
 *  Input:
 *      coins = [1, 2, 5]
        amount = 11
    Output: 3
    Explanation: The minimum number of coins to make 11 is 5 + 5 + 1 (i.e., 3 coins).
 * Example 2:
 *  Input:
 *      coins = [2]
        amount = 3
    Output: -1
    Explanation: It is not possible to form 3 using only coin 2.
 * Example 3:
 *  Input:
 *      coins = [1]
        amount = 0
    Output: 0
    Explanation: No coins are needed to make an amount of 0.
 */
function findMinCoins(coins, amount) {
  if (!coins || coins.length === 0) return -1;
  if (amount === 0) return 0;

  coins.sort((c1, c2) => c2 - c1);
  let coinCount = 0,
    index = 0;

  while (amount > 0 && index < coins.length) {
    if (amount === 0) return coinCount;

    const currvalue = coins[index];
    if (currvalue > amount) {
      index++;
      continue;
    }

    coinCount = coinCount + Math.floor(amount / currvalue);
    amount = amount % currvalue;
    index++;
  }

  return amount === 0 ? coinCount : -1;
}

let coins = [1, 2, 5];
let amount = 11;
console.log(
  `Min no of coins required to change amount ${amount} is: ${findMinCoins(
    coins,
    amount,
  )}`,
);

coins = [2];
amount = 3;
console.log(
  `Min no of coins required to change amount ${amount} is: ${findMinCoins(
    coins,
    amount,
  )}`,
);

coins = [2];
amount = 0;
console.log(
  `Min no of coins required to change amount ${amount} is: ${findMinCoins(
    coins,
    amount,
  )}`,
);

coins = [2, 5, 10];
amount = 55;
console.log(
  `Min no of coins required to change amount ${amount} is: ${findMinCoins(
    coins,
    amount,
  )}`,
);

coins = [10, 20, 50];
amount = 50;
console.log(
  `Min no of coins required to change amount ${amount} is: ${findMinCoins(
    coins,
    amount,
  )}`,
);

coins = [1, 3, 4];
amount = 6;
console.log(
  `Min no of coins required to change amount ${amount} is: ${findMinCoins(
    coins,
    amount,
  )}`,
);
