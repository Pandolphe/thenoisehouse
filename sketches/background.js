let BackgroundShader;

let width = window.innerWidth;
let height = 0;
let body = document.body,
    html = document.documentElement;

function setup() {
  let canvas = document.getElementById("background-canvas");


  height = Math.max( body.scrollHeight, body.offsetHeight,
    html.clientHeight, html.scrollHeight, html.offsetHeight);

  createCanvas(width, height, canvas);
  BackgroundShader = buildFilterShader(subtleNoise);
}

//function to

// This function is p5.strands code: it's like JavaScript, but
// where you can write vectors as arrays and use math oeprators on them
function biNoise() {
  // filterColor is an example of a *hook* in a strands shader, which
  // lets you control different parts of the shader's job
  filterColor.begin();

  let outColor;


  let x = filterColor.texCoord[0];
  let y = filterColor.texCoord[1];

  if (noise(100 * x + y) + noise(x + 1000 * y) < 1) {
    if (random(0, 1) < 0.9) {
      outColor = color(0);
    } else {
      outColor = color(230);
    }

  } else {
    outColor = color(230);
  }

  filterColor.set(outColor);
  filterColor.end();
}

function subtleNoise() {
  filterColor.begin();

  let x = filterColor.texCoord[0];
  let y = filterColor.texCoord[1];

  let outColor = color(0);/*
  if (random(0, 1) < 0.999) {
    outColor = color(0);
  } else {
    outColor = color(255);
  }*/
  let r = (noise(x*width/10, y*height/10, frameCount/100) + noise(x*width/100, y*height/100+453, frameCount/100+453))/2;
  if (r > 0.8) {
    outColor.r += random(0, 0.8);
    outColor.g += random(0, 0.8);
    outColor.b += random(0, 0.8);
  }


  filterColor.set(outColor);
  filterColor.end();
}

function draw() {
  width = window.innerWidth;
  console.log("height1");
  height = Math.max( body.scrollHeight, body.offsetHeight, html.clientHeight, html.scrollHeight, html.offsetHeight);
  console.log("height2");
  resizeCanvas(width, height);
  filter(BackgroundShader);
}
