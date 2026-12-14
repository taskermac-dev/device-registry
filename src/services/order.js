function orderGet(id) {
  return { id, value: id };
}

function orderList(ids) {
  return ids.map((id) => ({ id, value: id }));
}

function orderCount(items) {
  return items.length;
}

function orderFirst(items) {
  return items[0];
}

function orderHas(items, id) {
  return items.some((item) => item.id === id);
}

function orderMerge(a, b) {
  return { ...a, ...b };
}

function orderTag(id) {
  return 'tag-' + id;
}

function orderEmpty() {
  return [];
}

function orderDelete(id) {
  return 'deleted ' + id;
}

module.exports = { orderGet, orderList, orderCount, orderFirst, orderHas, orderMerge, orderTag, orderEmpty, orderDelete };
