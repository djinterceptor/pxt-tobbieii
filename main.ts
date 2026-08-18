basic.forever(function () {
    // Rotate for 3 seconds to the left
    tobbieIIv2.rotateTime(tobbieIIv2.RotateDirection.Left, 4)
    // Walk indefinitely
    tobbieIIv2.walk(tobbieIIv2.MoveDirection.Forward)
    basic.pause(1000)
    // Stop if there is an obstacle
    if (tobbieIIv2.isObstacle(tobbieIIv2.IRSide.Right)) {
        tobbieIIv2.stopWalk()
    }
    tobbieIIv2.shakeHead(2)
})
