const { cartGet, cartList, cartCount, cartFirst, cartHas, cartMerge, cartTag, cartEmpty } = require('./cart');

test('cart get', () => { expect(cartGet('x')).toEqual({ id: 'x', value: 'x' }); });
test('cart list', () => { expect(cartList(['a','b'])).toEqual([{ id: 'a', value: 'a' }, { id: 'b', value: 'b' }]); });
test('cart count', () => { expect(cartCount([1,2,3])).toBe(3); });
test('cart first', () => { expect(cartFirst([1,2])).toBe(1); });
test('cart has', () => { expect(cartHas([{ id: 'a' }], 'a')).toBe(true); });
test('cart merge', () => { expect(cartMerge({ a: 1 }, { b: 2 })).toEqual({ a: 1, b: 2 }); });
test('cart tag', () => { expect(cartTag('x')).toBe('tag-x'); });
test('cart empty', () => { expect(cartEmpty()).toEqual([]); });
