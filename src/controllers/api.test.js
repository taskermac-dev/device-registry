const { apiGet, apiList, apiCount, apiFirst, apiHas, apiMerge, apiTag, apiEmpty } = require('./api');

test('api get', () => { expect(apiGet('x')).toEqual({ id: 'x', value: 'x' }); });
test('api list', () => { expect(apiList(['a','b'])).toEqual([{ id: 'a', value: 'a' }, { id: 'b', value: 'b' }]); });
test('api count', () => { expect(apiCount([1,2,3])).toBe(3); });
test('api first', () => { expect(apiFirst([1,2])).toBe(1); });
test('api has', () => { expect(apiHas([{ id: 'a' }], 'a')).toBe(true); });
test('api merge', () => { expect(apiMerge({ a: 1 }, { b: 2 })).toEqual({ a: 1, b: 2 }); });
test('api tag', () => { expect(apiTag('x')).toBe('tag-x'); });
test('api empty', () => { expect(apiEmpty()).toEqual([]); });
