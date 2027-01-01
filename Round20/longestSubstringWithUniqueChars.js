/**
 * Date: 1st January, 2027
 * Problem Statement: Longest Substring with Unique Chars (Without Repeat)
 * Given a string, 
 * find the length of the longest substring that contains only unique characters (i.e., without any repeating characters).
 *  Constraints:
        0 <= s.length <= 10^5
        s consists of English letters, digits, symbols, and spaces.
    Example 1:
        Input: "abcabcbb"
        Output: 3
        Explanation: The longest substring without repeating characters is "abc", which has a length of 3.

    Example 2:
        Input: "bbbbb"
        Output: 1
        Explanation: The longest substring without repeating characters is "b", which has a length of 1.

    Example 3:
        Input: "pwwkew"
        Output: 3
        Explanation: The longest substring without repeating characters is "wke", which has a length of 3.
        (Note that "pwke" is also valid, but we are looking for a contiguous substring.)
 */
function findLongestSubstrWithUniqueChars(inputStr) {
  if (!inputStr || inputStr.length === 0) return;

  const unique = new Set();
  let start = 0,
    maxLength = -Infinity;

  for (let end = 0; end < inputStr.length; end++) {
    const currChar = inputStr[end];

    while (unique.has(currChar)) {
      unique.delete(inputStr[start]);
      start++;
    }

    unique.add(currChar);
    maxLength = Math.max(maxLength, end - start + 1);
  }

  return maxLength;
}

let input = "abcabcbb";
console.log(`Longest Substring length for ${input} with unique chars is: ${findLongestSubstrWithUniqueChars(input)}`);

input = "bbbbb";
console.log(`Longest Substring length for ${input} with unique chars is: ${findLongestSubstrWithUniqueChars(input)}`);

input = "pwwkew";
console.log(`Longest Substring length for ${input} with unique chars is: ${findLongestSubstrWithUniqueChars(input)}`);

input = "geeksforgeek";
console.log(`Longest Substring length for ${input} with unique chars is: ${findLongestSubstrWithUniqueChars(input)}`);

input = "soumyadey";
console.log(`Longest Substring length for ${input} with unique chars is: ${findLongestSubstrWithUniqueChars(input)}`);
