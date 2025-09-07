// サンプルスケッチ：マウス追従とアニメーション

function setup() {
    // Create canvas and attach to container
    let canvas = createCanvas(800, 600);
    canvas.parent('sketch-container');
    
    // Set background
    background(220);
}

function draw() {
    // Clear background
    background(220);
    
    // Draw a circle that follows the mouse
    fill(255, 100, 100);
    ellipse(mouseX, mouseY, 50, 50);
    
    // Draw some animated elements
    fill(100, 100, 255);
    let x = width/2 + cos(frameCount * 0.02) * 100;
    let y = height/2 + sin(frameCount * 0.02) * 100;
    ellipse(x, y, 30, 30);
    
    // Draw frame rate
    fill(0);
    textSize(16);
    text(`FPS: ${floor(frameRate())}`, 10, 20);
    text(`Frame: ${frameCount}`, 10, 40);
    text('Move mouse to interact!', 10, height - 20);
    text('Current: sketches/sample/sketch.js', 10, height - 40);
}