const { authGet, authList, authCount, authFirst, authHas, authMerge, authTag, authEmpty } = require('./auth');

test('auth get', () => { expect(authGet('x')).toEqual({ id: 'x', value: 'x' }); });
test('auth list', () => { expect(authList(['a','b'])).toEqual([{ id: 'a', value: 'a' }, { id: 'b', value: 'b' }]); });
test('auth count', () => { expect(authCount([1,2,3])).toBe(3); });
test('auth first', () => { expect(authFirst([1,2])).toBe(1); });
test('auth has', () => { expect(authHas([{ id: 'a' }], 'a')).toBe(true); });
test('auth merge', () => { expect(authMerge({ a: 1 }, { b: 2 })).toEqual({ a: 1, b: 2 }); });
test('auth tag', () => { expect(authTag('x')).toBe('tag-x'); });
test('auth empty', () => { expect(authEmpty()).toEqual([]); });
