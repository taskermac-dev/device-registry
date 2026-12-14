const { adminGet, adminList, adminCount, adminFirst, adminHas, adminMerge, adminTag, adminEmpty } = require('./admin');

test('admin get', () => { expect(adminGet('x')).toEqual({ id: 'x', value: 'x' }); });
test('admin list', () => { expect(adminList(['a','b'])).toEqual([{ id: 'a', value: 'a' }, { id: 'b', value: 'b' }]); });
test('admin count', () => { expect(adminCount([1,2,3])).toBe(3); });
test('admin first', () => { expect(adminFirst([1,2])).toBe(1); });
test('admin has', () => { expect(adminHas([{ id: 'a' }], 'a')).toBe(true); });
test('admin merge', () => { expect(adminMerge({ a: 1 }, { b: 2 })).toEqual({ a: 1, b: 2 }); });
test('admin tag', () => { expect(adminTag('x')).toBe('tag-x'); });
test('admin empty', () => { expect(adminEmpty()).toEqual([]); });
