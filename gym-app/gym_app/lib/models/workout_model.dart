class WorkoutModel {
  const WorkoutModel({
    required this.id,
    required this.title,
    required this.description,
    required this.durationMinutes,
  });

  final String id;
  final String title;
  final String description;
  final int durationMinutes;

  Map<String, dynamic> toMap() {
    return {
      'id': id,
      'title': title,
      'description': description,
      'durationMinutes': durationMinutes,
    };
  }
}
