/**
 * Date: 28th November, 2026
 * Problem Statement: Palindrome Partitioning
 * Given a string s, partition s such that every substring of the partition is a palindrome.
 * Return all possible palindrome partitioning of s.
 * Example 1:
 *      Input: str = "aab"
 *      Output: [["a", "a", "b"], ["aa", "b"]]
 *      Explanation:
 *          "a" + "a" + "b" → all are palindromes
 *          "aa" + "b" → both substrings are palindromes
 *          "aab" is not a palindrome, so it's not valid.
 * Example 2:
 *      Input: str = "a"
 *      Output: [["a"]]
 */
function getPalindromePartitions(inputStr) {
  if (!inputStr || inputStr.length === 0) return;

  const startIndex = 0,
    subList = [],
    result = new Set();
  backtrack(inputStr, startIndex, subList, result);
  return [...result];
}

function backtrack(inputStr, startIndex, subList, result) {
  if (startIndex === inputStr.length) {
    for (const str of subList) {
      if (!result.has(str)) {
        result.add(str);
      }
    }
    return;
  }

  for (let endIndex = startIndex; endIndex < inputStr.length; endIndex++) {
    const isPalindrome = checkIsPalindrome(inputStr, startIndex, endIndex);
    if (isPalindrome) {
      subList.push(inputStr.slice(startIndex, endIndex + 1));
      backtrack(inputStr, endIndex + 1, subList, result);
      subList.pop();
    }
  }
}

function checkIsPalindrome(inputStr, startIndex, endIndex) {
  if (startIndex > endIndex) return false;

  while (startIndex < endIndex) {
    if (inputStr[startIndex] !== inputStr[endIndex]) return false;

    startIndex++;
    endIndex--;
  }

  return true;
}

let str = "aab";
console.log(
  `Palindroming substrings of ${str} are: [${getPalindromePartitions(str)}]`,
);

str = "a";
console.log(
  `Palindroming substrings of ${str} are: [${getPalindromePartitions(str)}]`,
);

str = "abbaba";
console.log(
  `Palindroming substrings of ${str} are: [${getPalindromePartitions(str)}]`,
);

str = "badshah";
console.log(
  `Palindroming substrings of ${str} are: [${getPalindromePartitions(str)}]`,
);
