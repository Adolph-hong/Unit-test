// ✅ 引入
const LinkedList = require("../linkedList");

test("insert：尾端插入應維持順序", () => {
  const list = new LinkedList();
  list.insert(10).insert(20).insert(30);
  expect(list.toArray()).toEqual([10, 20, 30]);
});

test("search：可找到存在的值；不存在回傳 null", () => {
  const list = new LinkedList();
  list.insert(1).insert(2).insert(3);
  expect(list.search(2)?.value).toBe(2);
  expect(list.search(99)).toBeNull();
});

test("delete：可刪頭、中、尾；刪不到回傳 false", () => {
  const list = new LinkedList();
  list.insert(1).insert(2).insert(3).insert(4); // [1,2,3,4]

  expect(list.delete(1)).toBe(true);   // 刪頭
  expect(list.toArray()).toEqual([2, 3, 4]);

  expect(list.delete(3)).toBe(true);   // 刪中
  expect(list.toArray()).toEqual([2, 4]);

  expect(list.delete(4)).toBe(true);   // 刪尾
  expect(list.toArray()).toEqual([2]);

  expect(list.delete(999)).toBe(false); // 刪不到
  expect(list.toArray()).toEqual([2]);
});
