let player;
let chao;
let moedasColetadas = 0;
const worldWidth = 2000;

let grupoMoedas;
const moedasPosicoes = [200, 400, 600, 800, 1000, 1200, 1400, 1600];

function setup() {
  createCanvas(800, 600);

  player = createSprite(100, 300, 50,50);
  player.shapeColor = "lightgreen";
  chao = createSprite(worldWidth/2, 575, worldWidth,50);

  grupoMoedas = new Group();

  for(let i = 0; i < moedasPosicoes.length; i++){
    let moeda = createSprite(moedasPosicoes[i], 400, 20, 20);
    moeda.shapeColor = "yellow";
    grupoMoedas.add(moeda);
  }
}

function draw() {
  background("black");

  moveCamera();
  movePlayer();

  // gravidade
  player.velocity.y += 0.7;



  player.collide(chao);
  
  player.overlap(grupoMoedas, coletarMoeda);

  fill("lightblue");
  rect(0, 0, worldWidth, 600)
  drawSprites();

  camera.off()
  fill("black");
  textSize(20);
  text("Moedas : " + moedasColetadas, 20, 50);
  camera.on();
}

function movePlayer() {
    if(keyDown(LEFT_ARROW) || keyDown('A')){
    if(player.position.x > 25){
    player.position.x -=10;
    }
  }

    if(keyDown(RIGHT_ARROW) || keyDown('D')){
    if(player.position.x < worldWidth - 25){
    player.position.x +=10;
    }
  }

  if(keyDown('SPACE') && player.collide(chao)){
    player.velocity.y = -15;
  }
}

function moveCamera() {
    camera.position.x = player.position.x + 300

  camera.position.x = constrain(camera.position.x, width/2, worldWidth - width/2);
}

function coletarMoeda(player, moeda){
  moeda.remove();
  moedasColetadas += 1;
}
