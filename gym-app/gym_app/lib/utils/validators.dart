class Validators {
  const Validators._();

  static String? email(String? value) {
    final input = value?.trim() ?? '';
    if (input.isEmpty) return 'Email is required';
    final valid = RegExp(r'^[^@\s]+@[^@\s]+\.[^@\s]+$').hasMatch(input);
    if (!valid) return 'Enter a valid email';
    return null;
  }

  static String? password(String? value) {
    final input = value ?? '';
    if (input.length < 6) return 'Password must be at least 6 characters';
    return null;
  }
}
