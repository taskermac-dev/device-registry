function productGet(id) {
  return { id, value: id };
}

function productList(ids) {
  return ids.map((id) => ({ id, value: id }));
}

function productCount(items) {
  return items.length;
}

function productFirst(items) {
  return items[0];
}

function productHas(items, id) {
  return items.some((item) => item.id === id);
}

function productMerge(a, b) {
  return { ...a, ...b };
}

function productTag(id) {
  return 'tag-' + id;
}

function productEmpty() {
  return [];
}

function productDelete(id) {
  return 'deleted ' + id;
}

module.exports = { productGet, productList, productCount, productFirst, productHas, productMerge, productTag, productEmpty, productDelete };
