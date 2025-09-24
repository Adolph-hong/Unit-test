const myFilter = require("../array").myFilter;
const myMap = require("../array").myMap;
const myReduce = require("../array").myReduce;


test("myMap：元素 * 2", () => {
  const src = [1, 2, 3];
  expect(myMap(src, (x) => x * 2)).toEqual([2, 4, 6]);
});

test("myFilter：僅保留偶數", () => {
  const src = [1, 2, 3, 4, 5, 6];
  expect(myFilter(src, (x) => x % 2 === 0)).toEqual([2, 4, 6]);
});

test("myReduce：加總", () => {
  const src = [1, 2, 3, 4];
  expect(myReduce(src, (acc, x) => acc + x, 0)).toBe(10);
});