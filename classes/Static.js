function Static() {}

Static.randomInt = function (min, max) {
  return Math.floor(Math.random() * (max - min)) + min;
};

Static.randomItem = function (array) {
  return array[Static.randomInt(0, array.length)];
};

Static.stringStartsWith = function (string, prefix) {
  return string.slice(0, prefix.length) === prefix;
};

Static.coordsAreNearby = function (coords1, coords2) {
  var diff = [
    Math.abs(coords1[0] - coords2[0]),
    Math.abs(coords1[1] - coords2[1]),
  ];
  if (
    (diff[0] != 0 || diff[1] != 0) &&
    (diff[0] == 1 || diff[1] == 1) &&
    diff[0] <= 1 &&
    diff[1] <= 1
  ) {
    return true;
  }
  return false;
};

Static.coordDiff = function (coords1, coords2) {
  return [coords1[0] - coords2[0], coords1[1] - coords2[1]];
};

Static.truePropsOnly = function (obj) {
  var res = {};
  Object.keys(obj).forEach(function (key) {
    if (obj[key]) {
      res[key] = obj[key];
    }
  });
  return res;
};
