const createRedoableCalculator = require("../test7.js")

// createRedoableCalculator.test.js

describe('createRedoableCalculator', () => {
  test('基本流程：add/mul/undo/redo', () => {
    const c = createRedoableCalculator(10)
    const result = c.add(5).mul(2).undo().redo().value()
    expect(result).toBe(30) // 10 + 5 = 15; *2 = 30; undo -> 15; redo -> 30
  })

  test('多次 undo / redo：不應當壞掉且結果正確', () => {
    const c = createRedoableCalculator(2)
    // 目標最終值：2 * 5 / 2 + 4 = 9
    c.mul(5).div(2).add(4)

    // 超量 undo（比歷史還多）應該保持在初始值，不拋錯
    c.undo().undo().undo().undo()

    // 超量 redo（比可重做還多）應該停在最後可達狀態，不拋錯
    c.redo().redo().redo().redo().redo()

    expect(c.value()).toBe(9)
  })

  test('綜合：undo 後新操作會清空 redo（redo 應無效）', () => {
    const c = createRedoableCalculator(100)
    // 先做兩步
    c.sub(10).mul(3) // 100 -> 90 -> 270
    // 撤銷一步
    c.undo() // 回到 90
    // 做新操作：這會清空 redoStack
    c.add(1) // 變 91，redoStack 應被清空
    const afterNewOp = c.value()

    // 這個 redo 不應該有任何效果（因為 redoStack 已被清空）
    c.redo()
    expect(c.value()).toBe(afterNewOp) // 仍然是 91

    // 再驗證鏈式回傳 & 正確計算
    const final = c.mul(2).div(7).value() // 91 * 2 / 7 = 26
    expect(final).toBe(26)
  })
})
