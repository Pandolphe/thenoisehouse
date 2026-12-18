let ditherGradientShader;

console.log("bck");
addEventListener("resize", (event) => { setup() })
addEventListener("fullscreenchange", (event) => { setTimeout(setup, 1) })

function setup() {
  console.log("srioghfghk");
  let canvas = document.getElementById("background-canvas");

  var body = document.body,
      html = document.documentElement;
  var height = Math.min( body.scrollHeight, body.offsetHeight,
    html.clientHeight, html.scrollHeight, html.offsetHeight);

  createCanvas(window.innerWidth, height, canvas);
  ditherGradientShader = buildFilterShader(ditherGradient);
}

//function to

// This function is p5.strands code: it's like JavaScript, but
// where you can write vectors as arrays and use math oeprators on them
function ditherGradient() {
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
      outColor = color(255);
    }

  } else {
    outColor = color(255);
  }

  filterColor.set(outColor);
  filterColor.end();
}

function draw() {
  filter(ditherGradientShader);
}
