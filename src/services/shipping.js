function shippingGet(id) {
  return { id, value: id };
}

function shippingList(ids) {
  return ids.map((id) => ({ id, value: id }));
}

function shippingCount(items) {
  return items.length;
}

function shippingFirst(items) {
  return items[0];
}

function shippingHas(items, id) {
  return items.some((item) => item.id === id);
}

function shippingMerge(a, b) {
  return { ...a, ...b };
}

function shippingTag(id) {
  return 'tag-' + id;
}

function shippingEmpty() {
  return [];
}

function shippingDelete(id) {
  return 'deleted ' + id;
}

module.exports = { shippingGet, shippingList, shippingCount, shippingFirst, shippingHas, shippingMerge, shippingTag, shippingEmpty, shippingDelete };
