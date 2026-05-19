for (let index = 0; index < 3; index++) {
    music.play(music.stringPlayable("C D E F C D E F ", 130), music.PlaybackMode.LoopingInBackground)
    basic.showIcon(IconNames.No)
    basic.showLeds(`
        # . . . .
        . # . . .
        . . # . .
        . . . # .
        . . . . #
        `)
    basic.showLeds(`
        . . . . #
        . . . # .
        . . # . .
        . # . . .
        # . . . .
        `)
}
basic.forever(function () {
    music.play(music.stringPlayable("C5 B A B C5 B A C5 ", 467), music.PlaybackMode.LoopingInBackground)
    basic.showIcon(IconNames.Heart)
    basic.showLeds(`
        # # # # .
        # . . . .
        # # # . .
        # . . . .
        # # # # .
        `)
    basic.showLeds(`
        # . . . .
        # . . . .
        # . . . .
        # . . . .
        # # # # .
        `)
    basic.showLeds(`
        # . . . #
        # . . . #
        # # . # #
        . # # # .
        . . # . .
        `)
    basic.showLeds(`
        . . # . .
        . . . . .
        . . # . .
        . . # . .
        . . # . .
        `)
    basic.showLeds(`
        # # # . .
        # . . # .
        # # # # .
        # . # . .
        # . . # .
        `)
    basic.showLeds(`
        . # # # .
        # . . . #
        # # # # #
        # . . . #
        # . . . #
        `)
})
basic.forever(function () {
	
})
