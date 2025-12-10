function setup() {
  let canvas = createCanvas(320, 500);
  canvas.parent('mydrawing');
}

function draw() {
  background(220);
  
  
  ellipse(160,250,300)
  
  push()
  fill(238,204,119)
  ellipse(230,250,100)
  ellipse(160,330,100)
  ellipse(160,160,100)
  ellipse(90,250,100)
  ellipse(160,250,100)
  pop()
  
}