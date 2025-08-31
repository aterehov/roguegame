function Monster(row, col) {
  Player.call(this, row, col, "monster"); // Call parent constructor
  this._attackPower = 15;
}

Monster.prototype = Object.create(Player.prototype);
Monster.prototype.constructor = Monster;

Monster.prototype._attack = function () {
  var heroAt = TurnController.heroCoords;
  if (
    Static.coordsAreNearby(
      [this._playerTile.row, this._playerTile.col],
      [heroAt.row, heroAt.col]
    )
  ) {
    GameMap.damagePlayerAt(heroAt.row, heroAt.col, this._attackPower);
    return true;
  }
  return false;
};

Monster.prototype._makeTurn = function () {
  var attacked = this._attack();
  if (attacked) {
    return true;
  }
  var heroAt = TurnController.heroCoords;
  var canGo = GameMap.possibleMovesFrom(
    this._playerTile.row,
    this._playerTile.col
  );
  var diffToHero = Static.coordDiff(
    [heroAt.row, heroAt.col],
    [this._playerTile.row, this._playerTile.col]
  );
  var shouldGo = {
    up: false,
    down: false,
    left: false,
    right: false,
  };
  if (diffToHero[0] > 0) {
    shouldGo.down = true;
  } else if (diffToHero[0] < 0) {
    shouldGo.up = true;
  }
  if (diffToHero[1] > 0) {
    shouldGo.right = true;
  } else if (diffToHero[1] < 0) {
    shouldGo.left = true;
  }
  var canAndShouldGo = {
    up: false,
    down: false,
    left: false,
    right: false,
  };
  Object.keys(canGo).forEach(function (dir) {
    canAndShouldGo[dir] = canGo[dir] && shouldGo[dir];
  });
  var canAndShouldGoTrue = Static.truePropsOnly(canAndShouldGo);
  var canGoTrue = Static.truePropsOnly(canGo);
  var finalDir;
  if (Object.keys(canAndShouldGoTrue).length > 0) {
    finalDir = Static.randomItem(Object.keys(canAndShouldGoTrue));
  } else if (Object.keys(canGoTrue).length > 0) {
    finalDir = Static.randomItem(Object.keys(canGoTrue));
  } else {
    return true; // No moves, skip this turn
  }
  switch (finalDir) {
    case "up":
      this._up();
      break;
    case "down":
      this._down();
      break;
    case "left":
      this._left();
      break;
    case "right":
      this._right();
      break;
  }
  return true;
};

Object.defineProperties(Monster.prototype, {
  attackPower: {
    get: function () {
      return this._attackPower;
    },
  },
  makeTurn: {
    get: function () {
      return this._makeTurn;
    },
  },
});

Object.defineProperties(Monster, {
  onRandomEmptyTile: {
    get: function () {
      return this._onRandomEmptyTile;
    },
  },
});

Monster._onRandomEmptyTile = function () {
  var monster = new Monster(0, 0); // Temporary coordinates
  var player = Player._onRandomEmptyTile("monster");
  Object.assign(monster, player);
  return monster;
};
