function Hero(row, col) {
  if (Hero._wasCreated) {
    throw new Error("Only one hero can be created");
  }
  Player.call(this, row, col, "hero"); // Call parent constructor
  this._turnAllowed = false;

  this.$_window = $(window);
  // this._playerTile.onDestroy = this._removeFromMap;

  this._attackPower = 20;
}

Hero.prototype = Object.create(Player.prototype);
Hero.prototype.constructor = Hero;

Hero.prototype._placeOnMap = function () {
  Player.prototype._placeOnMap.call(this);
  var self = this;
  this.$_window.on("keydown", function (event) {
    if (self._turnAllowed) {
      self._turnAllowed = false;
      // event.preventDefault();
      var moved = false;
      switch (event.which) {
        case "W".charCodeAt(0):
          event.preventDefault();
          moved = self._up();
          break;
        case "S".charCodeAt(0):
          event.preventDefault();
          moved = self._down();
          break;
        case "A".charCodeAt(0):
          event.preventDefault();
          moved = self._left();
          break;
        case "D".charCodeAt(0):
          event.preventDefault();
          moved = self._right();
          break;
        case " ".charCodeAt(0):
          event.preventDefault();
          moved = self._attack();
          break;
      }
      if (!moved) {
        self._turnAllowed = true;
      } else {
        TurnController.continueAfterTimeout();
      }
    }
  });
};

Hero.prototype._makeTurn = function () {
  this._turnAllowed = true;
  return false;
};

Hero.prototype._safeMoveOn = function (row, col) {
  var moveRes = Player.prototype._safeMoveOn.call(this, row, col);
  if (!moveRes) {
    return false;
  }
  if (
    GameMap.getTileStatus(this._playerTile.row, this._playerTile.col) ===
    "healingPotion"
  ) {
    this._playerTile.health = 100;
    GameMap.setTileStatus(this._playerTile.row, this._playerTile.col, "empty");
  } else if (
    GameMap.getTileStatus(this._playerTile.row, this._playerTile.col) ===
    "sword"
  ) {
    this._attackPower += 5;
    GameMap.setTileStatus(this._playerTile.row, this._playerTile.col, "empty");
  }
  return moveRes;
};

Hero.prototype._attack = function () {
  var directions = [
    [-1, 0],
    [1, 0],
    [0, -1],
    [0, 1],
    [-1, -1],
    [-1, 1],
    [1, -1],
    [1, 1],
  ];
  var wasAttacked = false;
  for (var i = 0; i < directions.length; i++) {
    var row = this._playerTile.row + directions[i][0];
    var col = this._playerTile.col + directions[i][1];
    if (
      row >= 0 &&
      row < GameMap.fieldSize.height &&
      col >= 0 &&
      col < GameMap.fieldSize.width
    ) {
      if (GameMap.getPlayerStatusAt(row, col) === "monster") {
        GameMap.damagePlayerAt(row, col, this._attackPower);
        wasAttacked = true;
      }
    }
  }
  return wasAttacked;
};

Object.defineProperties(Hero.prototype, {
  turnAllowed: {
    get: function () {
      return this._turnAllowed;
    },
  },
  makeTurn: {
    get: function () {
      return this._makeTurn;
    },
  },
  placeOnMap: {
    get: function () {
      return this._placeOnMap;
    },
  },
  attackPower: {
    get: function () {
      return this._attackPower;
    },
  },
});

Hero._wasCreated = false;

Object.defineProperties(Hero, {
  onRandomEmptyTile: {
    get: function () {
      return this._onRandomEmptyTile;
    },
  },
  wasCreated: {
    get: function () {
      return this._wasCreated;
    },
  },
});

Hero._onRandomEmptyTile = function () {
  var hero = new Hero(0, 0); // Temporary coordinates
  var player = Player._onRandomEmptyTile("hero");
  Object.assign(hero, player);
  return hero;
};
