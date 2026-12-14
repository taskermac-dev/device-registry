const { paymentGet, paymentList, paymentCount, paymentFirst, paymentHas, paymentMerge, paymentTag, paymentEmpty } = require('./payment');

test('payment get', () => { expect(paymentGet('x')).toEqual({ id: 'x', value: 'x' }); });
test('payment list', () => { expect(paymentList(['a','b'])).toEqual([{ id: 'a', value: 'a' }, { id: 'b', value: 'b' }]); });
test('payment count', () => { expect(paymentCount([1,2,3])).toBe(3); });
test('payment first', () => { expect(paymentFirst([1,2])).toBe(1); });
test('payment has', () => { expect(paymentHas([{ id: 'a' }], 'a')).toBe(true); });
test('payment merge', () => { expect(paymentMerge({ a: 1 }, { b: 2 })).toEqual({ a: 1, b: 2 }); });
test('payment tag', () => { expect(paymentTag('x')).toBe('tag-x'); });
test('payment empty', () => { expect(paymentEmpty()).toEqual([]); });
