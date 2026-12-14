function userGet(id) {
  return { id, value: id };
}

function userList(ids) {
  return ids.map((id) => ({ id, value: id }));
}

function userCount(items) {
  return items.length;
}

function userFirst(items) {
  return items[0];
}

function userHas(items, id) {
  return items.some((item) => item.id === id);
}

function userMerge(a, b) {
  return { ...a, ...b };
}

function userTag(id) {
  return 'tag-' + id;
}

function userEmpty() {
  return [];
}

function userDelete(id) {
  return 'deleted ' + id;
}

module.exports = { userGet, userList, userCount, userFirst, userHas, userMerge, userTag, userEmpty, userDelete };
