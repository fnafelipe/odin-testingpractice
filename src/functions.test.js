import {
  capitalize,
  reverseString,
  calculator,
  caesarCipher,
  analyzeArray,
} from "./functions.js";

test("capitalizes the first letter of a given string", () => {
  expect(capitalize("hello")).toBe("Hello");
});

test("reverse a string", () => {
  expect(reverseString("felipe")).toBe("epilef");
});

test("add", () => {
  expect(calculator.add(2, 5)).toBe(7);
});

test("subtract", () => {
  expect(calculator.subtract(2, 5)).toBe(-3);
});

test("multiply", () => {
  expect(calculator.multiply(2, 5)).toBe(10);
});

test("divide", () => {
  expect(calculator.divide(2, 5)).toBe(0.4);
});

test("cipher wrapping", () => {
  expect(caesarCipher("xyz", 3)).toBe("abc");
});

test("cipher case preservation", () => {
  expect(caesarCipher("HeLlO", 3)).toBe("KhOoR");
});

test("cipher punctuation", () => {
  expect(caesarCipher("Hello, World!", 3)).toBe("Khoor, Zruog!");
});

test("analyze array", () => {
  expect(analyzeArray([1, 8, 3, 4, 2, 6])).toEqual({
    average: 4,
    min: 1,
    max: 8,
    length: 6,
  });
});
