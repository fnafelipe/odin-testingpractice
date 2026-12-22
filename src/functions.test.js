import { capitalize, reverseString, calculator } from "./functions.js";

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
