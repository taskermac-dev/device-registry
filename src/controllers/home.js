function homeGet(id) {
  return { id, value: id };
}

function homeList(ids) {
  return ids.map((id) => ({ id, value: id }));
}

function homeCount(items) {
  return items.length;
}

function homeFirst(items) {
  return items[0];
}

function homeHas(items, id) {
  return items.some((item) => item.id === id);
}

function homeMerge(a, b) {
  return { ...a, ...b };
}

function homeTag(id) {
  return 'tag-' + id;
}

function homeEmpty() {
  return [];
}

function homeDelete(id) {
  return 'deleted ' + id;
}

module.exports = { homeGet, homeList, homeCount, homeFirst, homeHas, homeMerge, homeTag, homeEmpty, homeDelete };
