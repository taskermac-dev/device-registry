const { orderGet, orderList, orderCount, orderFirst, orderHas, orderMerge, orderTag, orderEmpty } = require('./order');

test('order get', () => { expect(orderGet('x')).toEqual({ id: 'x', value: 'x' }); });
test('order list', () => { expect(orderList(['a','b'])).toEqual([{ id: 'a', value: 'a' }, { id: 'b', value: 'b' }]); });
test('order count', () => { expect(orderCount([1,2,3])).toBe(3); });
test('order first', () => { expect(orderFirst([1,2])).toBe(1); });
test('order has', () => { expect(orderHas([{ id: 'a' }], 'a')).toBe(true); });
test('order merge', () => { expect(orderMerge({ a: 1 }, { b: 2 })).toEqual({ a: 1, b: 2 }); });
test('order tag', () => { expect(orderTag('x')).toBe('tag-x'); });
test('order empty', () => { expect(orderEmpty()).toEqual([]); });
