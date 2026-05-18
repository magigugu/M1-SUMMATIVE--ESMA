let platforms;
let player;
let cursors;
let stars;
let bombs;
let starsCollected = 0;
let starsText;
let gameOverText;
let currentColorIndex = 0;

const rainbowColors = [
    0xff0000, // Red
    0xff7f00, // Orange
    0xffff00, // Yellow
    0x00ff00, // Green
    0x0000ff, // Blue
    0x4b0082, // Indigo
    0x8f00ff  // Violet
];

class GameScene extends Phaser.Scene {
    constructor() {
        super("GameScene");
    }

    preload() {
        this.load.image('player', '/assets/images/kyle.png');
        this.load.image('star', '/assets/images/star.png');
        this.load.image('bomb', '/assets/images/bomb.png');
        this.load.image('bg', '/assets/images/sky.png');
        this.load.image('ground', '/assets/images/platform.png');
    }

    create() {
        // Background
        this.add.image(0,0,'bg');

        // Platforms
        platforms = this.physics.add.staticGroup();

        platforms.create(400, 568, 'ground').setScale(2).refreshBody();
        platforms.create(600, 200, 'ground');
        platforms.create(50, 250, 'ground');
        platforms.create(750, 220, 'ground');

        // Player
        player = this.physics.add.sprite(100, 450, 'player');

        player.setScale(0.10);
        player.setBounce(0.2);
        player.setCollideWorldBounds(true);
        player.body.setGravityY(300);

        // Stars Group
        stars = this.physics.add.group();

        this.spawnStar();

        // Bombs Group
        bombs = this.physics.add.group();

        const bomb = bombs.create(500, 100, 'bomb');
        bomb.setBounce(1);
        bomb.setCollideWorldBounds(true);
        bomb.setVelocity(150, 200);

        // UI
        starsText = this.add.text(
            window.innerWidth - 220,
            20,
            'Stars Collected: 0',
            {
                fontSize: '24px',
                fill: '#ffffff',
                fontStyle: 'bold'
            }
        );

        gameOverText = this.add.text(
            window.innerWidth / 2,
            window.innerHeight / 2,
            '',
            {
                fontSize: '48px',
                fill: '#ff0000',
                fontStyle: 'bold'
            }
        ).setOrigin(0.5);

        // Keyboard Input
        cursors = this.input.keyboard.createCursorKeys();

        // Collisions
        this.physics.add.collider(player, platforms);
        this.physics.add.collider(stars, platforms);
        this.physics.add.collider(bombs, platforms);

        // Overlaps
        this.physics.add.overlap(
            player,
            stars,
            this.collectStar,
            null,
            this
        );

        this.physics.add.collider(
            player,
            bombs,
            this.hitBomb,
            null,
            this
        );
    }

    spawnStar() {
        const randomX = Phaser.Math.Between(50, 750);

        const star = stars.create(randomX, 0, 'star');

        star.setScale(0.10);
        star.setBounce(0.6);
        star.setCollideWorldBounds(true);
        star.setVelocity(
            Phaser.Math.Between(-100, 100),
            20
        );
    }

    collectStar(playerObject, starObject) {
        // Remove collected star
        starObject.destroy();

        // Increase score
        starsCollected++;

        // Update UI
        starsText.setText(`Stars Collected: ${starsCollected}`);

        // Change player color
        player.setTint(rainbowColors[currentColorIndex]);

        currentColorIndex++;

        if (currentColorIndex >= rainbowColors.length) {
            currentColorIndex = 0;
        }

        // Increase player size every 5 stars
        if (starsCollected % 5 === 0) {
            player.setScale(player.scaleX * 1.10);
        }

        // Spawn a new falling star
        this.spawnStar();
    }

    hitBomb(playerObject, bombObject) {
        // Stop physics
        this.physics.pause();

        // Hide player
        playerObject.disableBody(true, true);

        // Display Game Over
        gameOverText.setText('GAME OVER');
    }

    update() {
        // Prevent movement after game over
        if (!player.active) {
            return;
        }

        // Horizontal movement
        if (cursors.left.isDown) {
            player.setVelocityX(-160);
        }
        else if (cursors.right.isDown) {
            player.setVelocityX(160);
        }
        else {
            player.setVelocityX(0);
        }

        // Jump
        if (cursors.up.isDown && player.body.touching.down) {
            player.setVelocityY(-330);
        }
    }
}