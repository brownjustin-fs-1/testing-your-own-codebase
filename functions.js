function sumOfArray(arr) {
  if (!Array.isArray(arr)) throw new TypeError("sumOfArray expects an array");
  if (arr.length === 0) return 0;

  let sum = 0;

  for (const item of arr) {
    if (
      typeof item !== "number" ||
      Number.isNaN(item) ||
      !Number.isFinite(item)
    ) {
      throw new TypeError("sumOfArray expects an array of finite numbers");
    }
    sum += item;
  }

  return sum;
}

function reverseString(str) {
  if (typeof str !== "string")
    throw new TypeError("reverseString expects a string");
  return str.split("").reverse().join("");
}

function isPalindrome(str) {
  if (typeof str !== "string")
    throw new TypeError("isPalindrome expects a string");

  const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, "");
  let left = 0;
  let right = cleaned.length - 1;

  while (left < right) {
    if (cleaned[left] !== cleaned[right]) return false;
    left++;
    right--;
  }
  return true;
}

function purgeDuplicates(arr) {
  if (!Array.isArray(arr))
    throw new TypeError("purgeDuplicates expects an array");

  const seen = new Set();
  const result = [];

  for (const item of arr) {
    // Set uses SameValueZero comparison:
    // - treats NaN as equal to NaN (good)
    // - treats -0 and 0 as the same (fine)
    if (!seen.has(item)) {
      seen.add(item);
      result.push(item);
    }
  }

  return result;
}

module.exports = {
  sumOfArray,
  reverseString,
  isPalindrome,
  purgeDuplicates,
};
