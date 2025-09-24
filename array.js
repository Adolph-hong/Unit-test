function myMap(arr, iteratee) {
  const out = [];
  for (let i = 0; i < arr.length; i++) {
    out.push(iteratee(arr[i], i, arr));
  }
  return out;
}

function myFilter(arr, predicate) {
  const out = [];
  for (let i = 0; i < arr.length; i++) {
    if (predicate(arr[i], i, arr)) out.push(arr[i]);
  }
  return out;
}

function myReduce(arr, reducer, initialValue) {
  let acc, i;
  if (initialValue !== undefined) {
    acc = initialValue;
    i = 0;
  } else {
    if (arr.length === 0) throw new TypeError("Reduce of empty array with no initial value");
    acc = arr[0];
    i = 1;
  }
  for (; i < arr.length; i++) {
    acc = reducer(acc, arr[i], i, arr);
  }
  return acc;
}

module.exports = { myMap, myFilter, myReduce };