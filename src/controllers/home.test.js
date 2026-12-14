const { homeGet, homeList, homeCount, homeFirst, homeHas, homeMerge, homeTag, homeEmpty } = require('./home');

test('home get', () => { expect(homeGet('x')).toEqual({ id: 'x', value: 'x' }); });
test('home list', () => { expect(homeList(['a','b'])).toEqual([{ id: 'a', value: 'a' }, { id: 'b', value: 'b' }]); });
test('home count', () => { expect(homeCount([1,2,3])).toBe(3); });
test('home first', () => { expect(homeFirst([1,2])).toBe(1); });
test('home has', () => { expect(homeHas([{ id: 'a' }], 'a')).toBe(true); });
test('home merge', () => { expect(homeMerge({ a: 1 }, { b: 2 })).toEqual({ a: 1, b: 2 }); });
test('home tag', () => { expect(homeTag('x')).toBe('tag-x'); });
test('home empty', () => { expect(homeEmpty()).toEqual([]); });
