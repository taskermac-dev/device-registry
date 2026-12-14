const { userGet, userList, userCount, userFirst, userHas, userMerge, userTag, userEmpty } = require('./user');

test('user get', () => { expect(userGet('x')).toEqual({ id: 'x', value: 'x' }); });
test('user list', () => { expect(userList(['a','b'])).toEqual([{ id: 'a', value: 'a' }, { id: 'b', value: 'b' }]); });
test('user count', () => { expect(userCount([1,2,3])).toBe(3); });
test('user first', () => { expect(userFirst([1,2])).toBe(1); });
test('user has', () => { expect(userHas([{ id: 'a' }], 'a')).toBe(true); });
test('user merge', () => { expect(userMerge({ a: 1 }, { b: 2 })).toEqual({ a: 1, b: 2 }); });
test('user tag', () => { expect(userTag('x')).toBe('tag-x'); });
test('user empty', () => { expect(userEmpty()).toEqual([]); });
