function Tile(row, col) {
  this._row = row;
  this._col = col;

  this.$_tile = $("<div></div>")
    .addClass("tile")
    .css({
      top: GameMap.tileScale.height * this._row + "px",
      left: GameMap.tileScale.width * this._col + "px",
      width: GameMap.tileScale.width + "px",
      height: GameMap.tileScale.height + "px",
    });

  this._status = "";
}

Tile.prototype._getCssStatusClasses = function () {
  switch (this._status) {
    case "wall":
      return "tileW";
    case "sword":
      return "tileSW";
    case "healingPotion":
      return "tileHP";
    default:
      return null;
  }
};

Tile.prototype._setCssStatusClasses = function () {
  if (this._getCssStatusClasses() !== null) {
    this.$_tile.addClass(this._getCssStatusClasses());
  }
};

Tile.prototype._clearCssStatusClasses = function () {
  if (this._getCssStatusClasses() !== null) {
    this.$_tile.removeClass(this._getCssStatusClasses());
  }
};

Object.defineProperties(Tile.prototype, {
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
  $tile: {
    get: function () {
      return this.$_tile;
    },
  },
  status: {
    get: function () {
      return this._status;
    },
    set: function (status) {
      this._clearCssStatusClasses();
      this._status = status;
      this._setCssStatusClasses();
    },
  },
});
