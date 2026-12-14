const { configGet, configList, configCount, configFirst, configHas, configMerge, configTag, configEmpty, configSize } = require('./config');

test('config get', () => { expect(configGet('x')).toEqual({ id: 'x', value: 'x' }); });
test('config list', () => { expect(configList(['a','b'])).toEqual([{ id: 'a', value: 'a' }, { id: 'b', value: 'b' }]); });
test('config count', () => { expect(configCount([1,2,3])).toBe(3); });
test('config first', () => { expect(configFirst([1,2])).toBe(1); });
test('config has', () => { expect(configHas([{ id: 'a' }], 'a')).toBe(true); });
test('config merge', () => { expect(configMerge({ a: 1 }, { b: 2 })).toEqual({ a: 1, b: 2 }); });
test('config tag', () => { expect(configTag('x')).toBe('tag-x'); });
test('config empty', () => { expect(configEmpty()).toEqual([]); });
test('config size', () => { expect(configSize([1,2,3])).toBe(3); });
