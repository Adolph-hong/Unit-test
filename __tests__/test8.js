const createAsyncCalculator = require('../test8.js');

describe('createAsyncCalculator - 單項操作', () => {
    test('add：5 + 10 = 15', async () => {
        const c = createAsyncCalculator(5)
        const result = await (await c.add(10)).value()
        expect(result).toBe(15)
    })

    test('sub：20 - 3 = 17', async () => {
        const c = createAsyncCalculator(20)
        const result = await (await c.sub(3)).value()
        expect(result).toBe(17)
    })

    test('mul：3 * 7 = 21', async () => {
        const c = createAsyncCalculator(3)
        const result = await (await c.mul(7)).value()
        expect(result).toBe(21)
    })

    test('div：20 / 4 = 5', async () => {
        const c = createAsyncCalculator(20)
        const result = await (await c.div(4)).value()
        expect(result).toBe(5)
    })
})

describe('createAsyncCalculator - 綜合鏈式操作', () => {
    test('5 + 10 再 * 2 = 30', async () => {
        const c = createAsyncCalculator(5)
        const result = await (await (await c.add(10)).mul(2)).value()
        expect(result).toBe(30)
    })

    test('複雜一點：((10 - 1) * 3) / 9 + 4 = 7', async () => {
        const c = createAsyncCalculator(10)

        // step by step await，確保每次都拿到物件
        let r = await c.sub(1)
        r = await r.mul(3)
        r = await r.div(9)
        r = await r.add(4)

        const v = await r.value()
        expect(v).toBe(7)
    })
})
