import 'package:flutter/material.dart';
import 'package:gym_app/features/admin/screens/attendance_screen.dart';
import 'package:gym_app/features/admin/screens/dashboard_screen.dart';
import 'package:gym_app/features/admin/screens/members_screen.dart';
import 'package:gym_app/features/admin/screens/payments_screen.dart';
import 'package:gym_app/features/admin/screens/slots_screen.dart';
import 'package:gym_app/features/auth/screens/login_screen.dart';
import 'package:gym_app/features/auth/screens/role_selection_screen.dart';
import 'package:gym_app/features/auth/screens/signup_screen.dart';
import 'package:gym_app/features/user/screens/home_screen.dart';
import 'package:gym_app/features/user/screens/profile_screen.dart';
import 'package:gym_app/features/user/screens/progress_screen.dart';
import 'package:gym_app/features/user/screens/schedule_screen.dart';
import 'package:gym_app/features/user/screens/workout_screen.dart';

class AppRoutes {
  const AppRoutes._();

  static const String roleSelection = '/';
  static const String login = '/login';
  static const String signup = '/signup';

  static const String userHome = '/user/home';
  static const String userSchedule = '/user/schedule';
  static const String userProgress = '/user/progress';
  static const String userWorkout = '/user/workout';
  static const String userProfile = '/user/profile';

  static const String adminDashboard = '/admin/dashboard';
  static const String adminMembers = '/admin/members';
  static const String adminSlots = '/admin/slots';
  static const String adminAttendance = '/admin/attendance';
  static const String adminPayments = '/admin/payments';

  static final Map<String, WidgetBuilder> routes = {
    roleSelection: (_) => const RoleSelectionScreen(),
    login: (_) => const LoginScreen(),
    signup: (_) => const SignupScreen(),
    userHome: (_) => const HomeScreen(),
    userSchedule: (_) => const ScheduleScreen(),
    userProgress: (_) => const ProgressScreen(),
    userWorkout: (_) => const WorkoutScreen(),
    userProfile: (_) => const ProfileScreen(),
    adminDashboard: (_) => const DashboardScreen(),
    adminMembers: (_) => const MembersScreen(),
    adminSlots: (_) => const SlotsScreen(),
    adminAttendance: (_) => const AttendanceScreen(),
    adminPayments: (_) => const PaymentsScreen(),
  };

  static Route<dynamic>? onGenerateRoute(RouteSettings settings) {
    if (settings.name == login) {
      final role = settings.arguments as String? ?? 'user';
      return MaterialPageRoute<void>(
        builder: (_) => LoginScreen(selectedRole: role),
      );
    }
    if (settings.name == signup) {
      final role = settings.arguments as String? ?? 'user';
      return MaterialPageRoute<void>(
        builder: (_) => SignupScreen(selectedRole: role),
      );
    }
    return null;
  }
}
