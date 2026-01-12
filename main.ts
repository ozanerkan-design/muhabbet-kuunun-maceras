namespace SpriteKind {
    export const npc = SpriteKind.create()
}
controller.up.onEvent(ControllerButtonEvent.Pressed, function () {
    if (mySprite.vy == 0) {
        mySprite.vy = -145
        if (controller.right.isPressed()) {
            animation.runImageAnimation(
            mySprite,
            assets.animation`myAnim`,
            200,
            false
            )
        }
        if (controller.left.isPressed()) {
            animation.runImageAnimation(
            mySprite,
            assets.animation`myAnim0`,
            200,
            false
            )
        }
    }
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile65`, function (sprite, location) {
    if (controller.up.isPressed()) {
        mySprite.vy = -145
        if (controller.right.isPressed()) {
            animation.runImageAnimation(
            mySprite,
            assets.animation`myAnim`,
            200,
            false
            )
        }
        if (controller.left.isPressed()) {
            animation.runImageAnimation(
            mySprite,
            assets.animation`myAnim0`,
            200,
            false
            )
        }
    }
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile175`, function (sprite, location) {
    tiles.setCurrentTilemap(tilemap`level4`)
    tiles.placeOnRandomTile(mySprite, assets.tile`myTile167`)
})
controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    if (controller.right.isPressed()) {
        animation.runImageAnimation(
        mySprite,
        assets.animation`myAnim1`,
        150,
        false
        )
    } else {
        animation.runImageAnimation(
        mySprite,
        assets.animation`myAnim2`,
        150,
        false
        )
    }
    if (controller.left.isPressed()) {
        animation.runImageAnimation(
        mySprite,
        assets.animation`myAnim2`,
        150,
        false
        )
    } else {
        animation.runImageAnimation(
        mySprite,
        assets.animation`myAnim1`,
        150,
        false
        )
    }
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile135`, function (sprite, location) {
    tiles.placeOnRandomTile(mySprite, assets.tile`myTile167`)
    info.changeLifeBy(-1)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile67`, function (sprite, location) {
    if (controller.up.isPressed()) {
        mySprite.vy = -145
        if (controller.right.isPressed()) {
            animation.runImageAnimation(
            mySprite,
            assets.animation`myAnim`,
            200,
            false
            )
        }
        if (controller.left.isPressed()) {
            animation.runImageAnimation(
            mySprite,
            assets.animation`myAnim0`,
            200,
            false
            )
        }
    }
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile163`, function (sprite, location) {
    tiles.setCurrentTilemap(tilemap`level3`)
    tiles.placeOnRandomTile(mySprite, assets.tile`myTile167`)
})
controller.left.onEvent(ControllerButtonEvent.Pressed, function () {
    mySprite.setImage(assets.image`myImage2`)
    pause(100)
    mySprite.setImage(assets.image`myImage0`)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile171`, function (sprite, location) {
    tiles.placeOnRandomTile(mySprite, assets.tile`myTile167`)
    info.changeLifeBy(-1)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile157`, function (sprite, location) {
    if (controller.up.isPressed()) {
        mySprite.vy = -120
        if (controller.right.isPressed()) {
            animation.runImageAnimation(
            mySprite,
            assets.animation`myAnim`,
            200,
            false
            )
        }
        if (controller.left.isPressed()) {
            animation.runImageAnimation(
            mySprite,
            assets.animation`myAnim0`,
            200,
            false
            )
        }
    }
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile137`, function (sprite, location) {
    tiles.placeOnRandomTile(mySprite, assets.tile`myTile167`)
    info.changeLifeBy(-1)
})
controller.right.onEvent(ControllerButtonEvent.Pressed, function () {
    mySprite.setImage(assets.image`myImage1`)
    pause(100)
    mySprite.setImage(assets.image`myImage`)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile66`, function (sprite, location) {
    if (controller.up.isPressed()) {
        mySprite.vy = -145
        if (controller.right.isPressed()) {
            animation.runImageAnimation(
            mySprite,
            assets.animation`myAnim`,
            200,
            false
            )
        }
        if (controller.left.isPressed()) {
            animation.runImageAnimation(
            mySprite,
            assets.animation`myAnim0`,
            200,
            false
            )
        }
    }
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile158`, function (sprite, location) {
    mySprite.vy = -150
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile170`, function (sprite, location) {
    tiles.setCurrentTilemap(tilemap`level2`)
    tiles.placeOnRandomTile(mySprite, assets.tile`myTile167`)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile156`, function (sprite, location) {
    if (controller.up.isPressed()) {
        mySprite.vy = -145
        if (controller.right.isPressed()) {
            animation.runImageAnimation(
            mySprite,
            assets.animation`myAnim`,
            200,
            false
            )
        }
        if (controller.left.isPressed()) {
            animation.runImageAnimation(
            mySprite,
            assets.animation`myAnim0`,
            200,
            false
            )
        }
    }
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile136`, function (sprite, location) {
    tiles.placeOnRandomTile(mySprite, assets.tile`myTile167`)
    info.changeLifeBy(-1)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile68`, function (sprite, location) {
    tiles.placeOnRandomTile(mySprite, assets.tile`myTile167`)
    info.changeLifeBy(-1)
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile162`, function (sprite, location) {
    if (controller.up.isPressed()) {
        mySprite.vy = -145
        if (controller.right.isPressed()) {
            mySprite.setImage(assets.image`myImage6`)
        }
        if (controller.left.isPressed()) {
            mySprite.setImage(assets.image`myImage5`)
        }
    }
})
scene.onOverlapTile(SpriteKind.Player, assets.tile`myTile176`, function (sprite, location) {
    game.showLongText("1.oyun bitti ", DialogLayout.Full)
    game.showLongText("2.oyun başladı", DialogLayout.Full)
    scene.setBackgroundImage(assets.image`myImage17`)
    tiles.setCurrentTilemap(tilemap`level5`)
    tiles.placeOnRandomTile(mySprite, assets.tile`myTile167`)
    game.showLongText("garip ormana geldim", DialogLayout.Bottom)
    for (let value_2 of tiles.getTilesByType(assets.tile`myTile166`)) {
        mySprite3 = sprites.create(assets.image`myImage8`, SpriteKind.Enemy)
        tiles.placeOnTile(mySprite3, value_2)
    }
})
let mySprite3: Sprite = null
let mySprite2: Sprite = null
let mySprite: Sprite = null
mySprite = sprites.create(assets.image`myImage`, SpriteKind.Player)
info.setLife(10)
controller.moveSprite(mySprite, 100, 0)
mySprite.ay = 300
scene.setBackgroundImage(assets.image`myImage16`)
scene.cameraFollowSprite(mySprite)
tiles.setCurrentTilemap(tilemap`level1`)
tiles.placeOnRandomTile(mySprite, assets.tile`myTile167`)
for (let value of tiles.getTilesByType(assets.tile`myTile173`)) {
    mySprite2 = sprites.create(assets.image`myImage9`, SpriteKind.npc)
    tiles.placeOnTile(mySprite2, value)
    tiles.setTileAt(value, assets.tile`myTile172`)
}
for (let value_2 of tiles.getTilesByType(assets.tile`myTile166`)) {
    mySprite3 = sprites.create(assets.image`myImage8`, SpriteKind.Enemy)
    tiles.placeOnTile(mySprite3, value_2)
}
sprites.destroy(mySprite3)
forever(function () {
    if (mySprite.isHittingTile(CollisionDirection.Left) || mySprite.isHittingTile(CollisionDirection.Right)) {
        if (controller.right.isPressed()) {
            mySprite.setImage(assets.image`myImage6`)
        }
        if (controller.left.isPressed()) {
            mySprite.setImage(assets.image`myImage5`)
        }
        mySprite.ay = 150
        if (controller.up.isPressed()) {
            mySprite.vy = -120
        }
    } else {
        mySprite.ay = 300
    }
    if (mySprite.overlapsWith(mySprite2)) {
        game.showLongText("merhaba ben ayı ben sana bir görev verecem ", DialogLayout.Bottom)
        game.showLongText("sen mistik ormana gidip dev robot kuşu yok et ", DialogLayout.Bottom)
        game.showLongText("tamam ayı ", DialogLayout.Bottom)
        game.showLongText("bu arada bana bigmac vermeyi unutma", DialogLayout.Bottom)
        sprites.destroy(mySprite2)
    }
    if (mySprite.overlapsWith(mySprite3)) {
        if (controller.B.isPressed()) {
            sprites.destroy(mySprite3)
        } else {
            tiles.placeOnRandomTile(mySprite, assets.tile`myTile167`)
            info.changeLifeBy(-1)
        }
    }
})
