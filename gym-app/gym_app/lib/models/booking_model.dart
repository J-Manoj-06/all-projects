class BookingModel {
  const BookingModel({
    required this.id,
    required this.userId,
    required this.slotId,
    required this.timestamp,
  });

  final String id;
  final String userId;
  final String slotId;
  final DateTime timestamp;

  Map<String, dynamic> toMap() {
    return {
      'id': id,
      'userId': userId,
      'slotId': slotId,
      'timestamp': timestamp.toIso8601String(),
    };
  }
}
