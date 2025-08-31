function Track(row, col) {
  if (row === null && col === null) {
    throw new Error("Track constructor: row or col must be specified");
  }
  if (row !== null && col !== null) {
    throw new Error(
      "Track constructor: only one of row or col must be specified"
    );
  }
  this._row = row;
  this._col = col;
}

Track.prototype.equals = function (other) {
  return this.row === other.row && this.col === other.col;
};

Track.prototype.equalsAny = function (array) {
  for (var i = 0; i < array.length; ++i) {
    if (this.equals(array[i])) {
      return true;
    }
  }
  return false;
};

Object.defineProperties(Track.prototype, {
  row: {
    get: function () {
      return this._row;
    },
  },
  col: {
    get: function () {
      return this._col;
    },
  },
});

Track.createRandom = function () {
  return Math.random() < 0.5
    ? Track.createRandomRow()
    : Track.createRandomCol();
};

Track.createRandomRow = function () {
  return new Track(Static.randomInt(0, GameMap.fieldSize.height), null);
};

Track.createRandomCol = function () {
  return new Track(null, Static.randomInt(0, GameMap.fieldSize.width));
};
