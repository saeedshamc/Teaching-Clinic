# جلسه ۱۲۶ — Media3 و ExoPlayer

## اهداف یادگیری

- Media3 را راه‌اندازی کنید — `media3-exoplayer`، `media3-ui`.
- `ExoPlayer` instance بسازید.
- `PlayerView` با `AndroidView` در Compose.
- `MediaItem` برای video/audio sources.
- Play/pause/seek controls.
- `Player.Listener` برای playback events.

## پیش‌نیازها

- جلسهٔ ۱۲۵ کامل شده باشد.
- AndroidView interop را بشناسید.

## زمان پیشنهادی

۴۵ دقیقه.

---

## بخش ۱ — Dependencies

```kotlin
media3 = "1.5.0"
media3-exoplayer = { group = "androidx.media3", name = "media3-exoplayer", version.ref = "media3" }
media3-ui = { group = "androidx.media3", name = "media3-ui", version.ref = "media3" }
media3-common = { group = "androidx.media3", name = "media3-common", version.ref = "media3" }
```

---

## بخش ۲ — ExoPlayer Setup

```kotlin
val player = remember {
    ExoPlayer.Builder(context).build().apply {
        val videoUri = Uri.parse("https://example.com/video.mp4")
        setMediaItem(MediaItem.fromUri(videoUri))
        prepare()
    }
}

DisposableEffect(Unit) {
    onDispose { player.release() }
}
```

---

## بخش ۳ — PlayerView in Compose

```kotlin
AndroidView(
    factory = { ctx ->
        PlayerView(ctx).apply {
            this.player = player
            useController = true
        }
    },
    modifier = Modifier.fillMaxWidth()
)
```

---

## بخش ۴ — Controls

```kotlin
Button(onClick = {
    if (player.isPlaying) {
        player.pause()
    } else {
        player.play()
    }
}) {
    Text(if (player.isPlaying) "Pause" else "Play")
}

Button(onClick = { player.seekTo(0) }) {
    Text("Restart")
}
```

---

## بخش ۵ — Playlist

```kotlin
val mediaItems = listOf(
    MediaItem.fromUri("https://example.com/video1.mp4"),
    MediaItem.fromUri("https://example.com/video2.mp4"),
    MediaItem.fromUri("https://example.com/video3.mp4")
)

player.setMediaItems(mediaItems)
player.prepare()
```

---

## بخش ۶ — Player.Listener

```kotlin
player.addListener(object : Player.Listener {
    override fun onPlaybackStateChanged(state: Int) {
        when (state) {
            Player.STATE_IDLE -> { }
            Player.STATE_BUFFERING -> { }
            Player.STATE_READY -> { }
            Player.STATE_ENDED -> { }
        }
    }

    override fun onIsPlayingChanged(isPlaying: Boolean) {
        // Update UI
    }
})
```

---

## بخش ۷ — Common Mistakes

| اشتباه | درست |
|---|---|
| forget `player.release()` | در `onDispose` |
| forget `prepare()` | برای buffering |
| `PlayerView` بدون `useController` | `useController = true` |
| main thread player creation | `remember` در composable OK |
| forget INTERNET permission | برای network streams |

---

## جمع‌بندی

در این جلسه Media3، `ExoPlayer`، `PlayerView` و playback controls را یاد گرفتید.

**جلسهٔ بعد:** `18-media-and-device-features/session-127-location-maps/` — Location و Maps
