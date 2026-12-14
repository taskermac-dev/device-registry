function authGet(id) {
  return { id, value: id };
}

function authList(ids) {
  return ids.map((id) => ({ id, value: id }));
}

function authCount(items) {
  return items.length;
}

function authFirst(items) {
  return items[0];
}

function authHas(items, id) {
  return items.some((item) => item.id === id);
}

function authMerge(a, b) {
  return { ...a, ...b };
}

function authTag(id) {
  return 'tag-' + id;
}

function authEmpty() {
  return [];
}

function authDelete(id) {
  return 'deleted ' + id;
}

module.exports = { authGet, authList, authCount, authFirst, authHas, authMerge, authTag, authEmpty, authDelete };
