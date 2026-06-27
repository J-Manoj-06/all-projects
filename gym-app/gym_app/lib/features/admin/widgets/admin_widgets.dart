import 'package:flutter/material.dart';

class AdminSectionHeader extends StatelessWidget {
  const AdminSectionHeader({required this.title, super.key});

  final String title;

  @override
  Widget build(BuildContext context) {
    return Text(title, style: Theme.of(context).textTheme.titleLarge);
  }
}
