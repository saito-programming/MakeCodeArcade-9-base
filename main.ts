controller.right.onEvent(ControllerButtonEvent.Released, function () {
    sideScroller.startBrake(プレイヤー, 100)
})
function 敵初期化 () {
    列 = randint(5, 8)
    スプライトの配置位置 = enemySpawner.findPlacementLocation(列, sprites.builtin.brick)
    if (スプライトの配置位置.column >= 0) {
        敵スプライト3 = sprites.create(img`
            ........................
            ........................
            ........................
            ..........ffff..........
            ........ff1111ff........
            .......fb111111bf.......
            .......f1111111dbf......
            ......fd1111111ddf......
            ......fd111111dddf......
            ......fd111ddddddf......
            ......fd111ddddddf......
            ......fd1dddddddbf......
            ......fd1dfbddbbff......
            ......fbddfcdbbcf.......
            .....ffffccddbfff.......
            ....fcb1bbbfcffff.......
            ....f1b1dcffffffff......
            ....fdfdf..ffffffffff...
            .....f.f.....ffffff.....
            ........................
            ........................
            ........................
            ........................
            ........................
            `, SpriteKind.Enemy)
        敵スプライト3.vx = -10
        敵スプライト3.ay = 420
        tiles.placeOnTile(敵スプライト3, スプライトの配置位置)
    }
}
controller.right.onEvent(ControllerButtonEvent.Pressed, function () {
    sideScroller.accelerate(プレイヤー, 1, 60)
})
controller.left.onEvent(ControllerButtonEvent.Pressed, function () {
    sideScroller.accelerate(プレイヤー, -1, 60)
})
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    sideScroller.jump(プレイヤー, 210)
})
function プレイヤー初期化 () {
    スプライトの配置位置 = enemySpawner.findPlacementLocation(0, sprites.builtin.brick)
    if (スプライトの配置位置.row >= 0) {
        プレイヤー = sprites.create(img`
            . . . . . . f f f f f f . . . . 
            . . . . f f e e e e f 2 f . . . 
            . . . f f e e e e f 2 2 2 f . . 
            . . . f e e e f f e e e e f . . 
            . . . f f f f e e 2 2 2 2 e f . 
            . . . f e 2 2 2 f f f f e 2 f . 
            . . f f f f f f f e e e f f f . 
            . . f f e 4 4 e b f 4 4 e e f . 
            . . f e e 4 d 4 1 f d d e f . . 
            . . . f e e e 4 d d d d f . . . 
            . . . . f f e e 4 4 4 e f . . . 
            . . . . . 4 d d e 2 2 2 f . . . 
            . . . . . e d d e 2 2 2 f . . . 
            . . . . . f e e f 4 5 5 f . . . 
            . . . . . . f f f f f f . . . . 
            . . . . . . . f f f . . . . . . 
            `, SpriteKind.Player)
        プレイヤー.ay = 420
        scene.cameraFollowSprite(プレイヤー)
        tiles.placeOnTile(プレイヤー, スプライトの配置位置)
    }
}
function タイルマップ初期化 () {
    tiles.setCurrentTilemap(tilemap`レベル1`)
    tiles.setTileAt(tiles.getTileLocation(0, 7), assets.tile`transparency16`)
    列 = 0
    while (列 < 50) {
        行2 = randint(4, 7)
        for (let index = 0; index < randint(2, 4); index++) {
            タイル座標 = tiles.getTileLocation(列, 行2)
            tiles.setTileAt(タイル座標, sprites.builtin.brick)
            tiles.setWallAt(タイル座標, true)
            列 += 1
        }
    }
}
controller.A.onEvent(ControllerButtonEvent.Released, function () {
    sideScroller.dampJump(プレイヤー, 0.5)
})
controller.left.onEvent(ControllerButtonEvent.Released, function () {
    sideScroller.startBrake(プレイヤー, 100)
})
let タイル座標: tiles.Location = null
let 行2 = 0
let 敵スプライト3: Sprite = null
let スプライトの配置位置: tiles.Location = null
let 列 = 0
let プレイヤー: Sprite = null
タイルマップ初期化()
プレイヤー初期化()
敵初期化()
game.onUpdate(function () {
    if (プレイヤー.tilemapLocation().row >= 7) {
        game.gameOver(false)
    }
    enemySpawner.reverseEnemiesOnWall()
    enemySpawner.destroyEnemiesInPit(6)
    if (controller.left.isPressed()) {
        sideScroller.accelerate(プレイヤー, -1, 20)
    } else if (controller.right.isPressed()) {
        sideScroller.accelerate(プレイヤー, 1, 20)
    }
    sideScroller.stepBrake(プレイヤー)
})
