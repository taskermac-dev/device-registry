const { mathGet, mathList, mathCount, mathFirst, mathHas, mathMerge, mathTag, mathEmpty } = require('./math');

test('math get', () => { expect(mathGet('x')).toEqual({ id: 'x', value: 'x' }); });
test('math list', () => { expect(mathList(['a','b'])).toEqual([{ id: 'a', value: 'a' }, { id: 'b', value: 'b' }]); });
test('math count', () => { expect(mathCount([1,2,3])).toBe(3); });
test('math first', () => { expect(mathFirst([1,2])).toBe(1); });
test('math has', () => { expect(mathHas([{ id: 'a' }], 'a')).toBe(true); });
test('math merge', () => { expect(mathMerge({ a: 1 }, { b: 2 })).toEqual({ a: 1, b: 2 }); });
test('math tag', () => { expect(mathTag('x')).toBe('tag-x'); });
test('math empty', () => { expect(mathEmpty()).toEqual([]); });
