class AppDateUtils {
  const AppDateUtils._();

  static String toIsoDate(DateTime dateTime) {
    return dateTime.toIso8601String().split('T').first;
  }
}
