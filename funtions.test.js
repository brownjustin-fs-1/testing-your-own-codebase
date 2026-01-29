const {
  sumOfArray,
  reverseString,
  isPalindrome,
  purgeDuplicates,
} = require("./functions");

describe("sumOfArray(arr)", () => {
  test("sums normal positive numbers", () => {
    expect(sumOfArray([1, 2, 3])).toBe(6);
  });

  test("handles negative and decimals", () => {
    expect(sumOfArray([-2, 2.5, 3.5])).toBe(4);
  });

  test("returns 0 for empty array", () => {
    expect(sumOfArray([])).toBe(0);
  });

  test("throws if input is not an array", () => {
    expect(() => sumOfArray("123")).toThrow(TypeError);
    expect(() => sumOfArray(null)).toThrow(TypeError);
    expect(() => sumOfArray({})).toThrow(TypeError);
  });

  test("throws if any element is not a finite number", () => {
    expect(() => sumOfArray([1, "2", 3])).toThrow(TypeError);
    expect(() => sumOfArray([1, NaN])).toThrow(TypeError);
    expect(() => sumOfArray([Infinity])).toThrow(TypeError);
  });
});

describe("reverseString(str)", () => {
  test("reverses a normal string", () => {
    expect(reverseString("hello")).toBe("olleh");
  });

  test("keeps punctuation/spaces but reverses them", () => {
    expect(reverseString("a b!")).toBe("!b a");
  });

  test("handles empty string", () => {
    expect(reverseString("")).toBe("");
  });

  test("throws if input is not a string", () => {
    expect(() => reverseString(123)).toThrow(TypeError);
    expect(() => reverseString(null)).toThrow(TypeError);
  });
});

describe("isPalindrome(str)", () => {
  test("true for simple palindrome", () => {
    expect(isPalindrome("racecar")).toBe(true);
  });

  test("false for non-palindrome", () => {
    expect(isPalindrome("banana")).toBe(false);
  });

  test("ignores case, spaces, and punctuation", () => {
    expect(isPalindrome("A man, a plan, a canal: Panama!")).toBe(true);
  });

  test("treats empty or non-alphanumeric-only strings as palindrome (after cleaning)", () => {
    expect(isPalindrome("")).toBe(true);
    expect(isPalindrome("!!!")).toBe(true); 
  });

  test("handles numbers inside strings", () => {
    expect(isPalindrome("1221")).toBe(true);
    expect(isPalindrome("12 21")).toBe(true); 
  });

  test("throws if input is not a string", () => {
    expect(() => isPalindrome(121)).toThrow(TypeError);
    expect(() => isPalindrome(undefined)).toThrow(TypeError);
  });
});

describe("purgeDuplicates(arr)", () => {
  test("removes duplicates and keeps first occurrence order", () => {
    expect(purgeDuplicates([1, 2, 2, 3, 1])).toEqual([1, 2, 3]);
  });

  test("works with strings and mixed values", () => {
    expect(purgeDuplicates(["a", "a", "b", 1, 1, "1"])).toEqual(["a", "b", 1, "1"]);
  });

  test("handles empty array", () => {
    expect(purgeDuplicates([])).toEqual([]);
  });

  test("treats NaN as duplicate of NaN (Set behavior)", () => {
    expect(purgeDuplicates([NaN, NaN, 1])).toEqual([NaN, 1]);
  });

  test("throws if input is not an array", () => {
    expect(() => purgeDuplicates("not array")).toThrow(TypeError);
    expect(() => purgeDuplicates(null)).toThrow(TypeError);
  });
});