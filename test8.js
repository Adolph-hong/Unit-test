function createAsyncCalculator(initialValue) {
  let value = initialValue;

  return {
    async add(n) {
      value += n;
      return this;
    },
    async sub(n) {
      value -= n;
      return this;
    },
    async mul(n) {
      value *= n;
      return this;
    },
    async div(n) {
      value /= n;
      return this;
    },
    async value() {
      return value;
    }
  };
}

module.exports = createAsyncCalculator;
