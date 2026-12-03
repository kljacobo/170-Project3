class Start extends Phaser.Scene {
    constructor(){
        super('Start');
    }

    preload(){
        this.load.image('bottombun', 'assets/bottombun.png')
        this.load.image('burger', 'assets/burger.png')
        this.load.image('cheese', 'assets/cheese.png')
        this.load.image('cook', 'assets/cook.png')
        this.load.image('lettuce', 'assets/lettuce.png')
        this.load.image('patty', 'assets/patty.png')
        this.load.image('tomato', 'assets/tomato.png')
        this.load.image('topbun', 'assets/topbun.png')
        this.load.image('HURRAY', 'assets/HURRAY.png')
        this.load.audio('background', 'assets/background.wav')
        this.load.audio('collect', 'assets/collect.wav')
        this.load.audio('win', 'assets/win.wav')

        // load tilemap
        this.load.tilemapTiledJSON("kitchenmap", "assets/kitchenmap.json")

        // load tileset images
        this.load.image("floorswalls", "assets/floorswalls_LRK.png");
        this.load.image("kitchen", "assets/kitchen_LRK.png");
        this.load.image("cabinets", "assets/cabinets_LRK.png");
        this.load.image("decorations", "assets/decorations_LRK.png");
    }   

    create(){
        //add audio
        this.backgroundMusic = this.sound.add('background', {
            loop: true,
            volume: 0.5
        });
        this.backgroundMusic.play();
        this.collectSound = this.sound.add('collect', {
            volume: 0.7
        });
        this.winSound = this.sound.add('win', {
            volume: 0.8
        });

        this.yay = this.physics.add.group();

        //create time up variable
        this.timeUp = false;

        // Create the tilemap
        const map = this.make.tilemap({ key: "kitchenmap" });

        // Connect tilesets
        const floorswalls = map.addTilesetImage(
            "floorswalls_lrk",
            "floorswalls"
        );

        const kitchen = map.addTilesetImage(
            "kitchen_LRK",
            "kitchen"
        );

        const cabinets = map.addTilesetImage(
            "cabinets_LRK",
            "cabinets"
        );

        const decorations = map.addTilesetImage(
            "decorations_LRK",
            "decorations"
        );

        // Combine all tilesets
        const tilesets = [
            floorswalls,
            kitchen,
            cabinets,
            decorations
        ];

        // Create the floor layer (first layer)
        const floorLayer = map.createLayer("floor", tilesets, 0, 0);

        // Create the maze layer (second layer)
        const mazeLayer = map.createLayer("maze", tilesets, 0, 0);

        mazeLayer.setCollisionByExclusion([-1]);

        // create player character
        this.player = this.physics.add.sprite(400, 250, 'cook');

        this.physics.add.collider(this.player, mazeLayer);

        this.player.setCollideWorldBounds(true);

        //camera movement
        this.cameras.main.startFollow(this.player);
        this.cameras.main.setZoom(2);

        //complete burger
        this.burger = this.add.image(400, 400, 'burger');
        this.burger.setVisible(false);

        //add ingredients to screen 
        this.topbun = this.physics.add.sprite(275, 700, 'topbun');
        this.cheese = this.physics.add.sprite(700, 250, 'cheese');
        this.lettuce = this.physics.add.sprite(600, 700, 'lettuce');
        this.tomato = this.physics.add.sprite(200, 250, 'tomato');
        this.patty = this.physics.add.sprite(100, 470, 'patty');
        this.bottombun = this.physics.add.sprite(720, 400, 'bottombun');

        this.physics.add.overlap(this.player, this.topbun, this.collectTopbun, null, this);
        this.physics.add.overlap(this.player, this.cheese, this.collectCheese, null, this);
        this.physics.add.overlap(this.player, this.lettuce, this.collectLettuce, null, this);
        this.physics.add.overlap(this.player, this.tomato, this.collectTomato, null, this);
        this.physics.add.overlap(this.player, this.patty, this.collectPatty, null, this);
        this.physics.add.overlap(this.player, this.bottombun, this.collectBottombun, null, this);

    
        //collection score counter
        this.score = 0;
        this.scoreText = this.add.text(200,200, 'Ingredients: 0', {
            fontSize: '12px',
            fill: '#0'
        }).setScrollFactor(0);

        //Collection order label
        this.orderText = this.add.text(200, 220, 'Collection order:', {
            fontSize: '12px',
            fill: '#00000'
        }).setScrollFactor(0);

        //ingredients order 
        this.ingredients = ['bottombun','patty','cheese','tomato','lettuce','topbun']
        this.ingredientPNG = []
        this.ingredients.forEach((ingredient, index) => {
            let image = this.add.image(
            335 + (index * 40), 226, ingredient);
            image.setScale(0.5);
            image.setScrollFactor(0);
            this.ingredientPNG.push(image);
        }) 

        // create keys
        this.keyLEFT = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.LEFT);
        this.keyRIGHT = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.RIGHT);
        this.keyUP = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.UP);
        this.keyDOWN = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.DOWN);


        //create timer
        this.duration = 40;
        this.timerEvent = this.time.addEvent({
            delay: this.duration * 1000,
            callback: this.onTimerComplete,
            callbackScope: this
        });

        //timer label
        this.timeLabel = this.add.text(200, 240, 'Time:', {
            fontSize: '12px',
            color: '#000000'
        }).setScrollFactor(0);

        //timer bar
        this.timerText = this.add.text(170, 243, ' ', {fontSize: '12px', color: '#b9111100'}).setScrollFactor(0);
        this.barBg = this.add.rectangle(240, 240, 240, 10, 0x333333).setOrigin(0,0).setScrollFactor(0);
        this.barFill = this.add.rectangle(240, 240, 240, 10, 0x00ff88).setOrigin(0,0).setScrollFactor(0);

    }

    update(){

        if (this.timeUp) {
            this.player.setVelocity(0, 0);
        return;
        }

        let velocityX = 0;
        let velocityY = 0;

        if (this.keyRIGHT.isDown) {
            velocityX = 250
        }
        if (this.keyLEFT.isDown) {
            velocityX = -250
        }
        if (this.keyDOWN.isDown) {
            velocityY = 250
        }
        if (this.keyUP.isDown) {
            velocityY = -250
        }    
        // Apply movement
        this.player.setVelocityX(velocityX);
        this.player.setVelocityY(velocityY);

        if (!this.timerEvent) return;

        const remaining = Math.max(0, this.timerEvent.getRemainingSeconds());
        this.timerText.setText(remaining.toFixed(1) + 's');

        if(remaining <= 10){
            this.barFill.setFillStyle(0xff0000);
        } else{
            this.barFill.setFillStyle(0x00ff88);
        }


        //makes bar go down with time
        const ratio = 1 - this.timerEvent.getProgress();
        this.barFill.width = 240 * ratio;

    }

    onTimerComplete() {
        this.timeUp = true;
        this.timerText.setText('0.0s');
        this.barFill.width = 0;
        //Stop player movement
        this.player.setVelocity(0, 0);
    }

    Celebrate() {
        let x = this.scale.width / 2;
        let hurray = this.physics.add.image(x, -100, 'HURRAY');
        hurray.setVelocityY(150);
        hurray.setScale(0.5);
    }

    

    collectTopbun(){
        if(this.collectIngredient('topbun')){
            this.topbun.destroy();
            this.score++;
            this.scoreText.setText('Ingredients: ' + this.score);
            if (this.score == 6){
                this.burger.setVisible(true);
                this.timerEvent.remove();
                this.backgroundMusic.stop();
                this.winSound.play();
                this.Celebrate();

            }
        }
    }
    collectCheese(){
        if(this.collectIngredient('cheese')){
            this.cheese.destroy();
            this.score++;
            this.scoreText.setText('Ingredients: ' + this.score);
        }
    }
    collectLettuce(){
        if(this.collectIngredient('lettuce')){
            this.lettuce.destroy();
            this.score++;
            this.scoreText.setText('Ingredients: ' + this.score);

        }
    }
    collectTomato(){
        if(this.collectIngredient('tomato')){
            this.tomato.destroy();
            this.score++;
            this.scoreText.setText('Ingredients: ' + this.score);
        } 
    }
    collectPatty(){
        if(this.collectIngredient('patty')){
            this.patty.destroy();
            this.score++;
            this.scoreText.setText('Ingredients: ' + this.score);
        }
    }
    collectBottombun(){
        if(this.collectIngredient('bottombun')){
            this.bottombun.destroy();
            this.score++;
            this.scoreText.setText('Ingredients: ' + this.score);
        }
    }

    //Removes ingredeint png from list after it gets collected
    collectIngredient(ingredient){
        if(ingredient == this.ingredients[0]){
            this.collectSound.play();
            let index = this.ingredients.indexOf(ingredient);
                if(index !== -1){
                    this.ingredientPNG[index].destroy();
                    this.ingredientPNG.splice(index, 1);
                    this.ingredients.splice(index, 1);
                    this.ingredientPNG.forEach((image, i) => {
                        image.x = 335 + (i * 40);
                    });
                }
                return true;
        }
        return false;
    }
}