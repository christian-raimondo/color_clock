let prevMin = -1 // this sets prevMin to -1 and since time can never be -1, it will automatically log the correct minute


// setup() is called once at page-load
function setup() {
  createCanvas(600,600); // make an HTML canvas element width x height pixels
  angleMode(DEGREES);
}

// draw() is called 60 times per second
function draw() {
  
  let hr = hour() % 12; // im doing 12 hour clock so thats why is % 12
  let min = minute();
  let sec = second();
  
  if (min !== prevMin) {
    console.log("Minute:", min);
    prevMin = min; // this logs the minute value to the console every time the minute changes
  }
   
  // the following is for the gradiant background
  
  let topColorStr, bottomColorStr

if (hour() < 3) { // night time 
  topColorStr = "rgb(42,42,93)";
  bottomColorStr = "black";
} 
  else if (hour() < 6) { // starting to lighten up
  topColorStr = "rgb(40,40,105)";
  bottomColorStr = "rgb(91,42,136)";
} 
  else if (hour() < 9) { // sunrise
  topColorStr = "rgb(126,206,255)";
  bottomColorStr = "rgb(228,223,70)";
}
  else if (hour() < 12) { // morning
  topColorStr = "rgb(52,125,252)";
  bottomColorStr = "rgb(155,226,255)";
}
  else if (hour() < 15) { // midday
  topColorStr = "rgb(0,93,255)";
  bottomColorStr = "rgb(91,129,209)";
}
  else if (hour() < 18) {
  topColorStr = "rgb(69,158,235)";
  bottomColorStr = "rgb(225,160,49)";
}
  else if (hour() < 21) { // sunset
  topColorStr = "rgb(239,167,243)";
  bottomColorStr = "rgb(225,160,49)";
}
  else { // night time
  topColorStr = "rgb(91,42,136)";
  bottomColorStr = "rgb(40,40,105)";
}

  // gradient
  let ctx = drawingContext;
  let gradient = ctx.createLinearGradient(0, 0, 0, height);
  gradient.addColorStop(0, topColorStr);
  gradient.addColorStop(1, bottomColorStr);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);
  
  // for the three circles, since the circle for seconds was coded last, it will be drawn on top of the other two
  
  noStroke()
  
  // hours circle
  fill("red");
  let hrAngle = map(hr, 0, 12, 0, 360); // so this function takes hour value ans turns it to degrees
  arc(300, 300, 400, 400, -90, -90 + hrAngle); // for arc, the last two values are start and stop and we start at -90 because the arc starts at positive x-axis

  // minutes circle
  fill("yellow");
  let minAngle = map(min, 0, 60, 0, 360);
  arc(300, 300, 300, 300, -90, -90 + minAngle);

  // seconds circle
  fill("blue");
  let secAngle = map(sec, 0, 60, 0, 360);
  arc(300, 300, 200, 200, -90, -90 + secAngle);

  fill("white");
  textSize(12);
  textFont("Courier New");
  stroke("black");
  strokeWeight(2);
  text("Color Clock:\nBackground matches the sky and changes every three hours!\nBlue circle is seconds, yellow circle is minutes, and red circle is hours :)", 10, 30)
  
}