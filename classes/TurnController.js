function TurnController() {}

TurnController._players = [];
TurnController._gameStarted = false;
TurnController._gameFinished = false;
TurnController._currentPlayer = 0;
TurnController._turnTimeout = 100;

Object.defineProperties(TurnController, {
  gameStarted: {
    get: function () {
      return TurnController._gameStarted;
    },
  },
  gameFinished: {
    get: function () {
      return TurnController._gameFinished;
    },
  },
  currentPlayer: {
    get: function () {
      return TurnController._currentPlayer;
    },
  },
  turnTimeout: {
    get: function () {
      return TurnController._turnTimeout;
    },
  },
  continueAfterTimeout: {
    get: function () {
      return TurnController._continueAfterTimeout;
    },
  },
  addPlayer: {
    get: function () {
      return TurnController._addPlayer;
    },
  },
  hero: {
    get: function () {
      return TurnController._hero;
    },
    set: function (value) {
      if (TurnController._hero !== undefined) {
        throw new Error("Hero is already set");
      }
      TurnController._hero = value;
    },
  },
  heroCoords: {
    get: function () {
      return TurnController._hero.coords;
    },
  },
});

TurnController._addPlayer = function (player) {
  if (TurnController._gameStarted) {
    throw new Error("Cannot add player after the game has started");
  }
  TurnController._players.push(player);
};

TurnController._continueAfterTimeout = function () {
  setTimeout(TurnController._continueGame, TurnController._turnTimeout);
};

TurnController._prepareNextTurn = function () {
  ++TurnController._currentPlayer;
  if (TurnController._currentPlayer >= TurnController._players.length) {
    TurnController._currentPlayer = 0;
  }
};

TurnController._continueGame = function () {
  if (TurnController._gameFinished) {
    throw new Error("Cannot continue a finished game");
  }
  if (!TurnController._gameStarted) {
    TurnController._gameStarted = true;
  }
  if (TurnController._hero.health <= 0) {
    alert("Игра окончена! Вы проиграли.");
    TurnController._gameFinished = true;
    return;
  }
  var anyMonstersAlive = false;
  for (var i = 0; i < TurnController._players.length; ++i) {
    if (
      TurnController._players[i] !== TurnController._hero &&
      TurnController._players[i].health > 0
    ) {
      anyMonstersAlive = true;
      break;
    }
  }
  if (!anyMonstersAlive) {
    alert("Поздравляем! Вы выиграли!");
    TurnController._gameFinished = true;
    return;
  }
  // while (true) {
  while (TurnController._players[TurnController._currentPlayer].health <= 0) {
    TurnController._prepareNextTurn(); // skip players with no health left
  }
  var coords = TurnController._players[TurnController._currentPlayer].coords;
  var canMove =
    Object.keys(
      Static.truePropsOnly(GameMap.possibleMovesFrom(coords.row, coords.col))
    ).length > 0;
  var canAttack = GameMap.canAttackFrom(coords.row, coords.col);
  if (!(canMove || canAttack)) {
    TurnController._prepareNextTurn();
    TurnController._continueAfterTimeout();
    return;
  }
  var turnWasMade =
    TurnController._players[TurnController._currentPlayer].makeTurn();
  TurnController._prepareNextTurn();
  if (!turnWasMade) {
    return; // Game will continue when this method is called again
  }
  TurnController._continueAfterTimeout();
  // }
};
