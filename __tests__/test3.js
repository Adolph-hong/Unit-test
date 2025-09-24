const roundTo = require("../test3.js")

test("num 是1.005, decimals是2, 應該回傳1.01", ()=>{
    expect (roundTo(1.005, 2)).toBe(1.01)
})
test("num 是123.4567, decimals是3, 應該回傳1.01", ()=>{
    expect (roundTo(123.4567, 3)).toBe(123.457)
})