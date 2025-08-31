function GameMap() {}

GameMap.$_field = $(".field");
GameMap._fieldSize = {
  _width: 40,
  _height: 24,

  get width() {
    return this._width;
  },
  get height() {
    return this._height;
  },
};

GameMap._objectCount = {
  _swords: 2,
  _healingPotions: 10,

  get swords() {
    return this._swords;
  },
  get healingPotions() {
    return this._healingPotions;
  },
};

Object.defineProperties(GameMap, {
  tileScale: {
    get: function () {
      return GameMap._tileScale;
    },
  },
  fieldSize: {
    get: function () {
      return this._fieldSize;
    },
  },
  setTileStatus: {
    get: function () {
      return GameMap._setTileStatus;
    },
  },
  getTileStatus: {
    get: function () {
      return GameMap._getTileStatus;
    },
  },
  listAllEmptyTileCoords: {
    get: function () {
      return GameMap._listAllEmptyTileCoords;
    },
  },
  objectCount: {
    get: function () {
      return this._objectCount;
    },
  },
  placePlayerTile: {
    get: function () {
      return GameMap._placePlayerTile;
    },
  },
  getPlayerTileStatus: {
    get: function () {
      return GameMap._getPlayerTileStatus;
    },
  },
  movePlayerTile: {
    get: function () {
      return GameMap._movePlayerTile;
    },
  },
  damagePlayerAt: {
    get: function () {
      return GameMap._damagePlayerAt;
    },
  },
  getPlayerStatusAt: {
    get: function () {
      return GameMap._getPlayerStatusAt;
    },
  },
  removePlayerTileAt: {
    get: function () {
      return GameMap._removePlayerTileAt;
    },
  },
  possibleMovesFrom: {
    get: function () {
      return GameMap._possibleMovesFrom;
    },
  },
  canAttackFrom: {
    get: function () {
      return GameMap._canAttackFrom;
    },
  },
});

GameMap.init = function () {
  GameMap._tileScale = {
    _width: GameMap.$_field.width() / GameMap._fieldSize.width,
    _height: GameMap.$_field.height() / GameMap._fieldSize.height,

    get width() {
      return this._width;
    },
    get height() {
      return this._height;
    },
  };

  GameMap._tiles = [];
  GameMap.$_field.empty();

  for (var i = 0; i < GameMap._fieldSize._height; ++i) {
    GameMap._tiles.push([]);
  }
  for (var i = 0; i < GameMap._fieldSize._height; ++i) {
    for (var j = 0; j < GameMap._fieldSize._width; ++j) {
      var tile = new Tile(i, j);
      GameMap._placeTile(tile);
    }
  }

  for (var i = 0; i < GameMap._fieldSize._height; ++i) {
    for (var j = 0; j < GameMap._fieldSize._width; ++j) {
      GameMap._setTileStatus(i, j, "wall");
    }
  }

  GameMap._tracks = [];
  var rowTrackCount = Static.randomInt(3, 5);
  var colTrackCount = Static.randomInt(3, 5);
  for (var i = 0; i < rowTrackCount; ++i) {
    var track = Track.createRandomRow();
    while (track.equalsAny(GameMap._tracks)) {
      track = Track.createRandomRow();
    }
    GameMap._tracks.push(track);
  }
  for (var i = 0; i < colTrackCount; ++i) {
    var track = Track.createRandomCol();
    while (track.equalsAny(GameMap._tracks)) {
      track = Track.createRandomCol();
    }
    GameMap._tracks.push(track);
  }

  GameMap._tracks.forEach(function (track) {
    GameMap._drawTrack(track);
  });

  GameMap._rooms = [];
  var roomCount = Static.randomInt(5, 10);
  var coords;
  var coordsReloadNeeded = true;
  for (var i = 0; i < roomCount; ++i) {
    if (coordsReloadNeeded) {
      coords = GameMap._listAllEmptyTileCoords();
      coordsReloadNeeded = false;
    }
    var coord = Static.randomItem(coords);
    var room = Room.randomOnCoords(coord.row, coord.col);
    if (room._fullyIntersectsWithAny(GameMap._rooms)) {
      --i;
      continue;
    }
    GameMap._rooms.push(room);
    GameMap._drawRoom(room);
    coordsReloadNeeded = true;
  }

  for (var i = 0; i < GameMap._objectCount._swords; ++i) {
    var coord = Static.randomItem(GameMap._listAllEmptyTileCoords());
    GameMap._setTileStatus(coord.row, coord.col, "sword");
  }
  for (var i = 0; i < GameMap._objectCount._healingPotions; ++i) {
    var coord = Static.randomItem(GameMap._listAllEmptyTileCoords());
    GameMap._setTileStatus(coord.row, coord.col, "healingPotion");
  }

  GameMap._playerTiles = [];
  for (var i = 0; i < GameMap._fieldSize._height; ++i) {
    GameMap._playerTiles.push([]);
  }
};

GameMap._drawRoom = function (room) {
  for (var r = room.startRow; r <= room.endRow; ++r) {
    for (var c = room.startCol; c <= room.endCol; ++c) {
      GameMap._setTileStatus(r, c, "empty");
    }
  }
};

GameMap._placeTile = function (tile) {
  if (GameMap._tiles[tile.row][tile.col] !== undefined) {
    throw new Error("Tile already placed at " + tile.row + ", " + tile.col);
  }
  GameMap._tiles[tile.row][tile.col] = tile;
  GameMap.$_field.append(tile.$tile);
};

GameMap._placePlayerTile = function (playerTile) {
  if (GameMap._playerTiles[playerTile.row][playerTile.col] !== undefined) {
    throw new Error(
      "Player tile already placed at " + playerTile.row + ", " + playerTile.col
    );
  }
  GameMap._playerTiles[playerTile.row][playerTile.col] = playerTile;
  GameMap.$_field.append(playerTile.$tile);
};

/* This only moves the position inside player tiles map. Screen position is not changed. */
GameMap._movePlayerTile = function (oldRow, oldCol, newRow, newCol) {
  if (oldRow == newRow && oldCol == newCol) {
    return;
  }
  if (GameMap._playerTiles[newRow][newCol] !== undefined) {
    throw new Error("Player tile already placed at " + newRow + ", " + newCol);
  }
  if (GameMap._tiles[newRow][newCol].status === "wall") {
    throw new Error("Cannot move into wall at " + newRow + ", " + newCol);
  }
  GameMap._playerTiles[newRow][newCol] = GameMap._playerTiles[oldRow][oldCol];
  GameMap._playerTiles[oldRow][oldCol] = undefined;
};

GameMap._getPlayerStatusAt = function (row, col) {
  if (GameMap._playerTiles[row][col] === undefined) {
    return "noplayer";
  }
  return GameMap._playerTiles[row][col].status;
};

GameMap._damagePlayerAt = function (row, col, damage) {
  if (GameMap._playerTiles[row][col] !== undefined) {
    GameMap._playerTiles[row][col].receiveDamage(damage);
  }
};

GameMap._canAttackFrom = function (row, col) {
  var status = GameMap._getPlayerStatusAt(row, col);
  if (status === "noplayer") {
    throw new Error("No player at " + row + ", " + col);
  }
  var diffs = [
    [-1, -1],
    [-1, 0],
    [-1, 1],
    [0, -1],
    [0, 1],
    [1, -1],
    [1, 0],
    [1, 1],
  ];
  var can = false;
  diffs.forEach(function (diff) {
    var newRow = row + diff[0];
    var newCol = row + diff[1];
    if (
      newRow >= 0 &&
      newRow < GameMap._fieldSize._height &&
      newCol >= 0 &&
      newCol < GameMap._fieldSize._width &&
      GameMap._getPlayerStatusAt(newRow, newCol) !== status
    ) {
      can = true;
    }
  });
  return can;
};

GameMap._possibleMovesFrom = function (row, col) {
  if (GameMap._getTileStatus(row, col) === "wall") {
    throw new Error("Trying to get possible moves from a wall");
  }
  var diffs = [
    [[1, 0], "down"],
    [[-1, 0], "up"],
    [[0, 1], "right"],
    [[0, -1], "left"],
  ];
  var res = {
    up: false,
    down: false,
    left: false,
    right: false,
  };
  diffs.forEach(function (diff) {
    var coords = [row + diff[0][0], col + diff[0][1]];
    if (
      coords[0] < 0 ||
      coords[0] >= GameMap._fieldSize._height ||
      coords[1] < 0 ||
      coords[1] >= GameMap._fieldSize._width ||
      GameMap._getTileStatus(coords[0], coords[1]) === "wall" ||
      GameMap._getPlayerStatusAt(coords[0], coords[1]) !== "noplayer"
    ) {
      return; // Cannot move there, doing nothing
    }
    res[diff[1]] = true;
  });
  return res;
};

GameMap._removePlayerTileAt = function (row, col) {
  if (GameMap._playerTiles[row][col] === undefined) {
    throw new Error("No player tile at " + row + ", " + col);
  }
  GameMap._playerTiles[row][col].$tile.remove();
  GameMap._playerTiles[row][col] = undefined;
};

GameMap._drawTrack = function (track) {
  if (track.row !== null) {
    for (var j = 0; j < GameMap._fieldSize._width; ++j) {
      GameMap._setTileStatus(track.row, j, "empty");
    }
  } else if (track.col !== null) {
    for (var i = 0; i < GameMap._fieldSize._height; ++i) {
      GameMap._setTileStatus(i, track.col, "empty");
    }
  }
};

GameMap._setTileStatus = function (row, col, status) {
  if (GameMap._tiles[row][col] === undefined) {
    throw new Error("No tile at " + row + ", " + col);
  }
  GameMap._tiles[row][col].status = status;
};

GameMap._getTileStatus = function (row, col) {
  if (GameMap._tiles[row][col] === undefined) {
    throw new Error("No tile at " + row + ", " + col);
  }
  return GameMap._tiles[row][col].status;
};

GameMap._getPlayerTileStatus = function (row, col) {
  if (GameMap._playerTiles[row][col] === undefined) {
    return "empty";
  }
  return GameMap._playerTiles[row][col].status;
};

GameMap._listAllEmptyTileCoords = function () {
  var coords = [];
  for (var i = 0; i < GameMap._fieldSize._height; ++i) {
    for (var j = 0; j < GameMap._fieldSize._width; ++j) {
      if (
        GameMap._getTileStatus(i, j) === "empty" &&
        (GameMap._playerTiles === undefined || // no players on the map yet
          GameMap._getPlayerTileStatus(i, j) === "empty")
      ) {
        coords.push({ row: i, col: j });
      }
    }
  }
  return coords;
};
