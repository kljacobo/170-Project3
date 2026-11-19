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

        // load tilemap
        //this.load.tilemapTiledJSON("kitchenmap", "assets/kitchenmap.json")

        // load tileset images
        this.load.image("floorswalls", "assets/floorswalls_LRK.png");
        this.load.image("kitchen", "assets/kitchen_LRK.png");
        this.load.image("cabinets", "assets/cabinets_LRK.png");
        this.load.image("decorations", "assets/decorations_LRK.png");
    }   

    create(){
        //  // Create the tilemap
        // const map = this.make.tilemap({ key: "kitchenmap" });

        // // Connect tilesets
        // const floorswalls = map.addTilesetImage(
        //     "floorswalls_lrk",
        //     "floorswalls"
        // );

        // const kitchen = map.addTilesetImage(
        //     "kitchen_LRK",
        //     "kitchen"
        // );

        // const cabinets = map.addTilesetImage(
        //     "cabinets_LRK",
        //     "cabinets"
        // );

        // const decorations = map.addTilesetImage(
        //     "decorations_LRK",
        //     "decorations"
        // );

        // // Combine all tilesets
        // const tilesets = [
        //     floorswalls,
        //     kitchen,
        //     cabinets,
        //     decorations
        // ];

        // // Create the floor layer (first layer)
        // const floorLayer = map.createLayer("floor", tilesets, 0, 0);

        // // Create the maze layer (second layer)
        // const mazeLayer = map.createLayer("maze", tilesets, 0, 0);

        // mazeLayer.setCollisionByExclusion([-1]);

        // create player character
        this.player = this.physics.add.sprite(400, 250, 'cook');

        //this.physics.add.collider(this.player, mazeLayer);

        this.player.setCollideWorldBounds(true);

        //complete burger
        this.burger = this.add.image(400, 400, 'burger');
        this.burger.setVisible(false);

        //add ingredients to screen 
        this.topbun = this.physics.add.sprite(100, 300, 'topbun');
        this.cheese = this.physics.add.sprite(150, 150, 'cheese');
        this.lettuce = this.physics.add.sprite(200, 200, 'lettuce');
        this.tomato = this.physics.add.sprite(250, 250, 'tomato');
        this.patty = this.physics.add.sprite(300, 300, 'patty');
        this.bottombun = this.physics.add.sprite(500, 500, 'bottombun');

        this.physics.add.overlap(this.player, this.topbun, this.collectTopbun, null, this);
        this.physics.add.overlap(this.player, this.cheese, this.collectCheese, null, this);
        this.physics.add.overlap(this.player, this.lettuce, this.collectLettuce, null, this);
        this.physics.add.overlap(this.player, this.tomato, this.collectTomato, null, this);
        this.physics.add.overlap(this.player, this.patty, this.collectPatty, null, this);
        this.physics.add.overlap(this.player, this.bottombun, this.collectBottombun, null, this);

    
        //collection score counter
        this.score = 0;
        this.scoreText = this.add.text(20,20, 'Ingredients: 0', {
            fontSize: '24px',
            fill: '#3b2222'
        });

        //Collection order label
        this.orderText = this.add.text(20, 60, 'Collection order:', {
            fontSize: '24px',
            fill: '#ffff'
        });

        //ingredients order 
        this.ingredients = ['bottombun','patty','cheese','tomato','lettuce','topbun']
        this.ingredientPNG = []
        this.ingredients.forEach((ingredient, index) => {
            let image = this.add.image(
            290 + (index * 30), 75, ingredient);
            image.setScale(0.7);
            this.ingredientPNG.push(image);
        }) 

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

    collectTopbun(){
        if(this.collectIngredient('topbun')){
            this.topbun.destroy();
            this.score++;
            this.scoreText.setText('Ingredients: ' + this.score);
            if (this.score == 6){
                this.burger.setVisible(true);
            }
        }
    }
    collectCheese(){
        if(this.collectIngredient('cheese')){
            this.cheese.destroy();
            this.score++;
            this.scoreText.setText('Ingredients: ' + this.score);
            if (this.score == 6){
                this.burger.setVisible(true);
            }
        }
    }
    collectLettuce(){
        if(this.collectIngredient('lettuce')){
            this.lettuce.destroy();
            this.score++;
            this.scoreText.setText('Ingredients: ' + this.score);
            if (this.score == 6){
                this.burger.setVisible(true);
            }
        }
    }
    collectTomato(){
        if(this.collectIngredient('tomato')){
            this.tomato.destroy();
            this.score++;
            this.scoreText.setText('Ingredients: ' + this.score);
            if (this.score == 6){
                this.burger.setVisible(true);
            }
        } 
    }
    collectPatty(){
        if(this.collectIngredient('patty')){
            this.patty.destroy();
            this.score++;
            this.scoreText.setText('Ingredients: ' + this.score);
            if (this.score == 6){
                this.burger.setVisible(true);
            }
        }
    }
    collectBottombun(){
        if(this.collectIngredient('bottombun')){
            this.bottombun.destroy();
            this.score++;
            this.scoreText.setText('Ingredients: ' + this.score);
            if (this.score == 6){
                this.burger.setVisible(true);
            }
        }
    }

    //Removes ingredeint png from list after it gets collected
    collectIngredient(ingredient){
        if(ingredient == this.ingredients[0]){
            let index = this.ingredients.indexOf(ingredient);
                if(index !== -1){
                    this.ingredientPNG[index].destroy();
                    this.ingredientPNG.splice(index, 1);
                    this.ingredients.splice(index, 1);
                    this.ingredientPNG.forEach((image, i) => {
                        image.x = 300 + (i * 40);
                    });
                }
                return true;
        }
        return false;
    }
}