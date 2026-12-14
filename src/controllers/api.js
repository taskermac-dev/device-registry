function apiGet(id) {
  return { id, value: id };
}

function apiList(ids) {
  return ids.map((id) => ({ id, value: id }));
}

function apiCount(items) {
  return items.length;
}

function apiFirst(items) {
  return items[0];
}

function apiHas(items, id) {
  return items.some((item) => item.id === id);
}

function apiMerge(a, b) {
  return { ...a, ...b };
}

function apiTag(id) {
  return 'tag-' + id;
}

function apiEmpty() {
  return [];
}

function apiDelete(id) {
  return 'deleted ' + id;
}

module.exports = { apiGet, apiList, apiCount, apiFirst, apiHas, apiMerge, apiTag, apiEmpty, apiDelete };
