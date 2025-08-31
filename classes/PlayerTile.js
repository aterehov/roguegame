function PlayerTile(row, col, status) {
  Tile.call(this, row, col); // Call parent constructor
  this._clearCssStatusClasses();
  this._status = status;
  this._setCssStatusClasses();

  this._health = 100;
  this.$_healthBar = $("<div></div>")
    .addClass("health")
    .css({
      width: this._health + "%",
    });

  this.$_tile.append(this.$_healthBar);
}

PlayerTile.prototype = Object.create(Tile.prototype);
PlayerTile.prototype.constructor = PlayerTile;

PlayerTile.prototype._getCssStatusClasses = function () {
  switch (this._status) {
    case "hero":
      return "tileP";
    case "monster":
      return "tileE";
    default:
      return Tile.prototype._getCssStatusClasses.call(this);
  }
};

PlayerTile.prototype._updatePosition = function () {
  this.$_tile.css({
    top: GameMap.tileScale.height * this._row + "px",
    left: GameMap.tileScale.width * this._col + "px",
  });
};

PlayerTile.prototype._receiveDamage = function (damage) {
  this.health -= damage;
};

Object.defineProperties(PlayerTile.prototype, {
  row: {
    get: function () {
      return this._row;
    },
    set: function (value) {
      GameMap.movePlayerTile(this._row, this._col, value, this._col);
      this._row = value;
      this._updatePosition();
    },
  },
  col: {
    get: function () {
      return this._col;
    },
    set: function (value) {
      GameMap.movePlayerTile(this._row, this._col, this._row, value);
      this._col = value;
      this._updatePosition();
    },
  },
  status: {
    get: function () {
      return this._status;
    },
  },
  health: {
    get: function () {
      return this._health;
    },
    set: function (value) {
      this._health = value;
      if (this._health < 0) {
        this._health = 0;
      }
      this.$_healthBar.css({
        width: this._health + "%",
      });
      if (this._health === 0 && this._onDestroy) {
        this._onDestroy();
      }
    }, // TODO: make health setter that updates health bar
  },
  onDestroy: {
    set: function (callback) {
      this._onDestroy = callback;
    },
  },
  receiveDamage: {
    get: function () {
      return this._receiveDamage;
    },
  },
});
