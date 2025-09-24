const createUndoableCalculator = require("../test6.js")

test("加法應該正確運算", () => {
  const calc = createUndoableCalculator(10);
  calc.add(5);
  expect(calc.value()).toBe(15);
});

test("減法應該正確運算", () => {
  const calc = createUndoableCalculator(10);
  calc.sub(3);
  expect(calc.value()).toBe(7);
});

test("乘法應該正確運算", () => {
  const calc = createUndoableCalculator(4);
  calc.mul(5);
  expect(calc.value()).toBe(20);
});

test("除法應該正確運算", () => {
  const calc = createUndoableCalculator(20);
  calc.div(4);
  expect(calc.value()).toBe(5);
});

test("undo 應該回到上一步狀態", () => {
  const calc = createUndoableCalculator(10);
  calc.add(5).mul(2); // 10 → 15 → 30
  expect(calc.value()).toBe(30);

  calc.undo(); // 回到 15
  expect(calc.value()).toBe(15);

  calc.undo(); // 回到 10
  expect(calc.value()).toBe(10);
});

test("多次 undo 不會出錯", () => {
  const calc = createUndoableCalculator(5);
  calc.undo().undo(); // 沒有更多歷史
  expect(calc.value()).toBe(5);
});

test("連鎖操作應該正確執行", () => {
  const calc = createUndoableCalculator(10);

  // 10 → 12 → 11 → 33 → 11
  calc.add(2)      // 10 + 2 = 12
      .sub(1)      // 12 - 1 = 11
      .mul(3)      // 11 * 3 = 33
      .undo();     // 回復到 11

  expect(calc.value()).toBe(11);
});