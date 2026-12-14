const { shippingGet, shippingList, shippingCount, shippingFirst, shippingHas, shippingMerge, shippingTag, shippingEmpty } = require('./shipping');

test('shipping get', () => { expect(shippingGet('x')).toEqual({ id: 'x', value: 'x' }); });
test('shipping list', () => { expect(shippingList(['a','b'])).toEqual([{ id: 'a', value: 'a' }, { id: 'b', value: 'b' }]); });
test('shipping count', () => { expect(shippingCount([1,2,3])).toBe(3); });
test('shipping first', () => { expect(shippingFirst([1,2])).toBe(1); });
test('shipping has', () => { expect(shippingHas([{ id: 'a' }], 'a')).toBe(true); });
test('shipping merge', () => { expect(shippingMerge({ a: 1 }, { b: 2 })).toEqual({ a: 1, b: 2 }); });
test('shipping tag', () => { expect(shippingTag('x')).toBe('tag-x'); });
test('shipping empty', () => { expect(shippingEmpty()).toEqual([]); });
