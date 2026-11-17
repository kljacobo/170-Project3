class Start extends Phaser.Scene {

    preload(){
        this.load.image('bottombun', 'assets/bottombun.png')
        this.load.image('burger', 'assets/burger.png')
        this.load.image('cheese', 'assets/cheese.png')
        this.load.image('cook', 'assets/cook.png')
        this.load.image('lettuce', 'assets/lettuce.png')
        this.load.image('patty', 'assets/patty.png')
        this.load.image('tomato', 'assets/tomato.png')
        this.load.image('topbun', 'assets/topbun.png')
    }

    create(){
        // create player character
        this.player = this.physics.add.sprite(400, 250, 'cook');

        this.player.setCollideWorldBounds(true);

        // create keys
        this.keyLEFT = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.LEFT);
        this.keyRIGHT = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.RIGHT);
        this.keyUP = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.UP);
        this.keyDOWN = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.DOWN);
    }

    update(){

        let velocityX = 0;
        let velocityY = 0;

        if (this.keyRIGHT.isDown) {
            velocityX = 200
        }
        if (this.keyLEFT.isDown) {
            velocityX = -200
        }
        if (this.keyDOWN.isDown) {
            velocityY = 200
        }
        if (this.keyUP.isDown) {
            velocityY = -200
        }    
        // Apply movement
        this.player.setVelocityX(velocityX);
        this.player.setVelocityY(velocityY);

    }

}