var img, detector;
var label, x, y, confidence;
var w, h, displayText;

function results(){
  console.log("Image Loaded!");
}

function errors(){
  console.log("Image not Loaded!")
}

function preload(){
  img = loadImage("image1.jpg");
}

function setup() {
  createCanvas(600,500);
  detector = ml5.objectDetector('cocossd', modelLoaded);
  image(img, 0, 0, width, height);
  //Use detect() function to detect objects present in image content.
  detector.detect(img,gotDetections);
}

function modelLoaded() {
  console.log("Model Loaded!");
}

//Define a callback function with two parameters - errors and outcomes.
function gotDetections(error, outcomes){
  if(error){
    console.log("ERROR!");
    console.error(error);
  }
  console.log(outcomes.length + " object detected!!!");
  for(var i = 0;i <outcomes.length; i++){
    var object = outcomes[i];
    label = object.label;
    confidence = (round(object.confidence,2))*100;
    y=round(object.y,2);
    x=round(object.x,2);
    console.log("the object detected was:", label,"at (",+ x + "," + y +")","with a confidence score:",confidence + "%");
    w = object.width;
    h = object.height +10;
    stroke("lime");
    strokeWeight(2);
    noFill();
    rect(x,y,w,h);
    noStroke();
    fill("blue");
    textSize(50);
    displayText=label + " " + confidence + "%";
    text(displayText,x+15,y+50);
  }
}