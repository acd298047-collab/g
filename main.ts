basic.showIcon(IconNames.Heart)
basic.showIcon(IconNames.LeftTriangle)
music.play(music.tonePlayable(262, music.beat(BeatFraction.Whole)), music.PlaybackMode.UntilDone)
radio.setGroup(1)
music._playDefaultBackground(music.builtInPlayableMelody(Melodies.Dadadadum), music.PlaybackMode.InBackground)
music.setVolume(127)
basic.forever(function () {
	
})
