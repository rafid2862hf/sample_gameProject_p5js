/*

Game project part 7: make it awesome

FEATURE IMPLIMANTATIONS

- Player interaction
- Canyons & Coins interaction 
- A scrollable game world 
- Score and lives counters 
- Game over states

- Copy your game project code into this file
- for the p5.Sound library look here https://p5js.org/reference/#/libraries/p5.sound
- for finding cool sounds perhaps look here
https://freesound.org/


*/

var gameChar_x;
var gameChar_y;
var floorPos_y;

var isLeft;
var isRight;
var isPlummeting;
var isFalling;

var tree_x;
var treePos_y;

var cloud;
var cloud_x;

var mountain1;
var mountain2;
var mountain3;
var mountain_x;

var cameraPosX;
var game_score;
var flagpole;
var lives;

var platforms = [];
var enemies = [];

var jumpSound;
var collectSound;
var fallSound;
var gameOverSound;
var levelSuccessSound;
var gameBackgroundSound;

var levelSoundPlayed;
var gameOverSoundPlayed;

function preload()
{
    soundFormats('mp3','wav');
    
    //load sounds assets here
    gameBackgroundSound = loadSound('assets/background.mp3');
    gameBackgroundSound.setVolume(0.1);
    
    jumpSound = loadSound('assets/jump.mp3'); 
    jumpSound.setVolume(0.3);
        
    collectSound = loadSound('assets/collect.mp3');
    collectSound.setVolume(0.3);
        
    fallSound = loadSound('assets/fall.mp3');
    fallSound.setVolume(0.3);
        
    gameOverSound = loadSound('assets/gameover.mp3');
    gameOverSound.setVolume(0.3);
        
    levelSuccessSound = loadSound('assets/levelcompletebd.mp3');
    levelSuccessSound.setVolume(0.3);
    
}

function setup()
{
    createCanvas(1024, 576);
    floorPos_y = height * 3/4;
    lives = 3;
    startGame();
    gameBackgroundSound.loop();
    
}

function startGame()
{
    gameChar_x = width / 2;
    gameChar_y = floorPos_y;
    isLeft = false;
    isRight = false;
    isPlummeting = false;
    isFalling = false;
    game_score = 0; // Reset score when game starts
    
    // Stop any ongoing sounds before starting a new game
    if (gameBackgroundSound.isPlaying()) {
        gameBackgroundSound.stop();
    }
    gameBackgroundSound.loop();

    if (gameOverSound.isPlaying()) {
        gameOverSound.stop();
    }

    if (levelSuccessSound.isPlaying()) {
        levelSuccessSound.stop();
    }

    // Reset sound flags
    levelSoundPlayed = false;
    gameOverSoundPlayed = false;
    
    // Initialize the camera
    cameraPosX = 0;
    
    platforms = [];
    for (let w = 0; w < 20; w++) {
        // Create 20 platforms across the x-axis
        let xPos = w * 200 + 100; // Position platforms at intervals of 200 pixels
        let yPos = floorPos_y - random(50, 80); // Randomize the platform height
        platforms.push(createPlatform(xPos, yPos, 100, 10));
    }
    
    // Initialize enemies
    enemies = [];
    enemies.push(new Enemy(200, floorPos_y - 10, 100)); 
    enemies.push(new Enemy(740, floorPos_y - 10, 80)); 
    enemies.push(new Enemy(920, floorPos_y - 10, 110)); 
    
        
    // Initialize the 'trees array'
    tree_x = [300, 500, 780, 980, 1150, 1350];
    
    // Initialize the tree variables
    treePos_y = 435;
    treeTrunkHeight = 100;
    treeRadius = 120;
    treeTrunkWidth = 40;
    
    // Initialize array of the collectables
    collectables = [
        { x: platforms[2].x + 50, y: platforms[2].y - 20, size: 30, isFound: false },  // On platform 2
        { x: platforms[5].x + 50, y: platforms[5].y - 20, size: 30, isFound: false },  // On platform 5
        { x: platforms[7].x + 50, y: platforms[7].y - 20, size: 30, isFound: false },  // On platform 7
        { x: platforms[10].x + 50, y: platforms[10].y - 20, size: 30, isFound: false }, // On platform 10
        { x: random(530, 550), y: floorPos_y - 17, size: 30, isFound: false },
        { x: random(740, 770), y: floorPos_y - 17, size: 30, isFound: false },   
        { x: random(930, 950), y: floorPos_y - 17, size: 30, isFound: false },
        { x: random(960, 1000), y: floorPos_y - 17, size: 30, isFound: false }
    ];
        
    // Initialize the canyon array
    canyons = [
        { x: 20, y: 432, width: random(80,100), height: 150},
        { x: 330, y: 432, width: random(80,100), height: 150},
        { x: 600, y: 432, width: random(80,100), height: 150},
        { x: 830, y: 432, width: random(80,100), height: 150},
        { x: 1030, y: 432, width: random(80,100), height: 150},
    ];        
    
    // Initialize the 'cloud array'
    cloud_x = [200, 500, 1000];
    
    // Initialize the cloud variables
    cloud = {
        x: 180,
        y: 50,
        size: 50
    };
    
    // Initialize the 'mountain array'
    mountain_x = [300, 500, 800, 1200];
    
    // Initialize the mountain objects with properties to help draw them to the canvas
    mountain1 = {
        x: 600,
        y: 576,
        height: 520,
        width: 330
    };
    mountain2 = {
        x: 750,
        y: 576,
        height: 400,
        width: 230
    };
    mountain3 = {
        x: 800,
        y: 576,
        height: 550,
        width: 350
    };
    
    //initialise the Flagpole
    flagpole = {isReached: false, x_pos: 1300};

}

function draw()
{
    background(100,155,255); // Fill the sky blue
    
    // Draw green ground    
    drawGreenGround();
    
    // Push and translate for camera effect
    push();
    translate(-cameraPosX, 0);
    
    // Draw the mountains
    drawMountains();
    
    // Draw the canyon
    drawCanyon(canyons);
    
    // Draw trees
    drawTrees();

    // Draw the clouds
    drawClouds();
    
    // Draw platforms
    drawPlatforms();
    
    // Draw the game character
    if(isLeft && isFalling)
    {
        drawJumpingLeftCharacter();
    }
    else if(isRight && isFalling)
    {
        drawJumpingRightCharacter();
    }
    else if(isLeft)
    {
        drawWalkingLeftCharacter();
    }
    else if(isRight)
    {
        drawWalkingRightCharacter();
    }
    else if(isFalling || isPlummeting)
    {
        drawJumpingCharacter();
    }
    else
    {
        drawStandingCharacter();
    }
    
    // Draw enemies
    for (var e = 0; e < enemies.length; e++) {
        enemies[e].update();
        enemies[e].draw();

        // Check for collision between the player and the enemy
        if (enemies[e].checkContact(gameChar_x, gameChar_y)) {
            lives -= 1;
            if (lives > 0) {
                startGame();
            } else {
                gameOverSound.play();
            }
        }
    }
    
    // Draw the collectables
    checkCollectable(collectables);
    
    // Render the flagpole
    renderFlagpole();
    
    // Check if the flagpole is reached
    if (!flagpole.isReached) 
    {
        checkFlagpole();
    }
   
    // Check if the player dies
    checkPlayerDie();
    
    //Game over and level complete conditions
    if (lives < 1) {
        fill(255);
        textSize(32);
        text("Game over! Press Space to Continue.", cameraPosX + 200, height / 2);
        return;
    }
    
    if (flagpole.isReached) {
        fill(255);
        textSize(32);
        text("Level complete! Press Space to Continue.", flagpole.x_pos - 200, height /2);
        return;
    }
    
    pop();
    
    // Check if character is on a platform
    var isOnPlatform = false;
    for (var s = 0; s < platforms.length; s++) {
        if (platforms[s].checkContact(gameChar_x, gameChar_y)) {
            isOnPlatform = true;
            isFalling = false;
            gameChar_y = platforms[s].y;
            break;
        }
    }
    
    if (!isOnPlatform && gameChar_y >= floorPos_y) {
        isFalling = false;
    } else if (!isOnPlatform && !isPlummeting) {
        isFalling = true;
    }
    
    // Draw lives on the screen
    fill(255,0,0);
    textSize(25);
    for (var i = 0; i < lives; i++) {
        text("❤", 950 - i * 30, 30);
    }
    
    //Draw the game score
    fill(102, 26, 0);
    textSize(20);
    textStyle(BOLD);
    noStroke();
    text("Score = " + game_score, 20, 20);
        
    // Interaction Code
    if (gameChar_y < floorPos_y && !isPlummeting && !isOnPlatform) 
    {
        isFalling = true;
        gameChar_y += 1.8; // Gravity effect
    } 
    
    else if (!isPlummeting && !isOnPlatform) 
    {
        isFalling = false;
        gameChar_y = floorPos_y; // Ensure the character stays on the ground
    }
    
    // Canyon detection and plummeting
    for (var k = 0; k < canyons.length; k++) 
    {
        checkCanyon(canyons[k]);
    }
    
    if(isLeft) 
    {
        gameChar_x -= 2;
        cameraPosX -= 2; // Move camera left
    }
    
    if(isRight) 
    {
        gameChar_x += 2;
        cameraPosX += 2; // Move camera right
    }
    
    // Handle character plummeting
    if (isPlummeting) 
    {
        gameChar_y += 5;
        checkPlayerDie();
    }
    
}

function keyPressed()
{
    // if statements to control the animation of the character when keys are pressed.
    console.log("keyPressed: " + key);
    console.log("keyPressed: " + keyCode);
    
    if (keyCode == 38 && !isFalling && !isPlummeting) { // 'ArrowUp' key for jump, only if the character is not falling
        gameChar_y -= 100; // Jumping effect
        isFalling = true;
        jumpSound.play(); //play jump sound
    }
    
    if(keyCode == 37) {
        isLeft = true;
    }
    else if (keyCode == 39) {
        isRight = true;
    }
    
    if (lives < 1 || flagpole.isReached) {
        if (keyCode === 32) { // Space key
            lives = 3;
            startGame();
            flagpole.isReached = false;
        }
    }
}

function keyReleased()
{
    // if statements to control the animation of the character when keys are released.
    console.log("keyReleased: " + key);
    console.log("keyReleased: " + keyCode);
    
    if(keyCode == 37) { // Left arrow key
        isLeft = false;
    }
    else if (keyCode == 39) { // Right arrow key
        isRight = false;
    }
    
    if(keyCode == 38 && !isFalling) { //'ArrowUp' jump key
        isFalling = false;   
    }
}

//Platform Factory
function createPlatform(x, y, width, height) {
    return {
        x: x,
        y: y,
        width: width,
        height: height,
        draw: function() {
            fill(139, 69, 19); // Brown color for platform
            rect(this.x, this.y, this.width, this.height);
        },
        checkContact: function(gc_x, gc_y) {
            // Check if the game character is on top of the platform
            if (gc_x > this.x && gc_x < this.x + this.width) {
                var d = this.y - gc_y;
                if (d >= 0 && d < 5) {
                    return true;
                }
            }
            return false;
        }
    };
}

function drawPlatforms() {
    // Draw platforms
    for (var p = 0; p < platforms.length; p++) {
        platforms[p].draw();
    }
}

function drawGreenGround() {
    noStroke();
    fill(0,155,0);
    rect(cameraPosX - width/2, floorPos_y, width * 2, height - floorPos_y);
}

function drawStandingCharacter() {
    
    //Head
    fill(255, 204, 153);
    ellipse(gameChar_x, gameChar_y - 60, 25, 25);
    
    //Eyes
    fill(0);
    ellipse(gameChar_x +5, gameChar_y -62, 4, 4);
    ellipse(gameChar_x -5, gameChar_y -62, 4, 4);

    //Body
    fill(0, 51, 102);
    rect(gameChar_x - 10, gameChar_y - 50, 20, 35);
    
    //Hands
    fill(0);
    rect(gameChar_x - 15, gameChar_y - 45, 5, 20);
    rect(gameChar_x + 10, gameChar_y - 45, 5, 20);

    //Legs
    fill(0);
    rect(gameChar_x - 10, gameChar_y - 15, 5, 15);
    rect(gameChar_x + 5, gameChar_y - 15, 5, 15);

    //Feets
    fill(180, 100, 100);
    rect(gameChar_x - 11, gameChar_y - 3, 7, 6);
    rect(gameChar_x + 4, gameChar_y - 3, 7, 6);
}

function drawJumpingCharacter() {
    
    //Head
    fill(255, 204, 153);
    ellipse(gameChar_x, gameChar_y - 60, 25, 25);
    
    //Eyes
    fill(0);
    ellipse(gameChar_x +5, gameChar_y -62, 4, 4);
    ellipse(gameChar_x -5, gameChar_y -62, 4, 4);

    //Body
    fill(0, 51, 102);
    rect(gameChar_x - 10, gameChar_y - 50, 20, 35);

    //Legs
    fill(0);
    rect(gameChar_x - 10, gameChar_y - 15, 5, 15);
    rect(gameChar_x + 5, gameChar_y - 15, 5, 15);

    //Feets
    fill(180, 100, 100);
    rect(gameChar_x - 7, gameChar_y - 8, 5, 6);
    rect(gameChar_x + 8, gameChar_y - 8, 5, 6);

    //Right Hand
    fill(0);
    rect(gameChar_x - 25, gameChar_y - 45, 17, 5);
        
    //Left Hand
    fill(0);
    rect(gameChar_x + 10, gameChar_y - 45, 17, 5);
}

function drawWalkingLeftCharacter() {
    
    //Head
    fill(255, 204, 153);
    ellipse(gameChar_x, gameChar_y - 60, 15, 25);

    //Eyes
    fill(0);
    ellipse(gameChar_x -5, gameChar_y -62, 4, 4);

    //Body
    fill(0, 51, 102);
    rect(gameChar_x - 8, gameChar_y - 50, 15, 35);
    
    //Hand
    fill(0);
    rect(gameChar_x, gameChar_y - 45, 5, 20);
    
    //Legs
    fill(0);
    rect(gameChar_x, gameChar_y - 15, 5, 15);
    fill(180, 100, 100);
    rect(gameChar_x - 6, gameChar_y - 3, 11, 6);
}

function drawWalkingRightCharacter() {
    
    //Head
    fill(255, 204, 153);
    ellipse(gameChar_x, gameChar_y - 60, 15, 25);

    //Eyes
    fill(0);
    ellipse(gameChar_x +5, gameChar_y -62, 4, 4);

    //Body
    fill(0, 51, 102);
    rect(gameChar_x - 8, gameChar_y - 50, 15, 35);
    
    //Hand
    fill(0);
    rect(gameChar_x - 8, gameChar_y - 45, 5, 20);

    //Legs
    fill(0);
    rect(gameChar_x -7, gameChar_y  -15, 5, 15);
    fill(180, 100, 100);
    rect(gameChar_x -7, gameChar_y - 3, 11, 6);
}

function drawJumpingRightCharacter() {
    
    //Head
    fill(255, 204, 153);
    ellipse(gameChar_x, gameChar_y - 60, 15, 25);
    
    //Eyes
    fill(0);
    ellipse(gameChar_x +5, gameChar_y -62, 4, 4);
    
    //Body
    fill(0, 51, 102);
    rect(gameChar_x - 8, gameChar_y - 50, 15, 35);

    //Left Hand
    fill(0);
    rect(gameChar_x - 3 , gameChar_y - 45, 5, 25);
        
    //Right Leg
    fill(0);
    rect(gameChar_x + 2, gameChar_y - 15, 5, 15);
    fill(180, 100, 100);
    rect(gameChar_x + 2, gameChar_y - 3, 11, 6);
        
    //Left Leg
    fill(0);
    rect(gameChar_x - 8 , gameChar_y - 15, 5, 15);
    fill(180, 100, 100);
    rect(gameChar_x - 11, gameChar_y - 3, 11, 6);
}

function drawJumpingLeftCharacter() {
    
    //Head
    fill(255, 204, 153);
    ellipse(gameChar_x, gameChar_y - 60, 15, 25);
    
    //Eyes
    fill(0);
    ellipse(gameChar_x -5, gameChar_y -62, 4, 4);

    //Body
    fill(0, 51, 102);
    rect(gameChar_x - 8, gameChar_y - 50, 15, 35);

    //Right Leg
    fill(0);
    rect(gameChar_x + 2 , gameChar_y - 15, 5, 15);
    fill(180, 100, 100);
    rect(gameChar_x - 1, gameChar_y - 3, 11, 6);
        
    //Right Hand
    fill(0);
    rect(gameChar_x - 3, gameChar_y - 45, 5, 25);
        
    //Left Leg
    fill(0);
    rect(gameChar_x - 8, gameChar_y - 15, 5, 15);
    fill(180, 100, 100);
    rect(gameChar_x - 14, gameChar_y - 3, 11, 6);
}

function drawClouds() {
    
for (var c = 0; c < cloud_x.length; c++) {
    
    fill(212, 229, 250);
    ellipse(cloud_x[c] - 5, cloud.y, cloud.size);
    ellipse(cloud_x[c] + 20, cloud.y, cloud.size - 15);
    ellipse(cloud_x[c] - 30, cloud.y, cloud.size - 15);

    fill(212, 229, 250);
    ellipse(cloud_x[c] + 120, cloud.y, cloud.size + 30);
    ellipse(cloud_x[c] + 80, cloud.y, cloud.size + 10);
    ellipse(cloud_x[c] + 160, cloud.y, cloud.size + 10);

    fill(212, 229, 250);
    ellipse(cloud_x[c] + 600, cloud.y, cloud.size + 30);
    ellipse(cloud_x[c] + 560, cloud.y, cloud.size + 10);
    ellipse(cloud_x[c] + 640, cloud.y, cloud.size + 10);
    ellipse(cloud_x[c] + 680, cloud.y, 70, 40);
    }
}
    
function drawMountains() {
    
for (var m = 0; m < mountain_x.length; m++) {
    fill(120);
    noStroke();
    triangle(
        mountain_x[m],
        mountain1.y,
        mountain_x[m] + mountain1.width,
        mountain1.y,
        mountain_x[m] + mountain1.width / 2,
        mountain1.y - mountain1.height
    );

    triangle(
        mountain_x[m],
        mountain2.y,
        mountain_x[m] + mountain2.width,
        mountain2.y,
        mountain_x[m] + mountain2.width / 2,
        mountain2.y - mountain2.height
    );

    triangle(
        mountain_x[m],
        mountain3.y,
        mountain_x[m] + mountain3.width,
        mountain3.y,
        mountain_x[m] + mountain3.width / 2,
        mountain3.y - mountain3.height
    );
    
    }
    drawGreenGround(); // To bring the Green Ground Forward
}
    
function drawTrees() {
    
for (var i = 0; i < tree_x.length; i++) {

    fill(120, 100, 40);
    rect(tree_x[i] - 20, treePos_y - 100, 40, 100); // Adjust the trunk position and size

    fill(107, 126, 3);
    triangle(tree_x[i] - 80, treePos_y - 100, tree_x[i], treePos_y - 200, tree_x[i] + 80, treePos_y - 100);

    fill(105, 123, 5);
    triangle(tree_x[i] - 80, treePos_y - 150, tree_x[i], treePos_y - 250, tree_x[i] + 80, treePos_y - 150);

    fill(142, 165, 16);
    triangle(tree_x[i] - 80, treePos_y - 200, tree_x[i], treePos_y - 300, tree_x[i] + 80, treePos_y - 200);
    }
}
    
function drawCollectable(t_collectables) {
    
    fill(245, 192, 43);
    ellipse(t_collectables.x, t_collectables.y, t_collectables.size);

    stroke(1);
    fill(245, 192, 43);
    ellipse(t_collectables.x, t_collectables.y, t_collectables.size);

    strokeWeight(2);
    stroke(162, 121, 4);
    ellipse(t_collectables.x, t_collectables.y, t_collectables.size - 10);

    strokeWeight(2);
    stroke(162, 121, 4);
    ellipse(t_collectables.x, t_collectables.y, t_collectables.size - 20);
}

function checkCollectable(t_collectables) 
{
    // Loop through each collectable
    for (var c = 0; c < t_collectables.length; c++) {
        var collectable = t_collectables[c];

        // Check if the character is near the collectable and if it's not already found
        if (dist(gameChar_x, gameChar_y - 5, collectable.x, collectable.y) < 20 && !collectable.isFound) {
            collectable.isFound = true;
            game_score += 1; // Increment the score when collectable is found
            collectSound.play(); //play collectable sound
        }

        // If the collectable is not found, draw it on the screen
        if (!collectable.isFound) {
            drawCollectable(collectable);
        }
    }
}
function checkCanyon(t_canyon) {
    if (gameChar_x > t_canyon.x && gameChar_x < t_canyon.x + t_canyon.width && gameChar_y >= floorPos_y) 
    {
        isPlummeting = true;
        isLeft = false;
        isRight = false;
    }
}
    
function drawCanyon(t_canyons) {
    
    fill(0, 0, 0);
    rect(t_canyons.x, t_canyons.y, t_canyons.width, t_canyons.height);

    fill(206, 59, 6);
    rect(t_canyons.x, t_canyons.y + 138, t_canyons.width, t_canyons.height);

    fill(224, 118, 4);
    rect(t_canyons.x, t_canyons.y + 128, t_canyons.width, t_canyons.height - 140);

    fill(255, 167, 52);
    rect(t_canyons.x, t_canyons.y + 119, t_canyons.width, t_canyons.height - 135);

    for (var k = 0; k < t_canyons.length; k++) {
        drawCanyon(t_canyons[k]);
    }
}

function renderFlagpole() {
    
    push();
    
    strokeWeight(5);
    stroke(100);
    line(flagpole.x_pos, floorPos_y, flagpole.x_pos, floorPos_y - 250); 
    
    fill(0,120,0);
    noStroke();
    
    if (flagpole.isReached) 
    {
        rect(flagpole.x_pos, floorPos_y - 250, 80, 50);
        fill(255, 0, 0);
        ellipse(flagpole.x_pos + 40, floorPos_y - 225, 30, 30);
                
        // Play level success sound only once
        if (!levelSoundPlayed) {
            levelSuccessSound.play();
            levelSoundPlayed = true;
        }
        
    } else {
        rect(flagpole.x_pos, floorPos_y - 50, 80, 50);
        fill(255, 0, 0);
        ellipse(flagpole.x_pos + 40, floorPos_y - 25, 30, 30);
    }
    
    pop();
}

function checkFlagpole() {
    
    if (abs(gameChar_x - flagpole.x_pos) < 20) {
        flagpole.isReached = true;
    }
}

function checkPlayerDie() {
    if (gameChar_y > height) {
        lives -= 1;
        fallSound.play(); // Play fall sound
        if (lives > 0) {
            startGame();  // Restart the game if lives remain
        } else if (!gameOverSoundPlayed) {
            if (gameBackgroundSound.isPlaying()) {
                gameBackgroundSound.stop();
            }
            gameOverSound.play();  // Play game over sound
            gameOverSoundPlayed = true;
        }
    }
}

function Enemy(x, y, range) {
    this.x = x;
    this.y = y;
    this.range = range;

    this.currentX = x;
    this.inc = 1; // Increment for movement

    // Update the enemy's position
    this.update = function() {
        this.currentX += this.inc;

        // Reverse direction when reaching the ends of the range
        if (this.currentX >= this.x + this.range) {
            this.inc = -1;
        } else if (this.currentX < this.x) {
            this.inc = 1;
        }
    };

    // Draw the enemy on the canvas
    this.draw = function() {
        // Draw the body
        noStroke();
        fill(255, 0, 80);
        ellipse(this.currentX, this.y - 20, 20, 20); // Head

        fill(0);
        rect(this.currentX - 8, this.y - 10, 15, 15); // Body

        // Draw the eyes
        fill(255);
        ellipse(this.currentX - 4, this.y - 20, 4, 4); // Left Eye
        ellipse(this.currentX + 4, this.y - 20, 4, 4); // Right Eye

        // Draw the legs
        stroke(0);
        rect(this.currentX - 8, this.y , 5, 10); // Left Leg
        rect(this.currentX + 3, this.y , 5, 10); // Right Leg
    };

    // Check if the player has come into contact with the enemy
    this.checkContact = function(gc_x, gc_y) {
        var d = dist(gc_x, gc_y, this.currentX, this.y);
        if (d < 25) { // Assuming the enemy's size is around 25 pixels
            return true;
        }
        return false;
    };
}