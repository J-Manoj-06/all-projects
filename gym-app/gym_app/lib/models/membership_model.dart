class MembershipModel {
  const MembershipModel({
    required this.id,
    required this.userId,
    required this.plan,
    required this.startDate,
    required this.endDate,
  });

  final String id;
  final String userId;
  final String plan;
  final DateTime startDate;
  final DateTime endDate;

  Map<String, dynamic> toMap() {
    return {
      'id': id,
      'userId': userId,
      'plan': plan,
      'startDate': startDate.toIso8601String(),
      'endDate': endDate.toIso8601String(),
    };
  }
}
