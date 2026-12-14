function paymentGet(id) {
  return { id, value: id };
}

function paymentList(ids) {
  return ids.map((id) => ({ id, value: id }));
}

function paymentCount(items) {
  return items.length;
}

function paymentFirst(items) {
  return items[0];
}

function paymentHas(items, id) {
  return items.some((item) => item.id === id);
}

function paymentMerge(a, b) {
  return { ...a, ...b };
}

function paymentTag(id) {
  return 'tag-' + id;
}

function paymentEmpty() {
  return [];
}

function paymentDelete(id) {
  return 'deleted ' + id;
}

module.exports = { paymentGet, paymentList, paymentCount, paymentFirst, paymentHas, paymentMerge, paymentTag, paymentEmpty, paymentDelete };
