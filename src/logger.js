function loggerGet(id) {
  return { id, value: id };
}

function loggerList(ids) {
  return ids.map((id) => ({ id, value: id }));
}

function loggerCount(items) {
  return items.length;
}

function loggerFirst(items) {
  return items[0];
}

function loggerHas(items, id) {
  return items.some((item) => item.id === id);
}

function loggerMerge(a, b) {
  return { ...a, ...b };
}

function loggerTag(id) {
  return 'tag-' + id;
}

function loggerEmpty() {
  return [];
}

function loggerSize(items) {
  return items.length;
}

module.exports = { loggerGet, loggerList, loggerCount, loggerFirst, loggerHas, loggerMerge, loggerTag, loggerEmpty, loggerSize };
