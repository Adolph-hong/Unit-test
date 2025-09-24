function createUndoableCalculator(initialValue) {
  let value = initialValue;    
  let history = [];              

  return {
    add(n) {
      history.push(value);     
      value += n;
      return this;          
    },
    sub(n) {
      history.push(value);
      value -= n;
      return this;
    },
    mul(n) {
      history.push(value);
      value *= n;
      return this;
    },
    div(n) {
      history.push(value);
      value /= n;
      return this;
    },
    undo() {
      if (history.length > 0) {
        value = history.pop();
      }
      return this;
    },
    value() {
      return value;
    }
  };
}
module.exports = createUndoableCalculator;