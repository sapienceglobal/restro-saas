import 'dart:async';
import 'dart:convert';
import 'package:flutter/material.dart';
import 'package:http/http.dart' as http;

class TenantBranding {
  final String tenantId;
  final String appName;
  final Color? primaryColor;
  final Color? secondaryColor;
  final String? logoUrl;

  const TenantBranding({
    required this.tenantId,
    required this.appName,
    this.primaryColor,
    this.secondaryColor,
    this.logoUrl,
  });
}

class TenantConfig {
  static const String tenantId = String.fromEnvironment(
    'TENANT_ID',
    defaultValue: 'masala-house',
  );

  static const String defaultAppName = String.fromEnvironment(
    'APP_NAME',
    defaultValue: 'Sapience Restaurant',
  );

  static const String apiBaseUrl = String.fromEnvironment(
    'API_BASE_URL',
    defaultValue: 'http://10.0.2.2:5050',
  );

  static const String primaryColorHex = String.fromEnvironment(
    'PRIMARY_COLOR_HEX',
    defaultValue: '',
  );

  static const String secondaryColorHex = String.fromEnvironment(
    'SECONDARY_COLOR_HEX',
    defaultValue: '',
  );

  static final ValueNotifier<TenantBranding> branding = ValueNotifier<TenantBranding>(
    TenantBranding(
      tenantId: tenantId,
      appName: defaultAppName,
      primaryColor: _parseHexColor(primaryColorHex),
      secondaryColor: _parseHexColor(secondaryColorHex),
    ),
  );

  static Color? _parseHexColor(String? raw) {
    if (raw == null || raw.trim().isEmpty) return null;
    final clean = raw.trim().replaceAll('#', '');
    if (clean.length == 6) {
      final val = int.tryParse('FF$clean', radix: 16);
      return val != null ? Color(val) : null;
    }
    if (clean.length == 8) {
      final val = int.tryParse(clean, radix: 16);
      return val != null ? Color(val) : null;
    }
    return null;
  }

  static Future<void> loadRemoteBranding() async {
    try {
      final cleanBase = apiBaseUrl.replaceAll(RegExp(r'/+$'), '');
      final uri = Uri.parse('$cleanBase/api/platform/mobile-config/$tenantId');
      final response = await http.get(
        uri,
        headers: {
          'Accept': 'application/json',
          'x-tenant-id': tenantId,
        },
      ).timeout(const Duration(seconds: 3));

      if (response.statusCode >= 200 && response.statusCode < 300) {
        final decoded = json.decode(response.body);
        final data = decoded['data'];
        if (data is Map) {
          final theme = data['themeConfig'] is Map ? data['themeConfig'] as Map : const {};
          final remoteName = (data['appName'] ?? '').toString().trim();
          final remotePrimary = _parseHexColor(theme['primaryColor']?.toString());
          final remoteSecondary = _parseHexColor(theme['darkColor']?.toString());
          final logo = theme['logoUrl']?.toString();

          branding.value = TenantBranding(
            tenantId: tenantId,
            appName: remoteName.isNotEmpty ? remoteName : branding.value.appName,
            primaryColor: remotePrimary ?? branding.value.primaryColor,
            secondaryColor: remoteSecondary ?? branding.value.secondaryColor,
            logoUrl: (logo != null && logo.isNotEmpty) ? logo : branding.value.logoUrl,
          );
        }
      }
    } catch (e) {
      debugPrint('[TenantConfig] Using compile-time branding for $tenantId ($e)');
    }
  }
}
