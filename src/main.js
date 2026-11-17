"use strict"

let config = {
    type: Phaser.AUTO,
    width: 800,
    height: 800,
    render: {
        pixelArt: true
    },
    physics: {
        default: 'arcade', 
        arcade: {
            debug: true,
        }
    },
    scene: [ Start ]
};

let game = new Phaser.Game(config)

let cursors
let { height, width } = game.config
let centerX = game.config.width / 2
let centerY = game.config.height/ 2

let keyLEFT, keyRIGHT, keyDOWN, keyUP