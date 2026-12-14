const { statsGet, statsList, statsCount, statsFirst, statsHas, statsMerge, statsTag, statsEmpty, statsSize } = require('./stats');

test('stats get', () => { expect(statsGet('x')).toEqual({ id: 'x', value: 'x' }); });
test('stats list', () => { expect(statsList(['a','b'])).toEqual([{ id: 'a', value: 'a' }, { id: 'b', value: 'b' }]); });
test('stats count', () => { expect(statsCount([1,2,3])).toBe(3); });
test('stats first', () => { expect(statsFirst([1,2])).toBe(1); });
test('stats has', () => { expect(statsHas([{ id: 'a' }], 'a')).toBe(true); });
test('stats merge', () => { expect(statsMerge({ a: 1 }, { b: 2 })).toEqual({ a: 1, b: 2 }); });
test('stats tag', () => { expect(statsTag('x')).toBe('tag-x'); });
test('stats empty', () => { expect(statsEmpty()).toEqual([]); });
test('stats size', () => { expect(statsSize([1,2,3])).toBe(3); });
