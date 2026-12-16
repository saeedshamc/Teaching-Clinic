# راه‌حل تمرین‌های جلسه ۱۲۶

## آسان

```kotlin
implementation(libs.media3.exoplayer)
implementation(libs.media3.ui)
```

```kotlin
val player = ExoPlayer.Builder(context).build().apply {
    setMediaItem(MediaItem.fromUri(uri))
    prepare()
}
```

## متوسط

```kotlin
AndroidView(
    factory = { ctx -> PlayerView(ctx).apply { this.player = player } },
    modifier = Modifier.fillMaxWidth()
)
```

## سخت

```kotlin
player.addListener(object : Player.Listener {
    override fun onPlaybackStateChanged(state: Int) { }
    override fun onIsPlayingChanged(isPlaying: Boolean) { }
})
```
