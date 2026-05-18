class MenuScene extends Phaser.Scene {
    constructor() {
        super("MenuScene");
    }

    preload() {
        this.load.image('bg', '/assets/images/sky.png')
        this.load.image('player', '/assets/images/kyle.png');
    }

    create() {
        this.add.text(20,10,"KYLE ESMA").setOrigin(0,0); 
        this.add.image(0,0,'player').setOrigin(0,0);
        this.add.image(0,0,'bg').setOrigin(0,0);

        let playText = this.add.text(20,20,"Play Game").setOrigin(0,0); 
        playText.setInteractive({useHandCursor: true});
        playText.on("pointerdown", () => this.playGame());

        let quitText = this.add.text(20,60,"Quit").setOrigin(0,0);
        quitText.setInteractive({useHandCursor: true});
        quitText.on("pointerdown", () => this.quit());
    }

    playGame() {
        this.scene.start('GameScene');
    }

    quit() {
        alert("You have quit the game.");
    }
}

