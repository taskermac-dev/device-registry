const { utilsGet, utilsList, utilsCount, utilsFirst, utilsHas, utilsMerge, utilsTag, utilsEmpty, utilsSize } = require('./utils');

test('utils get', () => { expect(utilsGet('x')).toEqual({ id: 'x', value: 'x' }); });
test('utils list', () => { expect(utilsList(['a','b'])).toEqual([{ id: 'a', value: 'a' }, { id: 'b', value: 'b' }]); });
test('utils count', () => { expect(utilsCount([1,2,3])).toBe(3); });
test('utils first', () => { expect(utilsFirst([1,2])).toBe(1); });
test('utils has', () => { expect(utilsHas([{ id: 'a' }], 'a')).toBe(true); });
test('utils merge', () => { expect(utilsMerge({ a: 1 }, { b: 2 })).toEqual({ a: 1, b: 2 }); });
test('utils tag', () => { expect(utilsTag('x')).toBe('tag-x'); });
test('utils empty', () => { expect(utilsEmpty()).toEqual([]); });
test('utils size', () => { expect(utilsSize([1,2,3])).toBe(3); });
