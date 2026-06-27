class AttendanceModel {
  const AttendanceModel({
    required this.id,
    required this.userId,
    required this.date,
    required this.present,
  });

  final String id;
  final String userId;
  final DateTime date;
  final bool present;

  Map<String, dynamic> toMap() {
    return {
      'id': id,
      'userId': userId,
      'date': date.toIso8601String(),
      'present': present,
    };
  }
}
