class AuthService {
  Future<bool> login({required String email, required String password}) async {
    // Replace with Firebase Auth sign in.
    return email.isNotEmpty && password.isNotEmpty;
  }

  Future<void> signup({
    required String email,
    required String password,
    required String role,
  }) async {
    // Replace with Firebase Auth + Firestore profile write.
  }

  Future<void> logout() async {
    // Replace with FirebaseAuth.instance.signOut().
  }
}
