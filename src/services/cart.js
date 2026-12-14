function cartGet(id) {
  return { id, value: id };
}

function cartList(ids) {
  return ids.map((id) => ({ id, value: id }));
}

function cartCount(items) {
  return items.length;
}

function cartFirst(items) {
  return items[0];
}

function cartHas(items, id) {
  return items.some((item) => item.id === id);
}

function cartMerge(a, b) {
  return { ...a, ...b };
}

function cartTag(id) {
  return 'tag-' + id;
}

function cartEmpty() {
  return [];
}

function cartDelete(id) {
  return 'deleted ' + id;
}

module.exports = { cartGet, cartList, cartCount, cartFirst, cartHas, cartMerge, cartTag, cartEmpty, cartDelete };
