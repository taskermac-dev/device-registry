const { errorsGet, errorsList, errorsCount, errorsFirst, errorsHas, errorsMerge, errorsTag, errorsEmpty, errorsSize } = require('./errors');

test('errors get', () => { expect(errorsGet('x')).toEqual({ id: 'x', value: 'x' }); });
test('errors list', () => { expect(errorsList(['a','b'])).toEqual([{ id: 'a', value: 'a' }, { id: 'b', value: 'b' }]); });
test('errors count', () => { expect(errorsCount([1,2,3])).toBe(3); });
test('errors first', () => { expect(errorsFirst([1,2])).toBe(1); });
test('errors has', () => { expect(errorsHas([{ id: 'a' }], 'a')).toBe(true); });
test('errors merge', () => { expect(errorsMerge({ a: 1 }, { b: 2 })).toEqual({ a: 1, b: 2 }); });
test('errors tag', () => { expect(errorsTag('x')).toBe('tag-x'); });
test('errors empty', () => { expect(errorsEmpty()).toEqual([]); });
test('errors size', () => { expect(errorsSize([1,2,3])).toBe(3); });
