const { loggerGet, loggerList, loggerCount, loggerFirst, loggerHas, loggerMerge, loggerTag, loggerEmpty, loggerSize } = require('./logger');

test('logger get', () => { expect(loggerGet('x')).toEqual({ id: 'x', value: 'x' }); });
test('logger list', () => { expect(loggerList(['a','b'])).toEqual([{ id: 'a', value: 'a' }, { id: 'b', value: 'b' }]); });
test('logger count', () => { expect(loggerCount([1,2,3])).toBe(3); });
test('logger first', () => { expect(loggerFirst([1,2])).toBe(1); });
test('logger has', () => { expect(loggerHas([{ id: 'a' }], 'a')).toBe(true); });
test('logger merge', () => { expect(loggerMerge({ a: 1 }, { b: 2 })).toEqual({ a: 1, b: 2 }); });
test('logger tag', () => { expect(loggerTag('x')).toBe('tag-x'); });
test('logger empty', () => { expect(loggerEmpty()).toEqual([]); });
test('logger size', () => { expect(loggerSize([1,2,3])).toBe(3); });
