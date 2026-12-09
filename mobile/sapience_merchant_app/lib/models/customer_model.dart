class CustomerTelemetry {
  final String? ip;
  final String? os;
  final String? deviceType;
  final String? browser;
  final String? locationDisplay;
  final String? networkCarrier;
  final String? networkType;

  const CustomerTelemetry({
    this.ip,
    this.os,
    this.deviceType,
    this.browser,
    this.locationDisplay,
    this.networkCarrier,
    this.networkType,
  });

  static String? _cleanString(dynamic value) {
    if (value == null) return null;
    final trimmed = value.toString().trim();
    return trimmed.isEmpty ? null : trimmed;
  }

  factory CustomerTelemetry.fromJson(Map<String, dynamic> json) {
    return CustomerTelemetry(
      ip: _cleanString(json['ip']),
      os: _cleanString(json['os']),
      deviceType: _cleanString(json['deviceType']),
      browser: _cleanString(json['browser']),
      locationDisplay: _cleanString(json['locationDisplay']),
      networkCarrier: _cleanString(json['networkCarrier']),
      networkType: _cleanString(json['networkType']),
    );
  }

  bool get hasAnyData =>
      ip != null ||
      os != null ||
      deviceType != null ||
      browser != null ||
      locationDisplay != null ||
      networkCarrier != null ||
      networkType != null;
}

class Customer {
  final String id;
  final String customerId;
  final String name;
  final String? email;
  final String? phone;
  final String group;
  final String loyaltyTier;
  final int totalOrders;
  final double totalSpent;
  final String? lastOrderDate;
  final String status;
  final List<String> loginPlatforms;
  final DateTime? createdAt;
  final DateTime? registeredAt;
  final String registrationPlatform;
  final String registrationDeviceOs;
  final String registrationSource;
  final List<String> socialProviders;
  final bool isEmailVerified;
  final DateTime? lastLogin;
  final int loyaltyPoints;
  final int savedAddressesCount;
  final String? referralCode;
  final bool hasAccount;
  final CustomerTelemetry? lastTelemetry;
  final String? backendSegment;
  final String? backendTag;
  final String? backendBadge;

  Customer({
    required this.id,
    required this.customerId,
    required this.name,
    this.email,
    this.phone,
    required this.group,
    required this.loyaltyTier,
    this.totalOrders = 0,
    this.totalSpent = 0.0,
    this.lastOrderDate,
    required this.status,
    this.loginPlatforms = const [],
    this.createdAt,
    this.registeredAt,
    this.registrationPlatform = 'unknown',
    this.registrationDeviceOs = 'unknown',
    this.registrationSource = 'unknown',
    this.socialProviders = const [],
    this.isEmailVerified = false,
    this.lastLogin,
    this.loyaltyPoints = 0,
    this.savedAddressesCount = 0,
    this.referralCode,
    this.hasAccount = false,
    this.lastTelemetry,
    this.backendSegment,
    this.backendTag,
    this.backendBadge,
  });

  static DateTime? _parseLocalDate(dynamic raw) {
    if (raw == null) return null;
    final parsed = DateTime.tryParse(raw.toString());
    return parsed?.toLocal();
  }

  static List<String> _parseStringList(dynamic raw) {
    if (raw is! List) return const [];
    return raw
        .map((e) => e?.toString().trim().toLowerCase() ?? '')
        .where((e) => e.isNotEmpty)
        .toList();
  }

  static String? _cleanNullableString(dynamic raw) {
    if (raw == null) return null;
    final trimmed = raw.toString().trim();
    return trimmed.isEmpty ? null : trimmed;
  }

  factory Customer.fromJson(Map<String, dynamic> json) {
    final created = _parseLocalDate(json['createdAt']);
    final fallbackOrderDate =
        _parseLocalDate(json['firstOrderDate']) ?? _parseLocalDate(json['lastOrderDate']);
    final registered = _parseLocalDate(json['registeredAt']) ?? created ?? fallbackOrderDate;
    final telemetryRaw = json['lastTelemetry'];
    final telemetry = telemetryRaw is Map
        ? CustomerTelemetry.fromJson(Map<String, dynamic>.from(telemetryRaw))
        : null;

    return Customer(
      id: json['_id']?.toString() ?? '',
      customerId: json['customerId']?.toString() ?? '',
      name: _cleanNullableString(json['name']) ?? 'Unknown User',
      email: _cleanNullableString(json['email']),
      phone: _cleanNullableString(json['phone']),
      group: _cleanNullableString(json['group']) ?? 'General',
      loyaltyTier: _cleanNullableString(json['loyaltyTier']) ?? 'Bronze',
      totalOrders: (json['totalOrders'] is num) ? (json['totalOrders'] as num).toInt() : 0,
      totalSpent: (json['totalSpent'] is num) ? (json['totalSpent'] as num).toDouble() : 0.0,
      lastOrderDate: _cleanNullableString(json['lastOrderDate']),
      status: _cleanNullableString(json['status']) ?? 'Active',
      loginPlatforms: _parseStringList(json['loginPlatforms']),
      createdAt: created,
      registeredAt: registered,
      registrationPlatform:
          (_cleanNullableString(json['registrationPlatform']) ?? 'unknown').toLowerCase(),
      registrationDeviceOs:
          (_cleanNullableString(json['registrationDeviceOs']) ?? 'unknown').toLowerCase(),
      registrationSource:
          (_cleanNullableString(json['registrationSource']) ?? 'unknown').toLowerCase(),
      socialProviders: _parseStringList(json['socialProviders']),
      isEmailVerified: json['isEmailVerified'] == true,
      lastLogin: _parseLocalDate(json['lastLogin']),
      loyaltyPoints: (json['loyaltyPoints'] is num) ? (json['loyaltyPoints'] as num).toInt() : 0,
      savedAddressesCount:
          (json['savedAddressesCount'] is num) ? (json['savedAddressesCount'] as num).toInt() : 0,
      referralCode: _cleanNullableString(json['referralCode']),
      hasAccount: json['hasAccount'] == true,
      lastTelemetry: (telemetry != null && telemetry.hasAnyData) ? telemetry : null,
      backendSegment: _cleanNullableString(json['segment']),
      backendTag: _cleanNullableString(json['tag']),
      backendBadge: _cleanNullableString(json['badge']),
    );
  }

  /// Exact registration timestamp in local device time, falling back to createdAt.
  DateTime? get effectiveRegisteredAt => registeredAt ?? createdAt;

  /// Normalized registration platform, checking loginPlatforms as fallback.
  String get effectivePlatform {
    if (registrationPlatform.isNotEmpty && registrationPlatform != 'unknown') {
      return registrationPlatform;
    }
    if (loginPlatforms.contains('app')) return 'app';
    if (loginPlatforms.contains('web')) return 'web';
    if (loginPlatforms.contains('pos')) return 'pos';
    if (loginPlatforms.contains('admin')) return 'admin';
    return 'unknown';
  }

  bool get isMobileAppUser =>
      effectivePlatform == 'app' || loginPlatforms.contains('app');

  bool matchesPlatformFilter(String filter) {
    final f = filter.toLowerCase();
    if (f == 'all') return true;
    if (f == 'android' || f == 'ios') {
      return isMobileAppUser &&
          (registrationDeviceOs.toLowerCase() == f ||
              (lastTelemetry?.os?.toLowerCase().contains(f) ?? false));
    }
    if (f == 'app') {
      return isMobileAppUser;
    }
    if (f == 'web') {
      return effectivePlatform == 'web' || loginPlatforms.contains('web');
    }
    return effectivePlatform == f || loginPlatforms.contains(f);
  }

  bool matchesSourceFilter(String filter) {
    final f = filter.toLowerCase();
    if (f == 'all') return true;
    if (f == 'social') {
      return const ['google', 'apple', 'facebook'].contains(registrationSource) ||
          socialProviders.isNotEmpty;
    }
    return registrationSource == f;
  }

  String get platformLabel {
    switch (effectivePlatform) {
      case 'app':
        if (registrationDeviceOs == 'ios') return 'Mobile App (iOS)';
        if (registrationDeviceOs == 'android') return 'Mobile App (Android)';
        return 'Mobile App';
      case 'web':
        return 'Website';
      case 'pos':
        return 'POS';
      case 'admin':
        return 'Admin CRM';
      default:
        return 'Direct';
    }
  }

  String get sourceLabel {
    switch (registrationSource) {
      case 'manual':
        return 'Manual Signup';
      case 'guest_checkout':
        return 'Guest Checkout';
      case 'google':
        return 'Google Sign-In';
      case 'apple':
        return 'Apple Sign-In';
      case 'facebook':
        return 'Facebook Sign-In';
      case 'admin':
        return 'Added by Admin';
      default:
        return hasAccount ? 'Registered' : 'Guest';
    }
  }

  // --- Real Industry-Standard RFM Lifecycle Segmentation ---
  String get segment {
    if (backendSegment != null && backendSegment!.isNotEmpty) {
      return backendSegment!;
    }
    final tier = loyaltyTier.toLowerCase();
    if (totalSpent >= 100 || totalOrders >= 5 || tier == 'vip' || tier == 'gold' || tier == 'platinum') {
      return 'VIP';
    }
    if (totalOrders >= 3) {
      return 'Frequent';
    }
    if (totalOrders >= 2) {
      return 'Loyal';
    }
    final now = DateTime.now();
    final startOfMonth = DateTime(now.year, now.month, 1);
    if (effectiveRegisteredAt != null && effectiveRegisteredAt!.isAfter(startOfMonth)) {
      return 'New';
    }
    if (totalOrders <= 1) {
      return 'New';
    }
    return 'Regular';
  }

  String get tag {
    if (backendTag != null && backendTag!.isNotEmpty) {
      return backendTag!;
    }
    final tier = loyaltyTier.toLowerCase();
    if (totalSpent >= 100 || totalOrders >= 5 || tier == 'vip' || tier == 'gold' || tier == 'platinum') {
      return totalOrders >= 3 ? 'Frequent Customer' : 'VIP Customer';
    }
    if (totalOrders >= 3) {
      return 'Frequent Customer';
    }
    if (totalOrders >= 2) {
      return 'Loyal Customer';
    }
    final now = DateTime.now();
    final startOfMonth = DateTime(now.year, now.month, 1);
    if (effectiveRegisteredAt != null && effectiveRegisteredAt!.isAfter(startOfMonth)) {
      return 'New this month';
    }
    if (totalOrders <= 1) {
      return 'First time customer';
    }
    return 'Regular Customer';
  }

  String? get badge {
    if (backendBadge != null && backendBadge!.isNotEmpty) {
      return backendBadge;
    }
    final tier = loyaltyTier.toLowerCase();
    if (totalSpent >= 100 || totalOrders >= 5 || tier == 'vip' || tier == 'gold' || tier == 'platinum') {
      return 'VIP';
    }
    if (totalOrders >= 3) {
      return 'Frequent';
    }
    final now = DateTime.now();
    final startOfMonth = DateTime(now.year, now.month, 1);
    if ((effectiveRegisteredAt != null && effectiveRegisteredAt!.isAfter(startOfMonth)) ||
        totalOrders <= 1) {
      return 'New';
    }
    return null;
  }
}
