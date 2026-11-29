// سیستم رسانه — پاسخ پروژهٔ جلسه ۲۰
abstract class Media {
  String get title;
  void play() => print('Playing: $title');
  void pause() => print('Paused: $title');
  void stop() => print('Stopped: $title');
}

class Video extends Media {
  @override final String title;
  Video(this.title);
  @override void play() => print('Playing video: $title');
}

class Audio extends Media {
  @override final String title;
  Audio(this.title);
  @override void play() => print('Playing audio: $title');
}

class Playlist {
  final List<Media> items = [];
  void add(Media m) => items.add(m);
  void playAll() {
    for (var m in items) m.play();
  }
}

void main() {
  var playlist = Playlist()
    ..add(Video('Movie.mp4'))
    ..add(Audio('Song.mp3'))
    ..add(Video('Clip.mp4'));
  playlist.playAll();
}
