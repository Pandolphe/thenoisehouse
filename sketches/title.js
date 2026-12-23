let textShader;

let width = window.innerWidth;
let height = 112;

async function setup() {
  let canvas = document.getElementById("title-canvas");
  createCanvas(width, height, canvas);
  //font = await loadFont('/assets/goldentypeitc-bold.ttf');
  //textFont(font);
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
    [x + random(0, 7/width) + 0.01*noise(y,time/10), y + 0.03*noise(x,time)]
  );

  filterColor.set(result);
  filterColor.end();
}

function draw() {
  width = window.innerWidth;
  resizeCanvas(width, height);

  background(0);
  fill(255);
  textSize(60);

  text("THE NOISE HOUSE", width/2, height/2)
  filter(textShader);
}
