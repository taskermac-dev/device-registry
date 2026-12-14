function adminGet(id) {
  return { id, value: id };
}

function adminList(ids) {
  return ids.map((id) => ({ id, value: id }));
}

function adminCount(items) {
  return items.length;
}

function adminFirst(items) {
  return items[0];
}

function adminHas(items, id) {
  return items.some((item) => item.id === id);
}

function adminMerge(a, b) {
  return { ...a, ...b };
}

function adminTag(id) {
  return 'tag-' + id;
}

function adminEmpty() {
  return [];
}

function adminDelete(id) {
  return 'deleted ' + id;
}

module.exports = { adminGet, adminList, adminCount, adminFirst, adminHas, adminMerge, adminTag, adminEmpty, adminDelete };
