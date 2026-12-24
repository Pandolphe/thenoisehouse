let textShader;

let cwidth = window.innerWidth;
let cheight = 112;

async function setup() {
  let canvas = document.getElementById("title-canvas");
  createCanvas(cwidth, cheight, canvas);
  console.log("before loadFont");/*
  font = await loadFont('./assets/goldentypeitc-bold.ttf');
  console.log("after loadFont");
  textFont(font);*/
  textSize(50);
  textAlign(CENTER, CENTER);

  textShader = buildFilterShader(noiseFilter);
  frameRate(30);
}

function noiseFilter() {
  // filterColor is an example of a *hook* in a strands shader, which
  // lets you control different parts of the shader's job
  filterColor.begin();

  let x = filterColor.texCoord[0];
  let y = filterColor.texCoord[1];

  let time = frameCount/30;

  let result = getTexture(
    filterColor.canvasContent,
    [x + randomGaussian(0, 2/width) + 0.03*noise(x, y/20 + time/10), y + 0.03*noise(x,time)]
  );

  filterColor.set(result);
  filterColor.end();
}

function draw() {
  cwidth = window.innerWidth;
  resizeCanvas(cwidth, cheight);

  background(0);
  fill(255);
  textSize(60);

  text("THE NOISE HOUSE", cwidth/2, cheight/2)
  filter(textShader);
}
