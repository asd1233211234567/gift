/*
* FlowerJS
*
* Copyright (c) 2014 Masashi Okada
*
* Released under the MIT license
*/

(function(window) {

var Flower = function(stage, x, y, size, color) {
  this.stage = stage;
  this.x = x;
  this.y = y;
  this.size = size;
  this.color = color;
  this.initialize();
}
var p = Flower.prototype;

p.initialize = function() {
  this.container = new createjs.Container();
  this.stage.addChild(this.container);
  this.container.x = this.x;
  this.container.y = this.y;

  this.shape = new createjs.Shape();
  this.container.addChild(this.shape);

  this.petalNum = 10;
  this.petalSize = this.size;
  this.centerSize = this.size / 4;
}

p.draw = function() {
  this.shape.graphics.clear();
  this.shape.graphics.beginFill(this.color);
  for (var i=0; i<this.petalNum; i++) {
    this.shape.graphics.drawEllipse(
      Math.cos(createjs.Matrix2D.DEG_TO_RAD * (360 / this.petalNum * i)) * this.petalSize / 2,
      Math.sin(createjs.Matrix2D.DEG_TO_RAD * (360 / this.petalNum * i)) * this.petalSize / 2,
      this.petalSize,
      this.petalSize / 3
    );
  }
  this.shape.graphics.beginFill("yellow");
  this.shape.graphics.drawCircle(0, 0, this.centerSize);
}

window.Flower = Flower;
}(window));

(function(window) {

var FlowerRnd = function(stage, x, y, size, color) {
  this.stage = stage;
  this.x = x;
  this.y = y;
  this.size = size;
  this.color = color;
  this.initialize();
}
var p = FlowerRnd.prototype;

p.initialize = function() {
  this.container = new createjs.Container();
  this.stage.addChild(this.container);
  this.container.x = this.x;
  this.container.y = this.y;

  this.shape = new createjs.Shape();
  this.container.addChild(this.shape);

  this.petalNum = Math.random()*10+5;
  this.petalSize = this.size * (Math.random()*0.5+0.5);
  this.centerSize = this.size / 4 * (Math.random()*0.5+0.5);
}

p.draw = function() {
  this.shape.graphics.clear();
  this.shape.graphics.beginFill(this.color);
  for (var i=0; i<this.petalNum; i++) {
    this.shape.graphics.drawEllipse(
      Math.cos(createjs.Matrix2D.DEG_TO_RAD * (360 / this.petalNum * i)) * this.petalSize / 2,
      Math.sin(createjs.Matrix2D.DEG_TO_RAD * (360 / this.petalNum * i)) * this.petalSize / 2,
      this.petalSize,
      this.petalSize / 3
    );
  }
  this.shape.graphics.beginFill("yellow");
  this.shape.graphics.drawCircle(0, 0, this.centerSize);
}

window.FlowerRnd = FlowerRnd;
}(window));

(function(window) {

var Sunflower = function(stage, x, y, size, color) {
  this.stage = stage;
  this.x = x;
  this.y = y;
  this.size = size;
  this.color = color;
  this.initialize();
}
var p = Sunflower.prototype;

p.initialize = function() {
  this.container = new createjs.Container();
  this.stage.addChild(this.container);
  this.container.x = this.x;
  this.container.y = this.y;

  this.shape = new createjs.Shape();
  this.container.addChild(this.shape);

  this.petalNum = 20;
  this.petalSize = this.size;
  this.centerSize = this.size / 2;
}

p.draw = function() {
  this.shape.graphics.clear();
  this.shape.graphics.beginFill(this.color);
  for (var i=0; i<this.petalNum; i++) {
    this.shape.graphics.drawEllipse(
      Math.cos(createjs.Matrix2D.DEG_TO_RAD * (360 / this.petalNum * i)) * this.petalSize / 2,
      Math.sin(createjs.Matrix2D.DEG_TO_RAD * (360 / this.petalNum * i)) * this.petalSize / 2,
      this.petalSize,
      this.petalSize / 8
    );
  }
  this.shape.graphics.beginFill("#51210B");
  this.shape.graphics.drawCircle(0, 0, this.centerSize);
}

window.Sunflower = Sunflower;
}(window));