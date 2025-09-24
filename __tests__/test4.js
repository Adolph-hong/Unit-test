const parsePercent = require("../test4.js")

test("輸入7% 應該得到0.07", ()=>{
    expect (parsePercent("7%")).toBe(0.07)
})
test("輸入12.5% 應該得到0.125", ()=>{
    expect (parsePercent("12.5%")).toBe(0.125)
})