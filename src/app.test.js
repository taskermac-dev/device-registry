const { appGet, appList, appCount, appFirst, appHas, appMerge, appTag, appEmpty, appSize } = require('./app');

test('app get', () => { expect(appGet('x')).toEqual({ id: 'x', value: 'x' }); });
test('app list', () => { expect(appList(['a','b'])).toEqual([{ id: 'a', value: 'a' }, { id: 'b', value: 'b' }]); });
test('app count', () => { expect(appCount([1,2,3])).toBe(3); });
test('app first', () => { expect(appFirst([1,2])).toBe(1); });
test('app has', () => { expect(appHas([{ id: 'a' }], 'a')).toBe(true); });
test('app merge', () => { expect(appMerge({ a: 1 }, { b: 2 })).toEqual({ a: 1, b: 2 }); });
test('app tag', () => { expect(appTag('x')).toBe('tag-x'); });
test('app empty', () => { expect(appEmpty()).toEqual([]); });
test('app size', () => { expect(appSize([1,2,3])).toBe(3); });
