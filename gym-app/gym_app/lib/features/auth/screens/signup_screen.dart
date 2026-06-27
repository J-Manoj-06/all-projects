import 'package:flutter/material.dart';
import 'package:gym_app/features/auth/controllers/auth_controller.dart';
import 'package:gym_app/routes/app_routes.dart';
import 'package:gym_app/utils/helpers.dart';
import 'package:gym_app/utils/validators.dart';
import 'package:gym_app/widgets/custom_button.dart';
import 'package:gym_app/widgets/custom_textfield.dart';

class SignupScreen extends StatefulWidget {
  const SignupScreen({super.key, this.selectedRole = 'user'});

  final String selectedRole;

  @override
  State<SignupScreen> createState() => _SignupScreenState();
}

class _SignupScreenState extends State<SignupScreen> {
  final _formKey = GlobalKey<FormState>();
  final _emailController = TextEditingController();
  final _passwordController = TextEditingController();
  final _authController = AuthController();
  bool _isLoading = false;

  @override
  void dispose() {
    _emailController.dispose();
    _passwordController.dispose();
    super.dispose();
  }

  Future<void> _signup() async {
    if (!_formKey.currentState!.validate()) return;
    setState(() => _isLoading = true);

    await _authController.signup(
      email: _emailController.text.trim(),
      password: _passwordController.text,
      role: widget.selectedRole,
    );

    if (!mounted) return;
    setState(() => _isLoading = false);
    Helpers.showSnackBar(context, 'Account created. Please login.');
    Navigator.pushReplacementNamed(
      context,
      AppRoutes.login,
      arguments: widget.selectedRole,
    );
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Sign Up')),
      body: Center(
        child: ConstrainedBox(
          constraints: const BoxConstraints(maxWidth: 420),
          child: Padding(
            padding: const EdgeInsets.all(24),
            child: Form(
              key: _formKey,
              child: Column(
                mainAxisSize: MainAxisSize.min,
                crossAxisAlignment: CrossAxisAlignment.stretch,
                children: [
                  Text(
                    'Create ${widget.selectedRole.toUpperCase()} account',
                    style: Theme.of(context).textTheme.titleLarge,
                  ),
                  const SizedBox(height: 16),
                  CustomTextField(
                    controller: _emailController,
                    label: 'Email',
                    keyboardType: TextInputType.emailAddress,
                    validator: Validators.email,
                  ),
                  const SizedBox(height: 12),
                  CustomTextField(
                    controller: _passwordController,
                    label: 'Password',
                    obscureText: true,
                    validator: Validators.password,
                  ),
                  const SizedBox(height: 20),
                  CustomButton(
                    label: _isLoading ? 'Creating account...' : 'Sign Up',
                    onPressed: _isLoading ? null : _signup,
                  ),
                ],
              ),
            ),
          ),
        ),
      ),
    );
  }
}
