/**
 * Date: 28th November, 2026
 * Problem Statement: Longest Common Prefix
 * You are given an array of strings.
 * Your task is to find the longest common prefix shared by all the strings in that array.
 * If there is no common prefix among all strings, return an empty string "".
 * Example 1:
 *      Input: strs = ["flower", "flow", "flight"]
 *      Output: "fl"
 *      Explanation: "flower", "flow" & "flight" - all 3 starts with "fl"
 * Example 2:
 *      Input: strs = ["dog", "racecar", "car"]
 *      Output: ""
 *      Explanation: No common prefix chars
 * Example 3:
 *      Input: strs = ["interview", "internet", "internal", "interval"]
 *      Output: "inter"
 *      Explanation:  All 4 input string starts with "inter"
 * Example 4:
 *      Input: strs = ["apple", "apple", "apple"]
 *      Output: "apple"
 *      Explanation:  All 3 input string starts are same, hence  whole word "apple" is common
 * Example 5:
 *      Input: strs =  ["a", "ab", "abc", "abcd"]
 *      Output: "a"
 *      Explanation:  All 4 input string starts with "a", hence "a" is common prefix
 */
function findLongestCommmonPrefix(input) {
  // Overall time complexity: O(n x m)
  if (!input || input.length === 0) return "";

  const firstString = input[0];
  for (let i = 0; i < firstString.length; i++) {
    // O(m)
    const currChar = firstString[i];

    for (let j = 1; j < input.length; j++) {
      // O(n)
      if (i >= input[j].length || input[j][i] !== currChar) {
        return firstString.substring(0, i);
      }
    }
  }

  return input[0];
}

let input = ["flower", "flow", "flight"];
console.log(
  `Longest Common Prefix of [${input}] is: ${findLongestCommmonPrefix(input)}`,
);

input = ["dog", "racecar", "car"];
console.log(
  `Longest Common Prefix of [${input}] is: ${findLongestCommmonPrefix(input)}`,
);

input = ["interview", "internet", "internal", "interval"];
console.log(
  `Longest Common Prefix of [${input}] is: ${findLongestCommmonPrefix(input)}`,
);

input = ["apple", "apple", "apple"];
console.log(
  `Longest Common Prefix of [${input}] is: ${findLongestCommmonPrefix(input)}`,
);

input = ["a", "ab", "abc", "abcd"];
console.log(
  `Longest Common Prefix of [${input}] is: ${findLongestCommmonPrefix(input)}`,
);

input = ["paper", "pattern", "paragraph", "parasuite"];
console.log(
  `Longest Common Prefix of [${input}] is: ${findLongestCommmonPrefix(input)}`,
);
