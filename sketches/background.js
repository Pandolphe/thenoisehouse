let BackgroundShader;

let cwidth = window.innerWidth;
let cheight = 0;
let body = document.body,
  html = document.documentElement;



function setup() {
  let canvas = document.getElementById("background-canvas");


  cheight = Math.max( body.scrollHeight, body.offsetHeight,
    html.clientHeight, html.scrollHeight, html.offsetHeight);

  createCanvas(cwidth, cheight, canvas);



  const d = new Date();
  let day = d.getDate();
  if (day % 2 == 0) {
    BackgroundShader = buildFilterShader(biNoise);
  } else {
    BackgroundShader = buildFilterShader(subtleNoise);
  }
}

//function to

// This function is p5.strands code: it's like JavaScript, but
// where you can write vectors as arrays and use math oeprators on them
function biNoise() {
  // filterColor is an example of a *hook* in a strands shader, which
  // lets you control different parts of the shader's job

  let width_uniform = uniformFloat(() => cwidth);
  let height_uniform = uniformFloat(() => cheight);

  filterColor.begin();

  let outColor = color(0);


  let x = (filterColor.texCoord[0]*width_uniform) /1000;
  let y = (filterColor.texCoord[1]*height_uniform) /1000;

  if (noise(100 * x + y, frameCount/200) + noise(x + 1000 * y) < 1) {
    outColor = color(230);

  } else {
    outColor.r += random(0, 0.1);
    outColor.g += random(0, 0.1);
    outColor.b += random(0, 0.1);
  }
/*
  if (random(0, 1) < 0.9999999) {
    outColor = color(230);
  } else {
    outColor = color(0);
  }*/

  filterColor.set(outColor);
  filterColor.end();
}

function subtleNoise() {
  filterColor.begin();

  let width_uniform = uniformFloat(() => cwidth);
  let height_uniform = uniformFloat(() => cheight);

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
  cwidth = window.innerWidth;
  cheight = Math.max( body.scrollHeight, body.offsetHeight, html.clientHeight, html.scrollHeight, html.offsetHeight);
  resizeCanvas(cwidth, cheight);
  filter(BackgroundShader);
}
