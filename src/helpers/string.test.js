const { stringGet, stringList, stringCount, stringFirst, stringHas, stringMerge, stringTag, stringEmpty } = require('./string');

test('string get', () => { expect(stringGet('x')).toEqual({ id: 'x', value: 'x' }); });
test('string list', () => { expect(stringList(['a','b'])).toEqual([{ id: 'a', value: 'a' }, { id: 'b', value: 'b' }]); });
test('string count', () => { expect(stringCount([1,2,3])).toBe(3); });
test('string first', () => { expect(stringFirst([1,2])).toBe(1); });
test('string has', () => { expect(stringHas([{ id: 'a' }], 'a')).toBe(true); });
test('string merge', () => { expect(stringMerge({ a: 1 }, { b: 2 })).toEqual({ a: 1, b: 2 }); });
test('string tag', () => { expect(stringTag('x')).toBe('tag-x'); });
test('string empty', () => { expect(stringEmpty()).toEqual([]); });
