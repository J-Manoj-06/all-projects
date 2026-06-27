import 'package:flutter/material.dart';
import 'package:gym_app/routes/app_routes.dart';
import 'package:gym_app/widgets/custom_button.dart';

class RoleSelectionScreen extends StatelessWidget {
  const RoleSelectionScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Select Role')),
      body: Center(
        child: ConstrainedBox(
          constraints: const BoxConstraints(maxWidth: 420),
          child: Padding(
            padding: const EdgeInsets.all(24),
            child: Column(
              mainAxisSize: MainAxisSize.min,
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [
                Text(
                  'Gym Management App',
                  style: Theme.of(context).textTheme.headlineMedium,
                  textAlign: TextAlign.center,
                ),
                const SizedBox(height: 12),
                Text(
                  'Choose how you want to continue.',
                  style: Theme.of(context).textTheme.bodyLarge,
                  textAlign: TextAlign.center,
                ),
                const SizedBox(height: 24),
                CustomButton(
                  label: 'Continue as User',
                  onPressed: () {
                    Navigator.pushNamed(
                      context,
                      AppRoutes.login,
                      arguments: 'user',
                    );
                  },
                ),
                const SizedBox(height: 12),
                CustomButton(
                  label: 'Continue as Admin',
                  onPressed: () {
                    Navigator.pushNamed(
                      context,
                      AppRoutes.login,
                      arguments: 'admin',
                    );
                  },
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }
}
