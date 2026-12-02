class HomeScreen extends Phaser.Scene{
    constructor(){
        super('HomeScreen');
    }
    create(){
        this.cameras.main.setBackgroundColor('#E7EAE5');

        this.controls = this.add.text(255, 20,'Use Arrow Keys to Move', {
            fontSize: '24px',
            color: '#000000' 
        });

        this.instructions = this.add.text(175, 80, 'Collect All 6 Ingredients in Order \n       Before Time Runs Out', {
            fontSize: '24px',
            color: '#000000'
        });

         //create start button
        let startButton = this.add.text(350, 200, 'Start', {
            fontSize: '32px',
            backgroundColor: '#228b22',
            color: '#ffffff',
            padding: {x:20, y:10}
        });

        startButton.setInteractive({useHandCursor: true});
        startButton.on('pointerdown', () => {
            this.scene.start('Start');
        });
    }
}