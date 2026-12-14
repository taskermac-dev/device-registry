const { productGet, productList, productCount, productFirst, productHas, productMerge, productTag, productEmpty } = require('./product');

test('product get', () => { expect(productGet('x')).toEqual({ id: 'x', value: 'x' }); });
test('product list', () => { expect(productList(['a','b'])).toEqual([{ id: 'a', value: 'a' }, { id: 'b', value: 'b' }]); });
test('product count', () => { expect(productCount([1,2,3])).toBe(3); });
test('product first', () => { expect(productFirst([1,2])).toBe(1); });
test('product has', () => { expect(productHas([{ id: 'a' }], 'a')).toBe(true); });
test('product merge', () => { expect(productMerge({ a: 1 }, { b: 2 })).toEqual({ a: 1, b: 2 }); });
test('product tag', () => { expect(productTag('x')).toBe('tag-x'); });
test('product empty', () => { expect(productEmpty()).toEqual([]); });
