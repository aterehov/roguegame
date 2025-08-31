function Player(row, col, status) {
  this._playerTile = new PlayerTile(row, col, status);
  this._playerTile.onDestroy = this._removeFromMap.bind(this);
}

Player.prototype._placeOnMap = function () {
  GameMap.placePlayerTile(this._playerTile);
};

Player.prototype._removeFromMap = function () {
  GameMap.removePlayerTileAt(this._playerTile.row, this._playerTile.col);
};

Player.prototype._up = function () {
  if (this._playerTile.row > 0) {
    return this._safeMoveOn(-1, 0);
  }
  return false;
};

Player.prototype._down = function () {
  if (this._playerTile.row < GameMap.fieldSize.height - 1) {
    return this._safeMoveOn(1, 0);
  }
  return false;
};

Player.prototype._left = function () {
  if (this._playerTile.col > 0) {
    return this._safeMoveOn(0, -1);
  }
  return false;
};

Player.prototype._right = function () {
  if (this._playerTile.col < GameMap.fieldSize.width - 1) {
    return this._safeMoveOn(0, 1);
  }
  return false;
};

Player.prototype._safeMoveOn = function (row, col) {
  try {
    this._playerTile.row += row;
    this._playerTile.col += col;
  } catch (e) {
    if (
      Static.stringStartsWith(e.message, "Player tile already placed at") ||
      Static.stringStartsWith(e.message, "Cannot move into wall at")
    ) {
      return false; // Cannot move into other player
    }
    throw e;
  }
  return true;
};

Object.defineProperties(Player.prototype, {
  placeOnMap: {
    get: function () {
      return this._placeOnMap;
    },
  },
  removeFromMap: {
    get: function () {
      return this._removeFromMap;
    },
  },
  up: {
    get: function () {
      return this._up;
    },
  },
  down: {
    get: function () {
      return this._down;
    },
  },
  left: {
    get: function () {
      return this._left;
    },
  },
  right: {
    get: function () {
      return this._right;
    },
  },
  health: {
    get: function () {
      return this._playerTile.health;
    },
  },
  coords: {
    get: function () {
      return {
        row: this._playerTile.row,
        col: this._playerTile.col,
      };
    },
  },
});

Object.defineProperties(Player, {
  onRandomEmptyTile: {
    get: function () {
      return this._onRandomEmptyTile;
    },
  },
});

Player._onRandomEmptyTile = function (status) {
  var coord = Static.randomItem(GameMap.listAllEmptyTileCoords());
  return new Player(coord.row, coord.col, status);
};
