function createRedoableCalculator(initialValue) {
  let value = initialValue;  
  let history = [];          // 紀錄每一步舊值（for undo）
  let redoStack = [];        // 紀錄被撤銷的值（for redo）

  return {
    add(n) {
      history.push(value);     // 存當前狀態
      value += n;
      redoStack = [];          // 一旦有新操作，redoStack 清空
      return this;
    },
    sub(n) {
      history.push(value);
      value -= n;
      redoStack = [];
      return this;
    },
    mul(n) {
      history.push(value);
      value *= n;
      redoStack = [];
      return this;
    },
    div(n) {
      history.push(value);
      value /= n;
      redoStack = [];
      return this;
    },
    undo() {
      if (history.length > 0) {
        redoStack.push(value);   // 把現在值丟進 redoStack
        value = history.pop();   // 回到上一個狀態
      }
      return this;
    },
    redo() {
      if (redoStack.length > 0) {
        history.push(value);     // redo 前，先存現在的值
        value = redoStack.pop(); // 從 redoStack 取回來
      }
      return this;
    },
    value() {
      return value;
    }
  };
}
module.exports = createRedoableCalculator;