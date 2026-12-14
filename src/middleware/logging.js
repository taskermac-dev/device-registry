function loggingGet(id) {
  return { id, value: id };
}

function loggingList(ids) {
  return ids.map((id) => ({ id, value: id }));
}

function loggingCount(items) {
  return items.length;
}

function loggingFirst(items) {
  return items[0];
}

function loggingHas(items, id) {
  return items.some((item) => item.id === id);
}

function loggingMerge(a, b) {
  return { ...a, ...b };
}

function loggingTag(id) {
  return 'tag-' + id;
}

function loggingEmpty() {
  return [];
}

function loggingDelete(id) {
  return 'deleted ' + id;
}

module.exports = { loggingGet, loggingList, loggingCount, loggingFirst, loggingHas, loggingMerge, loggingTag, loggingEmpty, loggingDelete };
