let player;
let chao;
let moedasColetadas = 0;
const worldWidth = 2000;

let grupoMoedas;
let grupoPlataformas;

let moedasPosicoes; 
let plataformasPosicoes;

let idle, walk, run;
let coin;
let backgroundimg;
let plataformaimg;
let quantidadedeMoedas;
let estadodeJogo = "play"

function preload(){
  moedasPosicoes = loadJSON("moedas.json");
  plataformasPosicoes = loadJSON("plataformas.json")

  idle = loadAnimation("assets/idle/idle_0.png",
                       "assets/idle/idle_1.png",
                       "assets/idle/idle_2.png",
                       "assets/idle/idle_3.png",)
  walk = loadAnimation("assets/walk/walk_0.png",
                      "assets/walk/walk_1.png",
                      "assets/walk/walk_2.png",
                      "assets/walk/walk_3.png",
                      "assets/walk/walk_4.png",
                      "assets/walk/walk_5.png");
  run = loadAnimation("assets/run/run_0.png",
                      "assets/run/run_1.png",
                      "assets/run/run_2.png",
                      "assets/run/run_3.png",
                      "assets/run/run_4.png",
                      "assets/run/run_5.png");
  coin = loadAnimation("assets/coin/coin_00.png",
                       "assets/coin/coin_01.png",
                       "assets/coin/coin_02.png",
                       "assets/coin/coin_03.png",
                       "assets/coin/coin_04.png",
                       "assets/coin/coin_05.png",
                       "assets/coin/coin_06.png",
                       "assets/coin/coin_07.png",
                       "assets/coin/coin_08.png",
                       "assets/coin/coin_09.png",
                       "assets/coin/coin_10.png",
                       "assets/coin/coin_11.png",
                       "assets/coin/coin_12.png",
                       "assets/coin/coin_13.png");

                       backgroundimg = loadImage("assets/mapa.png");
                       plataformaimg = loadImage("assets/plataforma.png")
                       
}




function setup() {
  createCanvas(800, 600);
  
  player = createSprite(100, 300, 50,50);
  player.addAnimation("idle", idle);
  player.addAnimation("walk", walk);
  player.addAnimation("run", run);
  player.scale = 2;
  player.setCollider("rectangle", 0,-6, 30, 45 );
  chao = createSprite(worldWidth/2, 575, worldWidth,50);
  chao.visible = false;

  grupoMoedas = new Group();
  grupoPlataformas = new Group();

  const moedasArray = Object.values(moedasPosicoes)
  const plataformasArray = Object.values(plataformasPosicoes)

  quantidadedeMoedas = moedasArray.length;

  for(let i = 0; i < moedasArray.length; i++){
    let posicao = moedasArray[i];
    let moeda = createSprite(posicao.x, posicao.y, 15, 20);
    moeda.addAnimation("coin", coin);
    moeda.scale = 1.4;
    grupoMoedas.add(moeda);
  }
    for(let i = 0; i < plataformasArray.length; i++){
    let dados = plataformasArray[i];
    let plataforma = createSprite(dados.x, dados.y, dados.w, dados.h);
    plataforma.addImage(plataformaimg);
    plataforma.scale = 0.2
    grupoPlataformas.add(plataforma);
}
}
function draw() {
  background("black");
 if (estadodeJogo == "play"){
  moveCamera();
  movePlayer();
  gameWin();
  // gravidade
  player.velocity.y += 0.7;



  player.collide(chao);
  
  player.overlap(grupoMoedas, coletarMoeda);
  player.collide(grupoPlataformas)

  fill("lightblue");
  image(backgroundimg, 0, -120, worldWidth*1.5, 630*1.5);
  drawSprites();

  camera.off()
  fill("black");
  textSize(20);
  text("Moedas : " + moedasColetadas, 20, 50);
  camera.on();
 }
 else if(estadodeJogo == "win"){
  textSize(40);
  fill("white");
  text(`Você coletou todas as ${quantidadedeMoedas} moedas \nVitória`, 150,300)
 }
}

function movePlayer() {
    if(keyDown(LEFT_ARROW) || keyDown('A')){
    if(player.position.x > 25){
    player.position.x -=8;
    player.changeAnimation("walk")
    player.mirrorX(-1);

    if (keyDown("SHIFT")){
      player.position.x -= 10;
      player.changeAnimation("run")
    }
    }
  }

    if(keyDown(RIGHT_ARROW) || keyDown('D')){
    if(player.position.x < worldWidth - 25){
    player.position.x +=8;
        player.changeAnimation("walk")
        player.mirrorX(1);


    if (keyDown("SHIFT")){
      player.position.x += 10;
      player.changeAnimation("run")
    }
    }
  }

  if (!(keyDown(RIGHT_ARROW) || keyDown('D')) && !(keyDown(LEFT_ARROW) || keyDown('A'))){
    player.changeAnimation("idle");
  }

  if(keyDown('SPACE') && (player.collide(chao) || player.collide(grupoPlataformas))){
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
function gameWin(){
  if (moedasColetadas == quantidadedeMoedas){
    estadodeJogo = "win";
  }
}
