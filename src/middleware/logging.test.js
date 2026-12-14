const { loggingGet, loggingList, loggingCount, loggingFirst, loggingHas, loggingMerge, loggingTag, loggingEmpty } = require('./logging');

test('logging get', () => { expect(loggingGet('x')).toEqual({ id: 'x', value: 'x' }); });
test('logging list', () => { expect(loggingList(['a','b'])).toEqual([{ id: 'a', value: 'a' }, { id: 'b', value: 'b' }]); });
test('logging count', () => { expect(loggingCount([1,2,3])).toBe(3); });
test('logging first', () => { expect(loggingFirst([1,2])).toBe(1); });
test('logging has', () => { expect(loggingHas([{ id: 'a' }], 'a')).toBe(true); });
test('logging merge', () => { expect(loggingMerge({ a: 1 }, { b: 2 })).toEqual({ a: 1, b: 2 }); });
test('logging tag', () => { expect(loggingTag('x')).toBe('tag-x'); });
test('logging empty', () => { expect(loggingEmpty()).toEqual([]); });
