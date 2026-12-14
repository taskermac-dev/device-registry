const { dateGet, dateList, dateCount, dateFirst, dateHas, dateMerge, dateTag, dateEmpty } = require('./date');

test('date get', () => { expect(dateGet('x')).toEqual({ id: 'x', value: 'x' }); });
test('date list', () => { expect(dateList(['a','b'])).toEqual([{ id: 'a', value: 'a' }, { id: 'b', value: 'b' }]); });
test('date count', () => { expect(dateCount([1,2,3])).toBe(3); });
test('date first', () => { expect(dateFirst([1,2])).toBe(1); });
test('date has', () => { expect(dateHas([{ id: 'a' }], 'a')).toBe(true); });
test('date merge', () => { expect(dateMerge({ a: 1 }, { b: 2 })).toEqual({ a: 1, b: 2 }); });
test('date tag', () => { expect(dateTag('x')).toBe('tag-x'); });
test('date empty', () => { expect(dateEmpty()).toEqual([]); });
