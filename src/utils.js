function utilsGet(id) {
  return { id, value: id };
}

function utilsList(ids) {
  return ids.map((id) => ({ id, value: id }));
}

function utilsCount(items) {
  return items.length;
}

function utilsFirst(items) {
  return items[0];
}

function utilsHas(items, id) {
  return items.some((item) => item.id === id);
}

function utilsMerge(a, b) {
  return { ...a, ...b };
}

function utilsTag(id) {
  return 'tag-' + id;
}

function utilsEmpty() {
  return [];
}

function utilsSize(items) {
  return items.length;
}

module.exports = { utilsGet, utilsList, utilsCount, utilsFirst, utilsHas, utilsMerge, utilsTag, utilsEmpty, utilsSize };
