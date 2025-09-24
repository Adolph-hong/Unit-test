const safeDivide = require("../test2.js");

test("10 ÷ 2 應該等於 5.0", () => {
  expect(safeDivide(10, 2)).toBe(5.0);
});

test("3 ÷ 2 應該等於 1.5", () => {
  expect(safeDivide(3, 2)).toBe(1.5);
});

test("a為 0 應該回傳 null", () => {
  expect(safeDivide(0, 10)).toBeNull();
});

test("b為 0 應該回傳 null", () => {
  expect(safeDivide(5, 0)).toBeNull();
});

