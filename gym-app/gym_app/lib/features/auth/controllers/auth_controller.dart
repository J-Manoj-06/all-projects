import 'package:gym_app/services/auth_service.dart';

class AuthController {
  AuthController({AuthService? authService})
    : _authService = authService ?? AuthService();

  final AuthService _authService;

  Future<bool> login({required String email, required String password}) {
    return _authService.login(email: email, password: password);
  }

  Future<void> signup({
    required String email,
    required String password,
    required String role,
  }) {
    return _authService.signup(email: email, password: password, role: role);
  }
}
