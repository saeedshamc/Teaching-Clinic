// Result Type — پاسخ پروژهٔ جلسه ۴۱
sealed class Result<T> {
  const Result();

  factory Result.success(T data) = Success<T>;
  factory Result.failure(String error) = Failure<T>;
  factory Result.loading() = Loading<T>;

  R when<R>({
    required R Function(T data) success,
    required R Function(String error) failure,
    required R Function() loading,
  }) {
    return switch (this) {
      Success(data: var d) => success(d),
      Failure(error: var e) => failure(e),
      Loading() => loading(),
    };
  }

  Result<R> map<R>(R Function(T data) transform) {
    return switch (this) {
      Success(data: var d) => Result.success(transform(d)),
      Failure(error: var e) => Result.failure(e),
      Loading() => Result.loading(),
    };
  }

  Result<R> flatMap<R>(Result<R> Function(T data) transform) {
    return switch (this) {
      Success(data: var d) => transform(d),
      Failure(error: var e) => Result.failure(e),
      Loading() => Result.loading(),
    };
  }
}

class Success<T> extends Result<T> {
  final T data;
  const Success(this.data);
}

class Failure<T> extends Result<T> {
  final String error;
  const Failure(this.error);
}

class Loading<T> extends Result<T> {
  const Loading();
}

void main() {
  var r1 = Result<int>.success(42);
  var r2 = Result<int>.failure('Network error');
  var r3 = Result<int>.loading();

  print('r1: ${r1.when(success: (d) => 'Success: $d', failure: (e) => 'Failed: $e', loading: () => 'Loading')}');
  print('r2: ${r2.when(success: (d) => 'Success: $d', failure: (e) => 'Failed: $e', loading: () => 'Loading')}');
  print('r3: ${r3.when(success: (d) => 'Success: $d', failure: (e) => 'Failed: $e', loading: () => 'Loading')}');

  var doubled = r1.map((d) => d * 2);
  print('Doubled: ${doubled.when(success: (d) => '$d', failure: (e) => 'Error', loading: () => 'Loading')}');
}
