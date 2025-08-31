$(function () {
  GameMap.init();
  var hero = Hero.onRandomEmptyTile();
  hero.placeOnMap();
  TurnController.addPlayer(hero);
  TurnController.hero = hero;
  var monsters = [];
  for (var i = 0; i < 10; ++i) {
    var monster = Monster.onRandomEmptyTile();
    monsters.push(monster);
    monster.placeOnMap();
    TurnController.addPlayer(monster);
  }
  TurnController.continueAfterTimeout();
});
