const nthRoot = require("../test5.js")

test("27的3次根應該是3", ()=>{
    expect (nthRoot(27, 3)).toBe(3)
})
test("16的4次根應該是2", ()=>{
    expect (nthRoot(16, 4)).toBe(2)
})