function Room(startRow, startCol, endRow, endCol) {
  this._startRow = startRow;
  this._startCol = startCol;
  this._endRow = endRow;
  this._endCol = endCol;
}

Room.prototype._fullyInside = function (otherRoom) {
  return (
    this._startRow >= otherRoom._startRow &&
    this._endRow <= otherRoom._endRow &&
    this._startCol >= otherRoom._startCol &&
    this._endCol <= otherRoom._endCol
  );
};

Room.prototype._fullyIntersectsWith = function (otherRoom) {
  return this._fullyInside(otherRoom) || otherRoom._fullyInside(this);
};

Room.prototype._fullyIntersectsWithAny = function (array) {
  for (var i = 0; i < array.length; ++i) {
    if (this._fullyIntersectsWith(array[i])) {
      return true;
    }
  }
  return false;
};

Object.defineProperties(Room.prototype, {
  startRow: {
    get: function () {
      return this._startRow;
    },
  },
  startCol: {
    get: function () {
      return this._startCol;
    },
  },
  endRow: {
    get: function () {
      return this._endRow;
    },
  },
  endCol: {
    get: function () {
      return this._endCol;
    },
  },
  fullyInside: {
    get: function () {
      return this._fullyInside;
    },
  },
  fullyIntersectsWith: {
    get: function () {
      return this._fullyIntersectsWith;
    },
  },
  fullyIntersectsWithAny: {
    get: function () {
      return this._fullyIntersectsWithAny;
    },
  },
});

Room._sizeLimits = {
  _min: 3,
  _max: 8,

  get min() {
    return this._min;
  },
  get max() {
    return this._max;
  },
};

Object.defineProperties(Room, {
  sizeLimits: {
    get: function () {
      return Room._sizeLimits;
    },
  },
  randomOnCoords: {
    get: function () {
      return Room._randomOnCoords;
    },
  },
});

Room._randomOnCoords = function (row, col) {
  var width = Static.randomInt(Room._sizeLimits._min, Room._sizeLimits._max);
  var height = Static.randomInt(Room._sizeLimits._min, Room._sizeLimits._max);
  var up = Math.min(Static.randomInt(0, height - 1), row);
  var down = height - up - 1;
  var left = Math.min(Static.randomInt(0, width - 1), col);
  var right = width - left - 1;
  if (row + down >= GameMap.fieldSize.height) {
    down = GameMap.fieldSize.height - row - 1;
    up = height - down - 1;
  }
  if (col + right >= GameMap.fieldSize.width) {
    right = GameMap.fieldSize.width - col - 1;
    left = width - right - 1;
  }
  return new Room(row - up, col - left, row + down, col + right);
};
