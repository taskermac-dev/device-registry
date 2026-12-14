function errorsGet(id) {
  return { id, value: id };
}

function errorsList(ids) {
  return ids.map((id) => ({ id, value: id }));
}

function errorsCount(items) {
  return items.length;
}

function errorsFirst(items) {
  return items[0];
}

function errorsHas(items, id) {
  return items.some((item) => item.id === id);
}

function errorsMerge(a, b) {
  return { ...a, ...b };
}

function errorsTag(id) {
  return 'tag-' + id;
}

function errorsEmpty() {
  return [];
}

function errorsSize(items) {
  return items.length;
}

module.exports = { errorsGet, errorsList, errorsCount, errorsFirst, errorsHas, errorsMerge, errorsTag, errorsEmpty, errorsSize };
