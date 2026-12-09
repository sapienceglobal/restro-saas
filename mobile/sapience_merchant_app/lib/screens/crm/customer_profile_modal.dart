import 'dart:convert';

import 'package:flutter/material.dart';
import 'package:flutter/services.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:intl/intl.dart';
import 'package:url_launcher/url_launcher.dart';

import '../../models/customer_model.dart';
import '../../services/api_service.dart';
import '../order_details_screen.dart';
import 'crm_modals.dart';

class CustomerProfileModal extends StatefulWidget {
  final Customer customer;
  final String restaurantId;
  final VoidCallback onTriggerPromo;

  const CustomerProfileModal({
    super.key,
    required this.customer,
    required this.restaurantId,
    required this.onTriggerPromo,
  });

  @override
  State<CustomerProfileModal> createState() => _CustomerProfileModalState();
}

class _CustomerProfileModalState extends State<CustomerProfileModal>
    with SingleTickerProviderStateMixin {
  late TabController _tabController;
  bool _isLoading = true;
  String? _error;
  Map<String, dynamic>? _profileData;

  String _orderStatusFilter = 'all';
  String? _expandedAuditId;

  @override
  void initState() {
    super.initState();
    _tabController = TabController(length: 5, vsync: this);
    _fetchProfileData();
  }

  @override
  void dispose() {
    _tabController.dispose();
    super.dispose();
  }

  Future<void> _fetchProfileData() async {
    setState(() {
      _isLoading = true;
      _error = null;
    });
    try {
      final res = await ApiService.getCustomerProfile(widget.restaurantId, widget.customer.id);
      final decoded = json.decode(res.body);
      if (!mounted) return;
      setState(() {
        _profileData = decoded is Map && decoded['data'] is Map
            ? Map<String, dynamic>.from(decoded['data'] as Map)
            : {};
        _isLoading = false;
      });
    } catch (e) {
      if (!mounted) return;
      setState(() {
        _error = e.toString();
        _isLoading = false;
      });
    }
  }

  Map<String, dynamic> _asMap(dynamic value) {
    if (value is Map<String, dynamic>) return value;
    if (value is Map) return Map<String, dynamic>.from(value);
    return <String, dynamic>{};
  }

  List<dynamic> _asList(dynamic value) {
    if (value is List) return value;
    return const <dynamic>[];
  }

  DateTime? _parseLocalDate(dynamic raw) {
    if (raw == null) return null;
    return DateTime.tryParse(raw.toString())?.toLocal();
  }

  String _formatExactDateTime(dynamic raw) {
    final dt = _parseLocalDate(raw);
    if (dt == null) return 'Not available';
    return DateFormat('MMM d, yyyy • h:mm a').format(dt);
  }

  String _formatShortDate(dynamic raw) {
    final dt = _parseLocalDate(raw);
    if (dt == null) return 'N/A';
    return DateFormat('MMM d, yyyy').format(dt);
  }

  String _formatRelativeTime(dynamic dateStr) {
    final dt = _parseLocalDate(dateStr);
    if (dt == null) return 'No orders yet';
    final now = DateTime.now();
    final diff = now.difference(dt);
    if (diff.isNegative || diff.inMinutes < 60) return 'Just now';
    if (diff.inDays > 60) {
      final months = (diff.inDays / 30).floor();
      return '$months months ago';
    } else if (diff.inDays > 30) {
      return '1 month ago';
    } else if (diff.inDays > 0) {
      return '${diff.inDays}d ago';
    } else if (diff.inHours > 0) {
      return '${diff.inHours}h ago';
    }
    return 'Just now';
  }

  Future<void> _copyToClipboard(String text, String label) async {
    if (text.trim().isEmpty) return;
    await Clipboard.setData(ClipboardData(text: text.trim()));
    if (!mounted) return;
    ScaffoldMessenger.of(context).showSnackBar(
      SnackBar(
        content: Text('$label copied: ${text.trim()}'),
        duration: const Duration(seconds: 2),
      ),
    );
  }

  Future<void> _openExternalUrl(String url) async {
    try {
      final uri = Uri.parse(url);
      final ok = await launchUrl(uri, mode: LaunchMode.externalApplication);
      if (!ok && mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          const SnackBar(content: Text('Could not open external link.')),
        );
      }
    } catch (_) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          const SnackBar(content: Text('Could not open external link.')),
        );
      }
    }
  }

  String _sourceDisplay(String? raw, {bool hasAccount = false}) {
    switch ((raw ?? '').toLowerCase()) {
      case 'manual':
        return 'Manual Signup';
      case 'guest_checkout':
        return 'Guest Checkout (Auto)';
      case 'google':
        return 'Google Sign-In';
      case 'apple':
        return 'Apple Sign-In';
      case 'facebook':
        return 'Facebook Sign-In';
      case 'admin':
        return 'Added by Admin';
      default:
        return hasAccount ? 'Registered Account' : 'Guest Customer';
    }
  }

  String _platformDisplay(String? platform, String? os) {
    switch ((platform ?? '').toLowerCase()) {
      case 'app':
        if ((os ?? '').toLowerCase() == 'ios') return 'Mobile App (iOS)';
        if ((os ?? '').toLowerCase() == 'android') return 'Mobile App (Android)';
        return 'Mobile App';
      case 'web':
        return 'Website';
      case 'pos':
        return 'POS Terminal';
      case 'admin':
        return 'Admin CRM';
      default:
        return 'Direct / Web';
    }
  }

  String _orderPlatformBadgeLabel(String? rawSource) {
    final s = (rawSource ?? '').toLowerCase();
    if (s == 'app' || s == 'customer_app' || s == 'mobile_app') return 'Mobile App';
    if (s == 'pos') return 'POS';
    return 'Website';
  }

  void _openOrderDetails(dynamic rawOrder) {
    if (rawOrder is! Map) return;
    final orderId = (rawOrder['_id'] ?? rawOrder['id'] ?? rawOrder['orderId'])?.toString();
    if (orderId == null || orderId.isEmpty) return;
    Navigator.of(context).push(
      MaterialPageRoute(
        builder: (_) => OrderDetailsScreen(orderId: orderId),
      ),
    );
  }

  void _openOrderById(String orderId) {
    if (orderId.isEmpty) return;
    Navigator.of(context).push(
      MaterialPageRoute(
        builder: (_) => OrderDetailsScreen(orderId: orderId),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final screenWidth = MediaQuery.sizeOf(context).width;
    final double drawerWidth =
        screenWidth > 640 ? (screenWidth * 0.62).clamp(500.0, 640.0) : screenWidth;
    final orders = _asList(_profileData?['orders']);
    final telemetry = _asMap(_profileData?['telemetry']);
    final auditEvents = _asList(telemetry['auditEvents']);

    return Material(
      color: const Color(0xFFF8FAFC),
      elevation: screenWidth > 640 ? 12 : 0,
      child: Container(
        width: drawerWidth,
        height: double.infinity,
        decoration: screenWidth > 640
            ? const BoxDecoration(
                border: Border(left: BorderSide(color: Color(0xFFE2E8F0), width: 1)),
              )
            : null,
        child: Scaffold(
          backgroundColor: const Color(0xFFF8FAFC),
          appBar: AppBar(
            backgroundColor: Colors.white,
            elevation: 0,
            scrolledUnderElevation: 0,
            leading: IconButton(
              icon: const Icon(Icons.arrow_back_rounded, color: Color(0xFF0F172A), size: 22),
              onPressed: () => Navigator.pop(context),
            ),
            title: Text(
              'Customer 360° Profile',
              style: GoogleFonts.inter(
                color: const Color(0xFF0F172A),
                fontWeight: FontWeight.bold,
                fontSize: 18,
              ),
            ),
            actions: [
              PopupMenuButton<String>(
                icon: const Icon(Icons.more_vert_rounded, color: Color(0xFF64748B)),
                shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
                onSelected: (val) {
                  if (val == 'edit') {
                    CrmModals.showAddEditCustomerModal(
                      context,
                      widget.restaurantId,
                      _fetchProfileData,
                      customer: widget.customer,
                    );
                  } else if (val == 'promo') {
                    widget.onTriggerPromo();
                  } else if (val == 'refresh') {
                    _fetchProfileData();
                  }
                },
                itemBuilder: (ctx) => [
                  PopupMenuItem(
                    value: 'edit',
                    child: Row(
                      children: [
                        const Icon(Icons.edit_outlined, size: 18, color: Color(0xFF991B1B)),
                        const SizedBox(width: 8),
                        Text(
                          'Edit Customer',
                          style: GoogleFonts.inter(fontSize: 13, fontWeight: FontWeight.w500),
                        ),
                      ],
                    ),
                  ),
                  PopupMenuItem(
                    value: 'promo',
                    child: Row(
                      children: [
                        const Icon(Icons.card_giftcard_rounded, size: 18, color: Color(0xFF991B1B)),
                        const SizedBox(width: 8),
                        Text(
                          'Send Promo',
                          style: GoogleFonts.inter(fontSize: 13, fontWeight: FontWeight.w500),
                        ),
                      ],
                    ),
                  ),
                  PopupMenuItem(
                    value: 'refresh',
                    child: Row(
                      children: [
                        const Icon(Icons.refresh_rounded, size: 18, color: Color(0xFF64748B)),
                        const SizedBox(width: 8),
                        Text(
                          'Refresh Profile',
                          style: GoogleFonts.inter(fontSize: 13, fontWeight: FontWeight.w500),
                        ),
                      ],
                    ),
                  ),
                ],
              ),
            ],
          ),
          body: _isLoading
              ? const Center(child: CircularProgressIndicator(color: Color(0xFF991B1B)))
              : _error != null
                  ? Center(
                      child: Padding(
                        padding: const EdgeInsets.all(24),
                        child: Column(
                          mainAxisAlignment: MainAxisAlignment.center,
                          children: [
                            const Icon(Icons.error_outline_rounded, size: 48, color: Colors.red),
                            const SizedBox(height: 12),
                            Text(
                              _error!,
                              textAlign: TextAlign.center,
                              style: GoogleFonts.inter(color: Colors.red, fontSize: 13),
                            ),
                            const SizedBox(height: 12),
                            ElevatedButton(
                              onPressed: _fetchProfileData,
                              style: ElevatedButton.styleFrom(
                                backgroundColor: const Color(0xFF991B1B),
                              ),
                              child: const Text('Retry', style: TextStyle(color: Colors.white)),
                            ),
                          ],
                        ),
                      ),
                    )
                  : Column(
                      children: [
                        _buildTopCustomerCard(drawerWidth),
                        Container(
                          color: Colors.white,
                          width: double.infinity,
                          child: TabBar(
                            controller: _tabController,
                            isScrollable: true,
                            tabAlignment: TabAlignment.start,
                            indicatorColor: const Color(0xFF991B1B),
                            indicatorWeight: 2.5,
                            indicatorSize: TabBarIndicatorSize.label,
                            labelColor: const Color(0xFF991B1B),
                            unselectedLabelColor: const Color(0xFF64748B),
                            labelStyle: GoogleFonts.inter(
                              fontWeight: FontWeight.bold,
                              fontSize: 12.5,
                            ),
                            unselectedLabelStyle: GoogleFonts.inter(
                              fontWeight: FontWeight.w500,
                              fontSize: 12.5,
                            ),
                            tabs: [
                              const Tab(
                                child: Row(
                                  mainAxisSize: MainAxisSize.min,
                                  children: [
                                    Icon(Icons.grid_view_rounded, size: 15),
                                    SizedBox(width: 5),
                                    Text('360° Overview'),
                                  ],
                                ),
                              ),
                              Tab(
                                child: Row(
                                  mainAxisSize: MainAxisSize.min,
                                  children: [
                                    const Icon(Icons.receipt_long_rounded, size: 15),
                                    const SizedBox(width: 5),
                                    Text('Orders (${orders.length})'),
                                  ],
                                ),
                              ),
                              const Tab(
                                child: Row(
                                  mainAxisSize: MainAxisSize.min,
                                  children: [
                                    Icon(Icons.timeline_rounded, size: 15),
                                    SizedBox(width: 5),
                                    Text('Timeline'),
                                  ],
                                ),
                              ),
                              Tab(
                                child: Row(
                                  mainAxisSize: MainAxisSize.min,
                                  children: [
                                    const Icon(Icons.security_rounded, size: 15),
                                    const SizedBox(width: 5),
                                    Text('Device & Audit (${auditEvents.length})'),
                                  ],
                                ),
                              ),
                              const Tab(
                                child: Row(
                                  mainAxisSize: MainAxisSize.min,
                                  children: [
                                    Icon(Icons.card_giftcard_rounded, size: 15),
                                    SizedBox(width: 5),
                                    Text('Loyalty'),
                                  ],
                                ),
                              ),
                            ],
                          ),
                        ),
                        Expanded(
                          child: TabBarView(
                            controller: _tabController,
                            children: [
                              _buildOverviewTab(),
                              _buildOrdersTab(),
                              _buildTimelineTab(),
                              _buildDeviceAndAuditTab(),
                              _buildLoyaltyTab(),
                            ],
                          ),
                        ),
                      ],
                    ),
        ),
      ),
    );
  }

  // ── Top Customer Header Card ──
  Widget _buildTopCustomerCard(double drawerWidth) {
    final custMap = _asMap(_profileData?['customer']);
    final acq = _asMap(_profileData?['acquisition']);
    final stats = _asMap(_profileData?['stats']);

    final name = (custMap['name']?.toString().trim().isNotEmpty == true)
        ? custMap['name'].toString().trim()
        : widget.customer.name;
    final email = (custMap['email']?.toString().trim().isNotEmpty == true)
        ? custMap['email'].toString().trim()
        : (widget.customer.email ?? '');
    final phone = (custMap['phone']?.toString().trim().isNotEmpty == true)
        ? custMap['phone'].toString().trim()
        : (widget.customer.phone ?? '');
    final isVerified =
        acq['isEmailVerified'] == true || custMap['isEmailVerified'] == true || widget.customer.isEmailVerified;
    final statusStr = (custMap['status']?.toString() ?? widget.customer.status).toLowerCase();
    final isActive = statusStr != 'inactive';
    final hasAccount = acq['hasAccount'] == true || widget.customer.hasAccount;

    final regSource = acq['registrationSource']?.toString() ?? widget.customer.registrationSource;
    final regPlatform = acq['registrationPlatform']?.toString() ?? widget.customer.effectivePlatform;
    final regOs = acq['registrationDeviceOs']?.toString() ?? widget.customer.registrationDeviceOs;
    final regAt = acq['registeredAt'] ?? custMap['registeredAt'] ?? custMap['createdAt'] ?? widget.customer.effectiveRegisteredAt?.toIso8601String();
    final lastLocation = stats['lastKnownLocation']?.toString() ?? widget.customer.lastTelemetry?.locationDisplay ?? '';

    final initial = name.isNotEmpty ? name[0].toUpperCase() : 'C';
    final double avatarSize = drawerWidth < 360 ? 46 : 54;

    return Container(
      margin: const EdgeInsets.fromLTRB(16, 10, 16, 8),
      padding: const EdgeInsets.all(14),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(18),
        border: Border.all(color: const Color(0xFFE2E8F0)),
        boxShadow: [
          BoxShadow(
            color: Colors.black.withValues(alpha: 0.02),
            blurRadius: 8,
            offset: const Offset(0, 2),
          ),
        ],
      ),
      child: Row(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Container(
            width: avatarSize,
            height: avatarSize,
            decoration: const BoxDecoration(
              color: Color(0xFF881337),
              shape: BoxShape.circle,
            ),
            alignment: Alignment.center,
            child: Text(
              initial,
              style: GoogleFonts.outfit(
                color: Colors.white,
                fontSize: drawerWidth < 360 ? 20 : 23,
                fontWeight: FontWeight.bold,
              ),
            ),
          ),
          const SizedBox(width: 12),
          Expanded(
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Row(
                  children: [
                    Expanded(
                      child: Row(
                        children: [
                          Flexible(
                            child: Text(
                              name,
                              maxLines: 1,
                              overflow: TextOverflow.ellipsis,
                              style: GoogleFonts.inter(
                                fontSize: 16.5,
                                fontWeight: FontWeight.bold,
                                color: const Color(0xFF0F172A),
                              ),
                            ),
                          ),
                          if (isVerified) ...[
                            const SizedBox(width: 4),
                            const Icon(Icons.verified_rounded, size: 16, color: Color(0xFF16A34A)),
                          ],
                        ],
                      ),
                    ),
                    const SizedBox(width: 6),
                    InkWell(
                      onTap: () {
                        CrmModals.showAddEditCustomerModal(
                          context,
                          widget.restaurantId,
                          _fetchProfileData,
                          customer: widget.customer,
                        );
                      },
                      borderRadius: BorderRadius.circular(10),
                      child: Container(
                        padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4.5),
                        decoration: BoxDecoration(
                          color: const Color(0xFFFFF1F2),
                          borderRadius: BorderRadius.circular(10),
                          border: Border.all(color: const Color(0xFFFECDD3)),
                        ),
                        child: Row(
                          mainAxisSize: MainAxisSize.min,
                          children: [
                            const Icon(Icons.edit_outlined, size: 12, color: Color(0xFF991B1B)),
                            const SizedBox(width: 4),
                            Text(
                              'Edit',
                              style: GoogleFonts.inter(
                                fontSize: 11.5,
                                fontWeight: FontWeight.bold,
                                color: const Color(0xFF991B1B),
                              ),
                            ),
                          ],
                        ),
                      ),
                    ),
                  ],
                ),
                if (email.isNotEmpty) ...[
                  const SizedBox(height: 5),
                  Row(
                    children: [
                      const Icon(Icons.mail_outline_rounded, size: 13, color: Color(0xFF64748B)),
                      const SizedBox(width: 5),
                      Expanded(
                        child: InkWell(
                          onTap: () => _openExternalUrl('mailto:$email'),
                          child: Text(
                            email,
                            maxLines: 1,
                            overflow: TextOverflow.ellipsis,
                            style: GoogleFonts.inter(
                              fontSize: 11.5,
                              color: const Color(0xFF2563EB),
                              decoration: TextDecoration.underline,
                            ),
                          ),
                        ),
                      ),
                      const SizedBox(width: 4),
                      InkWell(
                        onTap: () => _copyToClipboard(email, 'Email'),
                        borderRadius: BorderRadius.circular(6),
                        child: const Padding(
                          padding: EdgeInsets.all(2),
                          child: Icon(Icons.copy_rounded, size: 13, color: Color(0xFF64748B)),
                        ),
                      ),
                    ],
                  ),
                ],
                if (phone.isNotEmpty) ...[
                  const SizedBox(height: 3),
                  Row(
                    children: [
                      const Icon(Icons.phone_outlined, size: 13, color: Color(0xFF64748B)),
                      const SizedBox(width: 5),
                      Expanded(
                        child: InkWell(
                          onTap: () => _openExternalUrl('tel:$phone'),
                          child: Text(
                            phone,
                            maxLines: 1,
                            overflow: TextOverflow.ellipsis,
                            style: GoogleFonts.inter(
                              fontSize: 11.5,
                              color: const Color(0xFF0F172A),
                              fontWeight: FontWeight.w500,
                            ),
                          ),
                        ),
                      ),
                      const SizedBox(width: 4),
                      InkWell(
                        onTap: () => _copyToClipboard(phone, 'Phone'),
                        borderRadius: BorderRadius.circular(6),
                        child: const Padding(
                          padding: EdgeInsets.all(2),
                          child: Icon(Icons.copy_rounded, size: 13, color: Color(0xFF64748B)),
                        ),
                      ),
                    ],
                  ),
                ],
                const SizedBox(height: 8),
                Wrap(
                  spacing: 6,
                  runSpacing: 5,
                  children: [
                    _headerPill(
                      icon: isActive ? Icons.check_circle_rounded : Icons.cancel_rounded,
                      label: isActive ? 'Active' : 'Inactive',
                      bg: isActive ? const Color(0xFFDCFCE7) : const Color(0xFFFEE2E2),
                      fg: isActive ? const Color(0xFF16A34A) : const Color(0xFFDC2626),
                    ),
                    _headerPill(
                      icon: Icons.devices_rounded,
                      label: _platformDisplay(regPlatform, regOs),
                      bg: const Color(0xFFEEF2FF),
                      fg: const Color(0xFF4338CA),
                    ),
                    _headerPill(
                      icon: Icons.how_to_reg_rounded,
                      label: _sourceDisplay(regSource, hasAccount: hasAccount),
                      bg: const Color(0xFFFEF3C7),
                      fg: const Color(0xFFB45309),
                    ),
                    if (regAt != null)
                      _headerPill(
                        icon: Icons.event_available_rounded,
                        label: 'Joined ${_formatShortDate(regAt)}',
                        bg: const Color(0xFFF1F5F9),
                        fg: const Color(0xFF334155),
                      ),
                    if (lastLocation.isNotEmpty)
                      _headerPill(
                        icon: Icons.location_on_outlined,
                        label: lastLocation,
                        bg: const Color(0xFFFFF1F2),
                        fg: const Color(0xFF991B1B),
                      ),
                  ],
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }

  Widget _headerPill({
    required IconData icon,
    required String label,
    required Color bg,
    required Color fg,
  }) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 7.5, vertical: 3),
      decoration: BoxDecoration(
        color: bg,
        borderRadius: BorderRadius.circular(10),
      ),
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          Icon(icon, size: 11, color: fg),
          const SizedBox(width: 4),
          Flexible(
            child: Text(
              label,
              maxLines: 1,
              overflow: TextOverflow.ellipsis,
              style: GoogleFonts.inter(
                fontSize: 10,
                fontWeight: FontWeight.w700,
                color: fg,
              ),
            ),
          ),
        ],
      ),
    );
  }

  // ── Tab 0: 360° Overview ──
  Widget _buildOverviewTab() {
    final stats = _asMap(_profileData?['stats']);
    final acq = _asMap(_profileData?['acquisition']);
    final telemetry = _asMap(_profileData?['telemetry']);
    final latestTelemetry = _asMap(telemetry['latest']);
    final uniqueIps = _asList(telemetry['uniqueIps']);
    final uniqueDevices = _asList(telemetry['uniqueDevices']);
    final uniqueLocations = _asList(telemetry['uniqueLocations']);
    final auditEvents = _asList(telemetry['auditEvents']);
    final promos = _asList(_profileData?['promos']);
    final orders = _asList(_profileData?['orders']);
    final favoriteItems = _asList(_profileData?['favoriteItems']);
    final savedAddresses = _asList(_profileData?['savedAddresses']);

    final totalSpent = (stats['totalSpent'] as num?)?.toDouble() ?? widget.customer.totalSpent;
    final totalOrders = (stats['totalOrders'] as num?)?.toInt() ??
        (orders.isNotEmpty ? orders.length : widget.customer.totalOrders);
    final aov = stats['aov'] != null && stats['aov'].toString().isNotEmpty
        ? stats['aov'].toString()
        : (totalOrders > 0 ? (totalSpent / totalOrders).toStringAsFixed(2) : '0.00');
    final totalSavings = (stats['totalSavings'] as num?)?.toDouble() ?? 0.0;
    final lastOrder = stats['lastOrderDate'] != null
        ? _formatShortDate(stats['lastOrderDate'])
        : (orders.isNotEmpty && orders.first is Map && orders.first['createdAt'] != null
            ? _formatShortDate(orders.first['createdAt'])
            : (widget.customer.lastOrderDate != null
                ? _formatShortDate(widget.customer.lastOrderDate)
                : 'None'));
    final cancelledOrders = (stats['cancelledOrders'] as num?)?.toInt() ?? 0;
    final accountStatus = widget.customer.status.isNotEmpty ? widget.customer.status : 'Active';

    return SingleChildScrollView(
      padding: const EdgeInsets.fromLTRB(16, 12, 16, 28),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          // 1. Responsive KPI Cards Grid
          LayoutBuilder(
            builder: (context, constraints) {
              final int cols = constraints.maxWidth >= 480 ? 3 : 2;
              return GridView(
                shrinkWrap: true,
                physics: const NeverScrollableScrollPhysics(),
                gridDelegate: SliverGridDelegateWithFixedCrossAxisCount(
                  crossAxisCount: cols,
                  crossAxisSpacing: 10,
                  mainAxisSpacing: 10,
                  mainAxisExtent: 112,
                ),
                children: [
                  _buildMetricCard(
                    title: 'Lifetime Value',
                    value: '\$${totalSpent.toStringAsFixed(2)}',
                    icon: Icons.trending_up_rounded,
                    iconColor: const Color(0xFFEF4444),
                    bgColor: const Color(0xFFFFF8F8),
                    borderColor: const Color(0xFFFFE4E6),
                    hasBarWatermark: true,
                    bottomBadge: _miniStatusBadge(
                      icon: Icons.receipt_long_rounded,
                      text: '$totalOrders ${totalOrders == 1 ? 'Order' : 'Orders'}',
                      bg: const Color(0xFFDCFCE7),
                      fg: const Color(0xFF16A34A),
                    ),
                  ),
                  _buildMetricCard(
                    title: 'Total Orders',
                    value: '$totalOrders',
                    icon: Icons.shopping_bag_rounded,
                    iconColor: const Color(0xFF3B82F6),
                    bgColor: const Color(0xFFF0F7FF),
                    borderColor: const Color(0xFFDBEAFE),
                    hasBarWatermark: true,
                    hasChevron: true,
                    onTap: () => _tabController.animateTo(1),
                    bottomBadge: _miniStatusBadge(
                      icon: Icons.history_rounded,
                      text: cancelledOrders > 0 ? '$cancelledOrders Cancelled' : 'View Orders',
                      bg: const Color(0xFFEFF6FF),
                      fg: const Color(0xFF1E40AF),
                    ),
                  ),
                  _buildMetricCard(
                    title: 'Avg Order Value',
                    value: '\$$aov',
                    icon: Icons.shopping_cart_rounded,
                    iconColor: const Color(0xFFA855F7),
                    bgColor: const Color(0xFFFAF5FF),
                    borderColor: const Color(0xFFF3E8FF),
                    hasBarWatermark: true,
                    bottomBadge: _miniStatusBadge(
                      icon: Icons.local_mall_outlined,
                      text: 'Pref: ${(stats['preferredOrderType'] ?? 'delivery').toString()}',
                      bg: const Color(0xFFF3E8FF),
                      fg: const Color(0xFF7E22CE),
                    ),
                  ),
                  _buildMetricCard(
                    title: 'Total Savings',
                    value: '\$${totalSavings.toStringAsFixed(2)}',
                    icon: Icons.savings_rounded,
                    iconColor: const Color(0xFF10B981),
                    bgColor: const Color(0xFFF0FDF4),
                    borderColor: const Color(0xFFDCFCE7),
                    hasBarWatermark: true,
                    bottomBadge: _miniStatusBadge(
                      icon: Icons.local_offer_outlined,
                      text: 'Offers Sent: ${promos.length}',
                      bg: const Color(0xFFF0FDF4),
                      fg: const Color(0xFF15803D),
                    ),
                  ),
                  _buildMetricCard(
                    title: 'Last Order',
                    value: lastOrder,
                    icon: Icons.schedule_rounded,
                    iconColor: const Color(0xFFF59E0B),
                    bgColor: const Color(0xFFFFFBEB),
                    borderColor: const Color(0xFFFEF3C7),
                    hasChevron: true,
                    onTap: () {
                      if (orders.isNotEmpty) {
                        _openOrderDetails(orders.first);
                      } else {
                        _tabController.animateTo(1);
                      }
                    },
                    topTrailing: Icon(
                      Icons.calendar_month_outlined,
                      size: 26,
                      color: const Color(0xFFF59E0B).withValues(alpha: 0.2),
                    ),
                    bottomBadge: _miniStatusBadge(
                      icon: Icons.access_time_rounded,
                      text: _formatRelativeTime(stats['lastOrderDate']),
                      bg: const Color(0xFFF1F5F9),
                      fg: const Color(0xFF64748B),
                    ),
                  ),
                  _buildMetricCard(
                    title: 'Account Status',
                    value: accountStatus,
                    icon: Icons.verified_user_rounded,
                    iconColor: const Color(0xFF6366F1),
                    bgColor: const Color(0xFFF0F4FF),
                    borderColor: const Color(0xFFE0E7FF),
                    hasChevron: true,
                    onTap: () {
                      CrmModals.showChangeStatusModal(
                        context,
                        widget.restaurantId,
                        [widget.customer.id],
                        _fetchProfileData,
                      );
                    },
                    topTrailing: Icon(
                      Icons.shield_outlined,
                      size: 26,
                      color: const Color(0xFF6366F1).withValues(alpha: 0.2),
                    ),
                    bottomBadge: _miniStatusBadge(
                      icon: Icons.check_circle_rounded,
                      text: acq['isEmailVerified'] == true ? 'Verified Email' : 'Tap to Update',
                      bg: const Color(0xFFDCFCE7),
                      fg: const Color(0xFF16A34A),
                    ),
                  ),
                ],
              );
            },
          ),
          const SizedBox(height: 16),

          // 2. Registration & Account Intelligence Card
          _buildRegistrationIntelligenceCard(acq),
          const SizedBox(height: 14),

          // 3. Device, Network & Location Telemetry Card
          _buildTelemetryOverviewCard(
            latestTelemetry,
            uniqueIps: uniqueIps,
            uniqueDevices: uniqueDevices,
            uniqueLocations: uniqueLocations,
            auditCount: auditEvents.length,
          ),
          const SizedBox(height: 14),

          // 4. Ordering Habits, Favorite Dishes & Saved Addresses Card
          _buildOrderingHabitsCard(stats, favoriteItems, savedAddresses),
          const SizedBox(height: 14),

          // 5. Send Special Offer Banner
          _buildPromoBannerCard(),

          if (promos.isNotEmpty) ...[
            const SizedBox(height: 14),
            _buildPromoHistoryCard(promos),
          ],

          const SizedBox(height: 16),

          // 6. Recent Orders Section
          _buildRecentOrdersSection(orders),
        ],
      ),
    );
  }

  Widget _miniStatusBadge({
    required IconData icon,
    required String text,
    required Color bg,
    required Color fg,
  }) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 2),
      decoration: BoxDecoration(color: bg, borderRadius: BorderRadius.circular(6)),
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          Icon(icon, size: 10, color: fg),
          const SizedBox(width: 3),
          Flexible(
            child: Text(
              text,
              maxLines: 1,
              overflow: TextOverflow.ellipsis,
              style: GoogleFonts.inter(fontSize: 9.5, fontWeight: FontWeight.w700, color: fg),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildSectionCard({
    required IconData icon,
    required Color iconColor,
    required String title,
    Widget? trailing,
    required Widget child,
  }) {
    return Container(
      width: double.infinity,
      padding: const EdgeInsets.all(14),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: const Color(0xFFE2E8F0)),
        boxShadow: [
          BoxShadow(
            color: Colors.black.withValues(alpha: 0.02),
            blurRadius: 6,
            offset: const Offset(0, 2),
          ),
        ],
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Row(
            children: [
              Container(
                padding: const EdgeInsets.all(6),
                decoration: BoxDecoration(
                  color: iconColor.withValues(alpha: 0.1),
                  borderRadius: BorderRadius.circular(8),
                ),
                child: Icon(icon, size: 16, color: iconColor),
              ),
              const SizedBox(width: 8),
              Expanded(
                child: Text(
                  title,
                  style: GoogleFonts.inter(
                    fontSize: 13.5,
                    fontWeight: FontWeight.bold,
                    color: const Color(0xFF0F172A),
                  ),
                ),
              ),
              ?trailing,
            ],
          ),
          const SizedBox(height: 12),
          child,
        ],
      ),
    );
  }

  Widget _buildKeyValueRow(
    String label,
    String value, {
    IconData? icon,
    Color? valueColor,
    VoidCallback? onTap,
    Widget? trailingWidget,
  }) {
    return Padding(
      padding: const EdgeInsets.only(bottom: 8),
      child: InkWell(
        onTap: onTap,
        borderRadius: BorderRadius.circular(8),
        child: Row(
          crossAxisAlignment: CrossAxisAlignment.start,
          children: [
            if (icon != null) ...[
              Padding(
                padding: const EdgeInsets.only(top: 1.5),
                child: Icon(icon, size: 14, color: const Color(0xFF64748B)),
              ),
              const SizedBox(width: 6),
            ],
            SizedBox(
              width: 112,
              child: Text(
                label,
                style: GoogleFonts.inter(
                  fontSize: 11.5,
                  color: const Color(0xFF64748B),
                  fontWeight: FontWeight.w500,
                ),
              ),
            ),
            const SizedBox(width: 6),
            Expanded(
              child: Text(
                value,
                style: GoogleFonts.inter(
                  fontSize: 12,
                  color: valueColor ?? (onTap != null ? const Color(0xFF2563EB) : const Color(0xFF0F172A)),
                  fontWeight: FontWeight.w600,
                  decoration: onTap != null ? TextDecoration.underline : null,
                ),
              ),
            ),
            ?trailingWidget,
          ],
        ),
      ),
    );
  }

  Widget _buildRegistrationIntelligenceCard(Map<String, dynamic> acq) {
    final regAt = acq['registeredAt'] ?? widget.customer.effectiveRegisteredAt?.toIso8601String();
    final daysAgo = acq['daysSinceRegistered'];
    final regAgoSuffix = daysAgo is num
        ? (daysAgo == 0 ? ' (Today)' : ' ($daysAgo ${daysAgo == 1 ? 'day' : 'days'} ago)')
        : '';
    final source = acq['registrationSource']?.toString() ?? widget.customer.registrationSource;
    final platform = acq['registrationPlatform']?.toString() ?? widget.customer.effectivePlatform;
    final os = acq['registrationDeviceOs']?.toString() ?? widget.customer.registrationDeviceOs;
    final hasAccount = acq['hasAccount'] == true || widget.customer.hasAccount;
    final loginPlatforms = _asList(acq['loginPlatforms']).map((e) => e.toString()).toList();
    final socialProviders = _asList(acq['socialProviders']).map((e) => e.toString()).toList();
    final lastLogin = acq['lastLogin'] ?? widget.customer.lastLogin?.toIso8601String();
    final isVerified = acq['isEmailVerified'] == true || widget.customer.isEmailVerified;
    final hasPush = acq['hasPushEnabled'] == true;
    final referralCode = acq['referralCode']?.toString() ?? widget.customer.referralCode;
    final referredByName = acq['referredByName']?.toString();
    final referredCount = (acq['referredCount'] as num?)?.toInt() ?? 0;

    return _buildSectionCard(
      icon: Icons.badge_outlined,
      iconColor: const Color(0xFF881337),
      title: 'Registration & Account Intelligence',
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          _buildKeyValueRow(
            'Registered On',
            '${_formatExactDateTime(regAt)}$regAgoSuffix',
            icon: Icons.calendar_today_outlined,
          ),
          _buildKeyValueRow(
            'Signup Method',
            _sourceDisplay(source, hasAccount: hasAccount),
            icon: Icons.how_to_reg_outlined,
          ),
          _buildKeyValueRow(
            'Signup Platform',
            _platformDisplay(platform, os),
            icon: Icons.devices_outlined,
          ),
          if (lastLogin != null)
            _buildKeyValueRow(
              'Last Sign-In',
              _formatExactDateTime(lastLogin),
              icon: Icons.login_rounded,
            ),
          _buildKeyValueRow(
            'Email & Push',
            '${isVerified ? 'Verified Email' : 'Unverified Email'} • ${hasPush ? 'Push Active' : 'No Push Token'}',
            icon: Icons.notifications_active_outlined,
            valueColor: isVerified ? const Color(0xFF15803D) : const Color(0xFF475569),
          ),
          if (referralCode != null && referralCode.isNotEmpty)
            _buildKeyValueRow(
              'Referral Code',
              '$referralCode ($referredCount referred)',
              icon: Icons.card_giftcard_rounded,
              onTap: () => _copyToClipboard(referralCode, 'Referral Code'),
              trailingWidget: const Icon(Icons.copy_rounded, size: 13, color: Color(0xFF64748B)),
            ),
          if (referredByName != null && referredByName.isNotEmpty)
            _buildKeyValueRow(
              'Referred By',
              referredByName,
              icon: Icons.person_outline_rounded,
            ),
          if (loginPlatforms.isNotEmpty || socialProviders.isNotEmpty) ...[
            const SizedBox(height: 4),
            Wrap(
              spacing: 6,
              runSpacing: 6,
              children: [
                ...loginPlatforms.map((p) => _headerPill(
                      icon: p == 'app' ? Icons.smartphone_rounded : Icons.language_rounded,
                      label: 'Used: ${p.toUpperCase()}',
                      bg: const Color(0xFFF1F5F9),
                      fg: const Color(0xFF334155),
                    )),
                ...socialProviders.map((sp) => _headerPill(
                      icon: Icons.verified_user_outlined,
                      label: 'Social: ${sp[0].toUpperCase()}${sp.substring(1)}',
                      bg: const Color(0xFFF3E8FF),
                      fg: const Color(0xFF7E22CE),
                    )),
              ],
            ),
          ],
        ],
      ),
    );
  }

  Widget _buildTelemetryOverviewCard(
    Map<String, dynamic> latest, {
    required List<dynamic> uniqueIps,
    required List<dynamic> uniqueDevices,
    required List<dynamic> uniqueLocations,
    required int auditCount,
  }) {
    final ip = latest['ip']?.toString() ?? '';
    final os = latest['os']?.toString() ?? '';
    final deviceType = latest['deviceType']?.toString() ?? '';
    final browser = latest['browser']?.toString() ?? '';
    final platform = latest['platform']?.toString() ?? '';
    final locationDisplay = latest['locationDisplay']?.toString() ?? '';
    final networkCarrier = latest['networkCarrier']?.toString() ?? '';
    final networkType = latest['networkType']?.toString() ?? '';
    final userAgent = latest['userAgent']?.toString() ?? '';

    final bool hasAnyTelemetry = ip.isNotEmpty ||
        os.isNotEmpty ||
        browser.isNotEmpty ||
        locationDisplay.isNotEmpty ||
        networkCarrier.isNotEmpty ||
        userAgent.isNotEmpty;

    final deviceOsLabel = [os, deviceType].where((s) => s.isNotEmpty).join(' • ');
    final networkLabel = [networkCarrier, networkType].where((s) => s.isNotEmpty).join(' • ');

    return _buildSectionCard(
      icon: Icons.radar_rounded,
      iconColor: const Color(0xFF0284C7),
      title: 'Device, Network & Location Telemetry',
      trailing: InkWell(
        onTap: () => _tabController.animateTo(3),
        borderRadius: BorderRadius.circular(8),
        child: Padding(
          padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 3),
          child: Text(
            'Full Audit ($auditCount) →',
            style: GoogleFonts.inter(
              fontSize: 11.5,
              fontWeight: FontWeight.w700,
              color: const Color(0xFF881337),
            ),
          ),
        ),
      ),
      child: !hasAnyTelemetry
          ? Text(
              'No device, IP, or network audit telemetry captured for this customer yet.',
              style: GoogleFonts.inter(fontSize: 12, color: const Color(0xFF64748B)),
            )
          : Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                if (ip.isNotEmpty)
                  _buildKeyValueRow(
                    'Latest IP',
                    ip + (uniqueIps.length > 1 ? ' (+${uniqueIps.length - 1} more)' : ''),
                    icon: Icons.public_rounded,
                    onTap: () => _copyToClipboard(ip, 'IP Address'),
                    trailingWidget: const Icon(Icons.copy_rounded, size: 13, color: Color(0xFF64748B)),
                  ),
                if (deviceOsLabel.isNotEmpty)
                  _buildKeyValueRow(
                    'Device / OS',
                    deviceOsLabel,
                    icon: Icons.devices_other_rounded,
                    onTap: () => _openExternalUrl(
                      'https://www.google.com/search?q=${Uri.encodeComponent(deviceOsLabel)}',
                    ),
                  ),
                if (browser.isNotEmpty || platform.isNotEmpty)
                  _buildKeyValueRow(
                    'Client / App',
                    [browser, platform].where((s) => s.isNotEmpty).join(' • '),
                    icon: Icons.web_asset_rounded,
                  ),
                if (locationDisplay.isNotEmpty)
                  _buildKeyValueRow(
                    'Location',
                    locationDisplay,
                    icon: Icons.location_on_outlined,
                    onTap: () => _openExternalUrl(
                      'https://www.google.com/maps/search/?api=1&query=${Uri.encodeComponent(locationDisplay)}',
                    ),
                    trailingWidget: const Icon(Icons.open_in_new_rounded, size: 13, color: Color(0xFF2563EB)),
                  ),
                if (networkLabel.isNotEmpty)
                  _buildKeyValueRow(
                    'Network',
                    networkLabel,
                    icon: Icons.cell_tower_rounded,
                  ),
                if (uniqueDevices.length > 1 || uniqueLocations.length > 1)
                  Padding(
                    padding: const EdgeInsets.only(bottom: 8),
                    child: Wrap(
                      spacing: 6,
                      runSpacing: 6,
                      children: [
                        if (uniqueDevices.length > 1)
                          _headerPill(
                            icon: Icons.devices_rounded,
                            label: '${uniqueDevices.length} Known Devices',
                            bg: const Color(0xFFEEF2FF),
                            fg: const Color(0xFF4338CA),
                          ),
                        if (uniqueLocations.length > 1)
                          _headerPill(
                            icon: Icons.pin_drop_outlined,
                            label: '${uniqueLocations.length} Known Locations',
                            bg: const Color(0xFFF0FDF4),
                            fg: const Color(0xFF15803D),
                          ),
                      ],
                    ),
                  ),
                if (userAgent.isNotEmpty)
                  Container(
                    width: double.infinity,
                    padding: const EdgeInsets.all(8),
                    decoration: BoxDecoration(
                      color: const Color(0xFFF8FAFC),
                      borderRadius: BorderRadius.circular(8),
                      border: Border.all(color: const Color(0xFFE2E8F0)),
                    ),
                    child: Text(
                      userAgent,
                      maxLines: 3,
                      overflow: TextOverflow.ellipsis,
                      style: GoogleFonts.robotoMono(
                        fontSize: 10,
                        color: const Color(0xFF475569),
                      ),
                    ),
                  ),
              ],
            ),
    );
  }

  Widget _buildOrderingHabitsCard(
    Map<String, dynamic> stats,
    List<dynamic> favoriteItems,
    List<dynamic> savedAddresses,
  ) {
    final channels = _asMap(stats['orderChannelBreakdown']);
    final deliveryCount = (channels['delivery'] as num?)?.toInt() ?? 0;
    final pickupCount = (channels['pickup'] as num?)?.toInt() ?? 0;
    final dineInCount = (channels['dine_in'] as num?)?.toInt() ?? 0;
    final totalChannelOrders = deliveryCount + pickupCount + dineInCount;

    final platforms = _asMap(stats['orderPlatformBreakdown']);
    final webOrders = (platforms['web'] as num?)?.toInt() ?? 0;
    final appOrders = (platforms['app'] as num?)?.toInt() ?? 0;
    final posOrders = (platforms['pos'] as num?)?.toInt() ?? 0;

    final paymentMethods = _asList(stats['paymentMethodBreakdown']);

    return _buildSectionCard(
      icon: Icons.insights_rounded,
      iconColor: const Color(0xFF7C3AED),
      title: 'Ordering Habits & Preferences',
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          if (totalChannelOrders > 0) ...[
            Text(
              'ORDER TYPE SPLIT',
              style: GoogleFonts.inter(
                fontSize: 10,
                fontWeight: FontWeight.w700,
                color: const Color(0xFF94A3B8),
                letterSpacing: 0.6,
              ),
            ),
            const SizedBox(height: 6),
            ClipRRect(
              borderRadius: BorderRadius.circular(6),
              child: SizedBox(
                height: 8,
                child: Row(
                  children: [
                    if (deliveryCount > 0)
                      Expanded(
                        flex: deliveryCount,
                        child: Container(color: const Color(0xFF3B82F6)),
                      ),
                    if (pickupCount > 0)
                      Expanded(
                        flex: pickupCount,
                        child: Container(color: const Color(0xFF10B981)),
                      ),
                    if (dineInCount > 0)
                      Expanded(
                        flex: dineInCount,
                        child: Container(color: const Color(0xFFF59E0B)),
                      ),
                  ],
                ),
              ),
            ),
            const SizedBox(height: 6),
            Wrap(
              spacing: 8,
              runSpacing: 4,
              children: [
                _headerPill(
                  icon: Icons.delivery_dining_rounded,
                  label: 'Delivery: $deliveryCount',
                  bg: const Color(0xFFEFF6FF),
                  fg: const Color(0xFF1D4ED8),
                ),
                _headerPill(
                  icon: Icons.storefront_rounded,
                  label: 'Pickup: $pickupCount',
                  bg: const Color(0xFFECFDF5),
                  fg: const Color(0xFF047857),
                ),
                _headerPill(
                  icon: Icons.restaurant_rounded,
                  label: 'Dine-In: $dineInCount',
                  bg: const Color(0xFFFFFBEB),
                  fg: const Color(0xFFB45309),
                ),
              ],
            ),
            const SizedBox(height: 12),
          ],

          if (webOrders > 0 || appOrders > 0 || posOrders > 0) ...[
            Text(
              'ORDER PLATFORMS USED',
              style: GoogleFonts.inter(
                fontSize: 10,
                fontWeight: FontWeight.w700,
                color: const Color(0xFF94A3B8),
                letterSpacing: 0.6,
              ),
            ),
            const SizedBox(height: 6),
            Wrap(
              spacing: 6,
              runSpacing: 6,
              children: [
                if (appOrders > 0)
                  _headerPill(
                    icon: Icons.smartphone_rounded,
                    label: 'Mobile App: $appOrders',
                    bg: const Color(0xFFEEF2FF),
                    fg: const Color(0xFF4338CA),
                  ),
                if (webOrders > 0)
                  _headerPill(
                    icon: Icons.language_rounded,
                    label: 'Website: $webOrders',
                    bg: const Color(0xFFE0F2FE),
                    fg: const Color(0xFF0369A1),
                  ),
                if (posOrders > 0)
                  _headerPill(
                    icon: Icons.point_of_sale_rounded,
                    label: 'POS: $posOrders',
                    bg: const Color(0xFFF1F5F9),
                    fg: const Color(0xFF334155),
                  ),
              ],
            ),
            const SizedBox(height: 12),
          ],

          if (paymentMethods.isNotEmpty) ...[
            Text(
              'PAYMENT METHODS',
              style: GoogleFonts.inter(
                fontSize: 10,
                fontWeight: FontWeight.w700,
                color: const Color(0xFF94A3B8),
                letterSpacing: 0.6,
              ),
            ),
            const SizedBox(height: 6),
            Wrap(
              spacing: 6,
              runSpacing: 6,
              children: paymentMethods.map((p) {
                final m = _asMap(p);
                final methodName = (m['method'] ?? 'unknown').toString().toUpperCase();
                final count = (m['count'] as num?)?.toInt() ?? 0;
                return _headerPill(
                  icon: Icons.payment_rounded,
                  label: '$methodName ($count)',
                  bg: const Color(0xFFF8FAFC),
                  fg: const Color(0xFF334155),
                );
              }).toList(),
            ),
            const SizedBox(height: 12),
          ],

          if (favoriteItems.isNotEmpty) ...[
            Text(
              'MOST ORDERED DISHES',
              style: GoogleFonts.inter(
                fontSize: 10,
                fontWeight: FontWeight.w700,
                color: const Color(0xFF94A3B8),
                letterSpacing: 0.6,
              ),
            ),
            const SizedBox(height: 6),
            ...List.generate(favoriteItems.length, (i) {
              final item = _asMap(favoriteItems[i]);
              final dishName = item['name']?.toString() ?? 'Item';
              final qty = (item['quantity'] as num?)?.toInt() ?? 0;
              final spent = (item['totalSpent'] as num?)?.toDouble() ?? 0.0;
              return Padding(
                padding: const EdgeInsets.only(bottom: 6),
                child: Row(
                  children: [
                    Container(
                      width: 22,
                      height: 22,
                      alignment: Alignment.center,
                      decoration: BoxDecoration(
                        color: const Color(0xFFFFF1F2),
                        borderRadius: BorderRadius.circular(6),
                      ),
                      child: Text(
                        '${i + 1}',
                        style: GoogleFonts.inter(
                          fontSize: 11,
                          fontWeight: FontWeight.w800,
                          color: const Color(0xFF881337),
                        ),
                      ),
                    ),
                    const SizedBox(width: 8),
                    Expanded(
                      child: Text(
                        dishName,
                        maxLines: 1,
                        overflow: TextOverflow.ellipsis,
                        style: GoogleFonts.inter(
                          fontSize: 12,
                          fontWeight: FontWeight.w600,
                          color: const Color(0xFF0F172A),
                        ),
                      ),
                    ),
                    Text(
                      '${qty}x • \$${spent.toStringAsFixed(2)}',
                      style: GoogleFonts.inter(
                        fontSize: 11.5,
                        fontWeight: FontWeight.w600,
                        color: const Color(0xFF475569),
                      ),
                    ),
                  ],
                ),
              );
            }),
          ],

          if (savedAddresses.isNotEmpty) ...[
            if (favoriteItems.isNotEmpty) const SizedBox(height: 10),
            Text(
              'SAVED DELIVERY ADDRESSES',
              style: GoogleFonts.inter(
                fontSize: 10,
                fontWeight: FontWeight.w700,
                color: const Color(0xFF94A3B8),
                letterSpacing: 0.6,
              ),
            ),
            const SizedBox(height: 6),
            ...savedAddresses.map((addrRaw) {
              final addr = _asMap(addrRaw);
              final label = addr['label']?.toString() ?? (addr['isDefault'] == true ? 'Default' : 'Address');
              final fullAddr = addr['address']?.toString() ?? '';
              if (fullAddr.isEmpty) return const SizedBox.shrink();
              return InkWell(
                onTap: () => _openExternalUrl(
                  'https://www.google.com/maps/search/?api=1&query=${Uri.encodeComponent(fullAddr)}',
                ),
                borderRadius: BorderRadius.circular(8),
                child: Container(
                  width: double.infinity,
                  margin: const EdgeInsets.only(bottom: 6),
                  padding: const EdgeInsets.all(8),
                  decoration: BoxDecoration(
                    color: const Color(0xFFF8FAFC),
                    borderRadius: BorderRadius.circular(8),
                    border: Border.all(color: const Color(0xFFE2E8F0)),
                  ),
                  child: Row(
                    children: [
                      const Icon(Icons.location_on_outlined, size: 15, color: Color(0xFF881337)),
                      const SizedBox(width: 6),
                      Expanded(
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Text(
                              label,
                              style: GoogleFonts.inter(
                                fontSize: 10.5,
                                fontWeight: FontWeight.w700,
                                color: const Color(0xFF881337),
                              ),
                            ),
                            Text(
                              fullAddr,
                              maxLines: 2,
                              overflow: TextOverflow.ellipsis,
                              style: GoogleFonts.inter(
                                fontSize: 11.5,
                                color: const Color(0xFF334155),
                              ),
                            ),
                          ],
                        ),
                      ),
                      const Icon(Icons.open_in_new_rounded, size: 13, color: Color(0xFF64748B)),
                    ],
                  ),
                ),
              );
            }),
          ],

          if (totalChannelOrders == 0 && favoriteItems.isEmpty && savedAddresses.isEmpty)
            Text(
              'No order preferences or saved delivery addresses recorded yet.',
              style: GoogleFonts.inter(fontSize: 12, color: const Color(0xFF64748B)),
            ),
        ],
      ),
    );
  }

  Widget _buildPromoBannerCard() {
    return Container(
      padding: const EdgeInsets.all(14),
      decoration: BoxDecoration(
        color: const Color(0xFFFFF1F2),
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: const Color(0xFFFECDD3)),
      ),
      child: LayoutBuilder(
        builder: (ctx, constraints) {
          final isVeryNarrow = constraints.maxWidth < 340;
          final btn = ElevatedButton.icon(
            onPressed: widget.onTriggerPromo,
            icon: const Icon(Icons.send_rounded, size: 13, color: Colors.white),
            label: Text(
              'Send Promo',
              style: GoogleFonts.inter(fontSize: 11.5, fontWeight: FontWeight.bold),
            ),
            style: ElevatedButton.styleFrom(
              backgroundColor: const Color(0xFF991B1B),
              foregroundColor: Colors.white,
              elevation: 0,
              padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
              shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
            ),
          );

          final info = Row(
            children: [
              Container(
                width: 36,
                height: 36,
                decoration: const BoxDecoration(
                  color: Color(0xFF991B1B),
                  shape: BoxShape.circle,
                ),
                child: const Icon(Icons.card_giftcard_rounded, color: Colors.white, size: 19),
              ),
              const SizedBox(width: 10),
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      'Send Special Offer',
                      style: GoogleFonts.inter(
                        fontSize: 13.5,
                        fontWeight: FontWeight.bold,
                        color: const Color(0xFF991B1B),
                      ),
                    ),
                    const SizedBox(height: 2),
                    Text(
                      'Send a personalized promo code directly via Email/SMS.',
                      style: GoogleFonts.inter(
                        fontSize: 10.5,
                        color: const Color(0xFF64748B),
                        height: 1.25,
                      ),
                    ),
                  ],
                ),
              ),
            ],
          );

          if (isVeryNarrow) {
            return Column(
              crossAxisAlignment: CrossAxisAlignment.stretch,
              children: [info, const SizedBox(height: 10), btn],
            );
          }

          return Row(
            children: [
              Expanded(child: info),
              const SizedBox(width: 8),
              btn,
            ],
          );
        },
      ),
    );
  }

  Widget _buildPromoHistoryCard(List<dynamic> promos) {
    return _buildSectionCard(
      icon: Icons.confirmation_number_outlined,
      iconColor: const Color(0xFF059669),
      title: 'Promo Codes Issued (${promos.length})',
      child: Wrap(
        spacing: 6,
        runSpacing: 6,
        children: promos.map((p) {
          final pm = _asMap(p);
          final code = pm['code']?.toString() ?? 'PROMO';
          final val = pm['value'] ?? 0;
          final isPct = pm['type'] == 'percentage';
          return InkWell(
            onTap: () => _copyToClipboard(code, 'Promo Code'),
            borderRadius: BorderRadius.circular(10),
            child: _headerPill(
              icon: Icons.local_offer_outlined,
              label: '$code (${isPct ? '$val% OFF' : '\$$val OFF'})',
              bg: const Color(0xFFECFDF5),
              fg: const Color(0xFF047857),
            ),
          );
        }).toList(),
      ),
    );
  }

  Widget _buildMetricCard({
    required String title,
    required String value,
    required IconData icon,
    required Color iconColor,
    required Color bgColor,
    required Color borderColor,
    Widget? topTrailing,
    Widget? bottomBadge,
    bool hasBarWatermark = false,
    bool hasChevron = false,
    VoidCallback? onTap,
  }) {
    return InkWell(
      onTap: onTap,
      borderRadius: BorderRadius.circular(16),
      child: Container(
        decoration: BoxDecoration(
          color: bgColor,
          borderRadius: BorderRadius.circular(16),
          border: Border.all(color: borderColor),
          boxShadow: [
            BoxShadow(
              color: Colors.black.withValues(alpha: 0.02),
              blurRadius: 6,
              offset: const Offset(0, 2),
            ),
          ],
        ),
        child: Stack(
          children: [
            if (hasBarWatermark)
              Positioned(
                right: 10,
                bottom: 20,
                child: _buildMiniBarChartWatermark(iconColor),
              ),
            if (topTrailing != null)
              Positioned(
                right: 8,
                top: 8,
                child: topTrailing,
              ),
            Padding(
              padding: const EdgeInsets.all(10),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                children: [
                  Container(
                    width: 28,
                    height: 28,
                    decoration: BoxDecoration(
                      color: iconColor,
                      shape: BoxShape.circle,
                    ),
                    child: Icon(icon, color: Colors.white, size: 15),
                  ),
                  Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        title,
                        maxLines: 1,
                        overflow: TextOverflow.ellipsis,
                        style: GoogleFonts.inter(
                          fontSize: 10.5,
                          fontWeight: FontWeight.w600,
                          color: const Color(0xFF64748B),
                        ),
                      ),
                      const SizedBox(height: 1),
                      Row(
                        mainAxisAlignment: MainAxisAlignment.spaceBetween,
                        children: [
                          Flexible(
                            child: Text(
                              value,
                              maxLines: 1,
                              overflow: TextOverflow.ellipsis,
                              style: GoogleFonts.inter(
                                fontSize: 16.5,
                                fontWeight: FontWeight.w800,
                                color: const Color(0xFF0F172A),
                              ),
                            ),
                          ),
                          if (hasChevron)
                            const Icon(Icons.chevron_right_rounded, size: 16, color: Color(0xFF94A3B8)),
                        ],
                      ),
                    ],
                  ),
                  ?bottomBadge,
                ],
              ),
            ),
          ],
        ),
      ),
    );
  }

  Widget _buildMiniBarChartWatermark(Color color) {
    return Row(
      mainAxisSize: MainAxisSize.min,
      crossAxisAlignment: CrossAxisAlignment.end,
      children: [
        Container(
          width: 4,
          height: 14,
          decoration: BoxDecoration(
            color: color.withValues(alpha: 0.18),
            borderRadius: BorderRadius.circular(2),
          ),
        ),
        const SizedBox(width: 2.5),
        Container(
          width: 4,
          height: 22,
          decoration: BoxDecoration(
            color: color.withValues(alpha: 0.25),
            borderRadius: BorderRadius.circular(2),
          ),
        ),
        const SizedBox(width: 2.5),
        Container(
          width: 4,
          height: 30,
          decoration: BoxDecoration(
            color: color.withValues(alpha: 0.35),
            borderRadius: BorderRadius.circular(2),
          ),
        ),
      ],
    );
  }

  Widget _buildRecentOrdersSection(List orders) {
    if (orders.isEmpty) {
      return Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Text(
            'Recent Orders',
            style: GoogleFonts.inter(
              fontSize: 15,
              fontWeight: FontWeight.bold,
              color: const Color(0xFF0F172A),
            ),
          ),
          const SizedBox(height: 10),
          Container(
            width: double.infinity,
            padding: const EdgeInsets.symmetric(vertical: 22, horizontal: 16),
            decoration: BoxDecoration(
              color: Colors.white,
              borderRadius: BorderRadius.circular(14),
              border: Border.all(color: const Color(0xFFE2E8F0)),
            ),
            child: Column(
              children: [
                const Icon(Icons.receipt_long_outlined, size: 28, color: Color(0xFF94A3B8)),
                const SizedBox(height: 8),
                Text(
                  'No Recent Orders',
                  style: GoogleFonts.inter(
                    fontSize: 13.5,
                    fontWeight: FontWeight.w600,
                    color: const Color(0xFF475569),
                  ),
                ),
                const SizedBox(height: 2),
                Text(
                  'This customer has not placed any orders yet.',
                  style: GoogleFonts.inter(fontSize: 11.5, color: const Color(0xFF94A3B8)),
                ),
              ],
            ),
          ),
        ],
      );
    }

    final displayOrders = orders.take(3).toList();
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        Row(
          mainAxisAlignment: MainAxisAlignment.spaceBetween,
          children: [
            Text(
              'Recent Orders',
              style: GoogleFonts.inter(
                fontSize: 15,
                fontWeight: FontWeight.bold,
                color: const Color(0xFF0F172A),
              ),
            ),
            InkWell(
              onTap: () => _tabController.animateTo(1),
              borderRadius: BorderRadius.circular(6),
              child: Padding(
                padding: const EdgeInsets.symmetric(horizontal: 4, vertical: 2),
                child: Row(
                  children: [
                    Text(
                      'View All',
                      style: GoogleFonts.inter(
                        fontSize: 12,
                        fontWeight: FontWeight.bold,
                        color: const Color(0xFF991B1B),
                      ),
                    ),
                    const Icon(Icons.chevron_right_rounded, size: 16, color: Color(0xFF991B1B)),
                  ],
                ),
              ),
            ),
          ],
        ),
        const SizedBox(height: 10),
        ...displayOrders.map((order) {
          final o = _asMap(order);
          final orderNum = o['orderNumber'] ??
              (o['_id'] != null && o['_id'].toString().length >= 6
                  ? o['_id'].toString().substring(o['_id'].toString().length - 6).toUpperCase()
                  : 'ORDER');
          final dateStr = _formatExactDateTime(o['createdAt']);
          final orderType = (o['orderType'] ?? 'Online Order').toString();
          final platLabel = _orderPlatformBadgeLabel(o['orderSource']?.toString());
          final status = (o['status'] ?? 'Delivered').toString();
          final statusLower = status.toLowerCase();
          final isDelivered = statusLower == 'delivered' || statusLower == 'completed';
          final isCancelled = statusLower == 'cancelled' || statusLower == 'failed';
          final total = (o['total'] is num) ? (o['total'] as num).toDouble() : 0.0;
          final items = _asList(o['items']);
          final firstItem = items.isNotEmpty ? _asMap(items.first) : <String, dynamic>{};
          final dishImage = firstItem['image']?.toString();

          return Padding(
            padding: const EdgeInsets.only(bottom: 10),
            child: InkWell(
              onTap: () => _openOrderDetails(o),
              borderRadius: BorderRadius.circular(14),
              child: Container(
                padding: const EdgeInsets.all(10),
                decoration: BoxDecoration(
                  color: Colors.white,
                  borderRadius: BorderRadius.circular(14),
                  border: Border.all(color: const Color(0xFFE2E8F0)),
                ),
                child: Row(
                  children: [
                    ClipRRect(
                      borderRadius: BorderRadius.circular(10),
                      child: dishImage != null && dishImage.startsWith('http')
                          ? Image.network(
                              dishImage,
                              width: 44,
                              height: 44,
                              fit: BoxFit.cover,
                              errorBuilder: (context, error, stackTrace) => Container(
                                width: 44,
                                height: 44,
                                color: const Color(0xFFF1F5F9),
                                child: const Icon(
                                  Icons.restaurant_rounded,
                                  size: 20,
                                  color: Color(0xFF991B1B),
                                ),
                              ),
                            )
                          : Container(
                              width: 44,
                              height: 44,
                              color: const Color(0xFFF1F5F9),
                              child: const Icon(
                                Icons.restaurant_rounded,
                                size: 20,
                                color: Color(0xFF991B1B),
                              ),
                            ),
                    ),
                    const SizedBox(width: 10),
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(
                            '#$orderNum',
                            style: GoogleFonts.inter(
                              fontSize: 13,
                              fontWeight: FontWeight.bold,
                              color: const Color(0xFF0F172A),
                            ),
                          ),
                          const SizedBox(height: 2),
                          Text(
                            '$dateStr • $orderType',
                            maxLines: 1,
                            overflow: TextOverflow.ellipsis,
                            style: GoogleFonts.inter(fontSize: 11, color: const Color(0xFF64748B)),
                          ),
                          const SizedBox(height: 4),
                          Wrap(
                            spacing: 6,
                            runSpacing: 4,
                            children: [
                              Container(
                                padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 2),
                                decoration: BoxDecoration(
                                  color: isDelivered
                                      ? const Color(0xFFDCFCE7)
                                      : (isCancelled ? const Color(0xFFFEE2E2) : const Color(0xFFFEF3C7)),
                                  borderRadius: BorderRadius.circular(6),
                                ),
                                child: Text(
                                  '● $status',
                                  style: GoogleFonts.inter(
                                    fontSize: 9.5,
                                    fontWeight: FontWeight.bold,
                                    color: isDelivered
                                        ? const Color(0xFF16A34A)
                                        : (isCancelled ? const Color(0xFFDC2626) : const Color(0xFFD97706)),
                                  ),
                                ),
                              ),
                              Container(
                                padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 2),
                                decoration: BoxDecoration(
                                  color: const Color(0xFFEEF2FF),
                                  borderRadius: BorderRadius.circular(6),
                                ),
                                child: Text(
                                  platLabel,
                                  style: GoogleFonts.inter(
                                    fontSize: 9.5,
                                    fontWeight: FontWeight.bold,
                                    color: const Color(0xFF4338CA),
                                  ),
                                ),
                              ),
                            ],
                          ),
                        ],
                      ),
                    ),
                    Column(
                      crossAxisAlignment: CrossAxisAlignment.end,
                      children: [
                        Text(
                          '\$${total.toStringAsFixed(2)}',
                          style: GoogleFonts.inter(
                            fontSize: 14,
                            fontWeight: FontWeight.bold,
                            color: const Color(0xFF0F172A),
                          ),
                        ),
                        const SizedBox(height: 4),
                        const Icon(Icons.chevron_right_rounded, size: 16, color: Color(0xFF94A3B8)),
                      ],
                    ),
                  ],
                ),
              ),
            ),
          );
        }),
      ],
    );
  }

  // ── Tab 1: Orders (Filterable + Platform & Device tags) ──
  Widget _buildOrdersTab() {
    final orders = _asList(_profileData?['orders']);
    if (orders.isEmpty) {
      return Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            const Icon(Icons.receipt_long_outlined, size: 48, color: Color(0xFF94A3B8)),
            const SizedBox(height: 10),
            Text(
              'No Order History',
              style: GoogleFonts.inter(
                color: const Color(0xFF64748B),
                fontSize: 14,
                fontWeight: FontWeight.w600,
              ),
            ),
          ],
        ),
      );
    }

    final filtered = orders.where((raw) {
      if (_orderStatusFilter == 'all') return true;
      final o = _asMap(raw);
      final s = (o['status'] ?? '').toString().toLowerCase();
      if (_orderStatusFilter == 'completed') {
        return s == 'completed' || s == 'delivered';
      }
      if (_orderStatusFilter == 'cancelled') {
        return s == 'cancelled' || s == 'failed';
      }
      return s != 'completed' && s != 'delivered' && s != 'cancelled' && s != 'failed';
    }).toList();

    return Column(
      children: [
        SingleChildScrollView(
          scrollDirection: Axis.horizontal,
          padding: const EdgeInsets.fromLTRB(16, 12, 16, 4),
          child: Row(
            children: [
              {'key': 'all', 'label': 'All (${orders.length})'},
              {'key': 'completed', 'label': 'Completed'},
              {'key': 'in_progress', 'label': 'In Progress'},
              {'key': 'cancelled', 'label': 'Cancelled'},
            ].map((chip) {
              final selected = _orderStatusFilter == chip['key'];
              return Padding(
                padding: const EdgeInsets.only(right: 8),
                child: ChoiceChip(
                  label: Text(chip['label']!),
                  selected: selected,
                  onSelected: (v) {
                    if (v) setState(() => _orderStatusFilter = chip['key']!);
                  },
                  selectedColor: const Color(0xFF881337),
                  backgroundColor: Colors.white,
                  labelStyle: GoogleFonts.inter(
                    fontSize: 12,
                    fontWeight: selected ? FontWeight.w700 : FontWeight.w500,
                    color: selected ? Colors.white : const Color(0xFF475569),
                  ),
                  side: BorderSide(color: selected ? Colors.transparent : const Color(0xFFE2E8F0)),
                  shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(18)),
                ),
              );
            }).toList(),
          ),
        ),
        Expanded(
          child: filtered.isEmpty
              ? Center(
                  child: Text(
                    'No orders match this status.',
                    style: GoogleFonts.inter(color: const Color(0xFF64748B), fontSize: 13),
                  ),
                )
              : ListView.separated(
                  padding: const EdgeInsets.fromLTRB(16, 8, 16, 20),
                  itemCount: filtered.length,
                  separatorBuilder: (_, _) => const SizedBox(height: 12),
                  itemBuilder: (ctx, i) {
                    final order = _asMap(filtered[i]);
                    final items = _asList(order['items']);
                    final orderNum = order['orderNumber'] ??
                        order['_id']?.toString().substring(0, 6).toUpperCase() ??
                        'ORDER';
                    final status = (order['status'] ?? 'pending').toString();
                    final statusLower = status.toLowerCase();
                    final isDelivered = statusLower == 'completed' || statusLower == 'delivered';
                    final isCancelled = statusLower == 'cancelled' || statusLower == 'failed';
                    final platLabel = _orderPlatformBadgeLabel(order['orderSource']?.toString());
                    final devCtx = _asMap(order['deviceContext']);
                    final orderIp = devCtx['ip']?.toString() ?? '';
                    final orderOs = devCtx['os']?.toString() ?? '';

                    return InkWell(
                      onTap: () => _openOrderDetails(order),
                      borderRadius: BorderRadius.circular(16),
                      child: Container(
                        padding: const EdgeInsets.all(14),
                        decoration: BoxDecoration(
                          color: Colors.white,
                          borderRadius: BorderRadius.circular(16),
                          border: Border.all(color: const Color(0xFFE2E8F0)),
                        ),
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Row(
                              mainAxisAlignment: MainAxisAlignment.spaceBetween,
                              children: [
                                Text(
                                  'Order #$orderNum',
                                  style: GoogleFonts.inter(
                                    fontWeight: FontWeight.bold,
                                    fontSize: 14,
                                    color: const Color(0xFF0F172A),
                                  ),
                                ),
                                Row(
                                  children: [
                                    Text(
                                      '\$${((order['total'] ?? 0) as num).toDouble().toStringAsFixed(2)}',
                                      style: GoogleFonts.inter(
                                        fontWeight: FontWeight.bold,
                                        fontSize: 15,
                                        color: const Color(0xFF0F172A),
                                      ),
                                    ),
                                    const SizedBox(width: 4),
                                    const Icon(
                                      Icons.chevron_right_rounded,
                                      size: 18,
                                      color: Color(0xFF94A3B8),
                                    ),
                                  ],
                                ),
                              ],
                            ),
                            const SizedBox(height: 6),
                            Wrap(
                              spacing: 6,
                              runSpacing: 6,
                              crossAxisAlignment: WrapCrossAlignment.center,
                              children: [
                                Container(
                                  padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 2),
                                  decoration: BoxDecoration(
                                    color: isDelivered
                                        ? const Color(0xFFDCFCE7)
                                        : (isCancelled ? const Color(0xFFFEE2E2) : const Color(0xFFFEF3C7)),
                                    borderRadius: BorderRadius.circular(6),
                                  ),
                                  child: Text(
                                    '● ${status.toUpperCase()} • ${(order['orderType'] ?? 'PICKUP').toString().toUpperCase()}',
                                    style: GoogleFonts.inter(
                                      fontSize: 10,
                                      fontWeight: FontWeight.bold,
                                      color: isDelivered
                                          ? const Color(0xFF16A34A)
                                          : (isCancelled ? const Color(0xFFDC2626) : const Color(0xFFD97706)),
                                    ),
                                  ),
                                ),
                                _headerPill(
                                  icon: platLabel == 'Mobile App'
                                      ? Icons.smartphone_rounded
                                      : Icons.language_rounded,
                                  label: platLabel,
                                  bg: const Color(0xFFEEF2FF),
                                  fg: const Color(0xFF4338CA),
                                ),
                                Text(
                                  _formatExactDateTime(order['createdAt']),
                                  style: GoogleFonts.inter(
                                    fontSize: 11,
                                    color: const Color(0xFF64748B),
                                  ),
                                ),
                              ],
                            ),
                            if (orderIp.isNotEmpty || orderOs.isNotEmpty) ...[
                              const SizedBox(height: 6),
                              Text(
                                [
                                  if (orderIp.isNotEmpty) 'IP: $orderIp',
                                  if (orderOs.isNotEmpty) 'OS: $orderOs',
                                ].join(' • '),
                                style: GoogleFonts.inter(
                                  fontSize: 10.5,
                                  color: const Color(0xFF64748B),
                                ),
                              ),
                            ],
                            if (order['couponCode'] != null) ...[
                              const SizedBox(height: 4),
                              Text(
                                'Coupon: ${order['couponCode']}',
                                style: GoogleFonts.inter(
                                  fontSize: 11,
                                  color: const Color(0xFF2563EB),
                                  fontWeight: FontWeight.bold,
                                ),
                              ),
                            ],
                            if (items.isNotEmpty) ...[
                              const Divider(height: 16, color: Color(0xFFF1F5F9)),
                              ...items.map((rawItem) {
                                final item = _asMap(rawItem);
                                final rawName = item['name'];
                                final name = rawName is Map ? rawName['name'] : rawName;
                                final price = (item['price'] as num?)?.toDouble() ?? 0.0;
                                return Padding(
                                  padding: const EdgeInsets.only(bottom: 4),
                                  child: Row(
                                    children: [
                                      Text(
                                        '${item['quantity'] ?? 1}x',
                                        style: GoogleFonts.inter(
                                          fontWeight: FontWeight.bold,
                                          fontSize: 11.5,
                                          color: const Color(0xFF0F172A),
                                        ),
                                      ),
                                      const SizedBox(width: 6),
                                      Expanded(
                                        child: Text(
                                          name?.toString() ?? 'Item',
                                          style: GoogleFonts.inter(
                                            fontSize: 11.5,
                                            color: const Color(0xFF64748B),
                                          ),
                                          overflow: TextOverflow.ellipsis,
                                        ),
                                      ),
                                      Text(
                                        '\$${price.toStringAsFixed(2)}',
                                        style: GoogleFonts.inter(
                                          fontSize: 11.5,
                                          color: const Color(0xFF0F172A),
                                        ),
                                      ),
                                    ],
                                  ),
                                );
                              }),
                            ],
                          ],
                        ),
                      ),
                    );
                  },
                ),
        ),
      ],
    );
  }

  // ── Tab 2: Activity Timeline (with Forensic Device Strip) ──
  Widget _buildTimelineTab() {
    final timeline = _asList(_profileData?['timeline']);
    if (timeline.isEmpty) {
      return Center(
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            const Icon(Icons.timeline_rounded, size: 48, color: Color(0xFF94A3B8)),
            const SizedBox(height: 10),
            Text(
              'No Activity Recorded Yet',
              style: GoogleFonts.inter(
                color: const Color(0xFF64748B),
                fontSize: 14,
                fontWeight: FontWeight.w600,
              ),
            ),
          ],
        ),
      );
    }

    return ListView.separated(
      padding: const EdgeInsets.all(16),
      itemCount: timeline.length,
      separatorBuilder: (_, _) => const SizedBox(height: 10),
      itemBuilder: (ctx, i) {
        final ev = _asMap(timeline[i]);
        final type = (ev['type'] ?? 'event').toString().toLowerCase();
        final title = ev['title']?.toString() ?? 'Activity';
        final subtitle = ev['subtitle']?.toString() ?? '';
        final orderId = ev['orderId']?.toString();
        final device = _asMap(ev['device']);

        IconData icon;
        Color color;
        switch (type) {
          case 'registered':
            icon = Icons.person_add_alt_1_rounded;
            color = const Color(0xFF059669);
            break;
          case 'order':
            icon = Icons.shopping_bag_rounded;
            color = const Color(0xFF2563EB);
            break;
          case 'audit':
            icon = ev['severity'] == 'warn' || ev['severity'] == 'error'
                ? Icons.warning_amber_rounded
                : Icons.security_rounded;
            color = ev['severity'] == 'warn' || ev['severity'] == 'error'
                ? const Color(0xFFDC2626)
                : const Color(0xFF4F46E5);
            break;
          case 'loyalty':
            icon = Icons.star_rounded;
            color = const Color(0xFFD97706);
            break;
          case 'promo':
            icon = Icons.local_offer_rounded;
            color = const Color(0xFF9333EA);
            break;
          default:
            icon = Icons.login_rounded;
            color = const Color(0xFF475569);
            break;
        }

        final metaParts = [
          if (device['ip']?.toString().isNotEmpty == true) 'IP: ${device['ip']}',
          if (device['os']?.toString().isNotEmpty == true) '${device['os']}',
          if (device['locationDisplay']?.toString().isNotEmpty == true)
            '${device['locationDisplay']}',
          if (device['networkCarrier']?.toString().isNotEmpty == true)
            '${device['networkCarrier']}',
        ];

        return InkWell(
          onTap: orderId != null && orderId.isNotEmpty ? () => _openOrderById(orderId) : null,
          borderRadius: BorderRadius.circular(14),
          child: Container(
            padding: const EdgeInsets.all(12),
            decoration: BoxDecoration(
              color: Colors.white,
              borderRadius: BorderRadius.circular(14),
              border: Border.all(color: const Color(0xFFE2E8F0)),
            ),
            child: Row(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Container(
                  width: 34,
                  height: 34,
                  decoration: BoxDecoration(
                    color: color.withValues(alpha: 0.12),
                    borderRadius: BorderRadius.circular(10),
                  ),
                  child: Icon(icon, size: 18, color: color),
                ),
                const SizedBox(width: 10),
                Expanded(
                  child: Column(
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Text(
                        title,
                        style: GoogleFonts.inter(
                          fontSize: 13,
                          fontWeight: FontWeight.w700,
                          color: const Color(0xFF0F172A),
                        ),
                      ),
                      if (subtitle.isNotEmpty) ...[
                        const SizedBox(height: 2),
                        Text(
                          subtitle,
                          style: GoogleFonts.inter(fontSize: 11.5, color: const Color(0xFF475569)),
                        ),
                      ],
                      if (metaParts.isNotEmpty) ...[
                        const SizedBox(height: 6),
                        Container(
                          width: double.infinity,
                          padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 5),
                          decoration: BoxDecoration(
                            color: const Color(0xFFF8FAFC),
                            borderRadius: BorderRadius.circular(8),
                            border: Border.all(color: const Color(0xFFE2E8F0)),
                          ),
                          child: Text(
                            metaParts.join(' • '),
                            style: GoogleFonts.inter(
                              fontSize: 10.5,
                              color: const Color(0xFF334155),
                              fontWeight: FontWeight.w500,
                            ),
                          ),
                        ),
                      ],
                      const SizedBox(height: 5),
                      Text(
                        _formatExactDateTime(ev['timestamp']),
                        style: GoogleFonts.inter(fontSize: 10.5, color: const Color(0xFF94A3B8)),
                      ),
                    ],
                  ),
                ),
                if (orderId != null && orderId.isNotEmpty)
                  const Icon(Icons.chevron_right_rounded, size: 18, color: Color(0xFF94A3B8)),
              ],
            ),
          ),
        );
      },
    );
  }

  // ── Tab 3: Device & Forensic Audit Logs ──
  Widget _buildDeviceAndAuditTab() {
    final telemetry = _asMap(_profileData?['telemetry']);
    final uniqueIps = _asList(telemetry['uniqueIps']);
    final uniqueDevices = _asList(telemetry['uniqueDevices']);
    final uniqueNetworks = _asList(telemetry['uniqueNetworks']);
    final uniqueLocations = _asList(telemetry['uniqueLocations']);
    final auditEvents = _asList(telemetry['auditEvents']);

    return SingleChildScrollView(
      padding: const EdgeInsets.fromLTRB(16, 12, 16, 28),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          _buildSectionCard(
            icon: Icons.public_rounded,
            iconColor: const Color(0xFF0284C7),
            title: 'Known IP Addresses (${uniqueIps.length})',
            child: uniqueIps.isEmpty
                ? Text(
                    'No IP history recorded yet.',
                    style: GoogleFonts.inter(fontSize: 12, color: const Color(0xFF64748B)),
                  )
                : Wrap(
                    spacing: 8,
                    runSpacing: 8,
                    children: uniqueIps.map((raw) {
                      final ipObj = _asMap(raw);
                      final ip = ipObj['ip']?.toString() ?? '';
                      final count = (ipObj['count'] as num?)?.toInt() ?? 1;
                      return InkWell(
                        onTap: () => _copyToClipboard(ip, 'IP Address'),
                        borderRadius: BorderRadius.circular(10),
                        child: _headerPill(
                          icon: Icons.copy_rounded,
                          label: '$ip (${count}x)',
                          bg: const Color(0xFFE0F2FE),
                          fg: const Color(0xFF0369A1),
                        ),
                      );
                    }).toList(),
                  ),
          ),
          const SizedBox(height: 12),

          _buildSectionCard(
            icon: Icons.devices_other_rounded,
            iconColor: const Color(0xFF4F46E5),
            title: 'Devices & Clients (${uniqueDevices.length})',
            child: uniqueDevices.isEmpty
                ? Text(
                    'No device fingerprints recorded yet.',
                    style: GoogleFonts.inter(fontSize: 12, color: const Color(0xFF64748B)),
                  )
                : Column(
                    children: uniqueDevices.map((raw) {
                      final d = _asMap(raw);
                      final title = '${d['os'] ?? 'Unknown OS'} • ${d['deviceType'] ?? 'Device'}';
                      final sub = '${d['browser'] ?? 'Browser'} (${d['platform'] ?? 'web'}) • ${d['count'] ?? 1}x';
                      return InkWell(
                        onTap: () => _openExternalUrl(
                          'https://www.google.com/search?q=${Uri.encodeComponent(d['os']?.toString() ?? title)}',
                        ),
                        borderRadius: BorderRadius.circular(10),
                        child: Container(
                          width: double.infinity,
                          margin: const EdgeInsets.only(bottom: 8),
                          padding: const EdgeInsets.all(10),
                          decoration: BoxDecoration(
                            color: const Color(0xFFF8FAFC),
                            borderRadius: BorderRadius.circular(10),
                            border: Border.all(color: const Color(0xFFE2E8F0)),
                          ),
                          child: Row(
                            children: [
                              const Icon(Icons.smartphone_rounded, size: 16, color: Color(0xFF4F46E5)),
                              const SizedBox(width: 8),
                              Expanded(
                                child: Column(
                                  crossAxisAlignment: CrossAxisAlignment.start,
                                  children: [
                                    Text(
                                      title,
                                      style: GoogleFonts.inter(
                                        fontSize: 12.5,
                                        fontWeight: FontWeight.w700,
                                        color: const Color(0xFF0F172A),
                                      ),
                                    ),
                                    Text(
                                      sub,
                                      style: GoogleFonts.inter(
                                        fontSize: 11,
                                        color: const Color(0xFF64748B),
                                      ),
                                    ),
                                  ],
                                ),
                              ),
                              const Icon(Icons.open_in_new_rounded, size: 13, color: Color(0xFF64748B)),
                            ],
                          ),
                        ),
                      );
                    }).toList(),
                  ),
          ),
          const SizedBox(height: 12),

          _buildSectionCard(
            icon: Icons.cell_tower_rounded,
            iconColor: const Color(0xFF059669),
            title: 'Networks & Locations',
            child: (uniqueNetworks.isEmpty && uniqueLocations.isEmpty)
                ? Text(
                    'No network carrier or geolocation records available yet.',
                    style: GoogleFonts.inter(fontSize: 12, color: const Color(0xFF64748B)),
                  )
                : Wrap(
                    spacing: 8,
                    runSpacing: 8,
                    children: [
                      ...uniqueNetworks.map((raw) {
                        final n = _asMap(raw);
                        final carrier = n['carrier']?.toString() ?? '';
                        final type = n['networkType']?.toString() ?? '';
                        final label = [carrier, type].where((s) => s.isNotEmpty).join(' • ');
                        return _headerPill(
                          icon: Icons.wifi_rounded,
                          label: label.isNotEmpty ? label : 'Network',
                          bg: const Color(0xFFECFDF5),
                          fg: const Color(0xFF047857),
                        );
                      }),
                      ...uniqueLocations.map((locRaw) {
                        final loc = locRaw.toString();
                        return InkWell(
                          onTap: () => _openExternalUrl(
                            'https://www.google.com/maps/search/?api=1&query=${Uri.encodeComponent(loc)}',
                          ),
                          borderRadius: BorderRadius.circular(10),
                          child: _headerPill(
                            icon: Icons.location_on_outlined,
                            label: loc,
                            bg: const Color(0xFFFFF1F2),
                            fg: const Color(0xFF991B1B),
                          ),
                        );
                      }),
                    ],
                  ),
          ),
          const SizedBox(height: 16),

          Text(
            'Customer Audit Logs (${auditEvents.length})',
            style: GoogleFonts.inter(
              fontSize: 14.5,
              fontWeight: FontWeight.bold,
              color: const Color(0xFF0F172A),
            ),
          ),
          const SizedBox(height: 8),
          if (auditEvents.isEmpty)
            Container(
              width: double.infinity,
              padding: const EdgeInsets.all(20),
              decoration: BoxDecoration(
                color: Colors.white,
                borderRadius: BorderRadius.circular(14),
                border: Border.all(color: const Color(0xFFE2E8F0)),
              ),
              child: Text(
                'No security or activity audit logs found for this customer.',
                textAlign: TextAlign.center,
                style: GoogleFonts.inter(fontSize: 12.5, color: const Color(0xFF64748B)),
              ),
            )
          else
            ...auditEvents.asMap().entries.map((entry) {
              final idx = entry.key;
              final ev = _asMap(entry.value);
              final evId = ev['_id']?.toString() ?? 'audit_$idx';
              final isExpanded = _expandedAuditId == evId;
              final eventName = ev['event']?.toString() ?? 'AUDIT_EVENT';
              final severity = (ev['severity'] ?? 'info').toString().toLowerCase();
              final message = ev['message']?.toString() ?? '';
              final dev = _asMap(ev['device']);
              final orderId = ev['orderId']?.toString() ?? '';
              final orderNumber = ev['orderNumber']?.toString() ?? '';

              final sevColor = severity == 'error' || severity == 'critical'
                  ? const Color(0xFFDC2626)
                  : severity == 'warn'
                      ? const Color(0xFFD97706)
                      : const Color(0xFF2563EB);

              final previewParts = [
                if (dev['ip']?.toString().isNotEmpty == true) '${dev['ip']}',
                if (dev['os']?.toString().isNotEmpty == true) '${dev['os']}',
                if (dev['locationDisplay']?.toString().isNotEmpty == true)
                  '${dev['locationDisplay']}',
              ];

              return Container(
                margin: const EdgeInsets.only(bottom: 10),
                decoration: BoxDecoration(
                  color: Colors.white,
                  borderRadius: BorderRadius.circular(14),
                  border: Border.all(
                    color: isExpanded ? const Color(0xFF881337) : const Color(0xFFE2E8F0),
                  ),
                ),
                child: Column(
                  children: [
                    InkWell(
                      onTap: () {
                        setState(() {
                          _expandedAuditId = isExpanded ? null : evId;
                        });
                      },
                      borderRadius: BorderRadius.circular(14),
                      child: Padding(
                        padding: const EdgeInsets.all(12),
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            Row(
                              children: [
                                Container(
                                  padding: const EdgeInsets.symmetric(horizontal: 7, vertical: 2.5),
                                  decoration: BoxDecoration(
                                    color: sevColor.withValues(alpha: 0.12),
                                    borderRadius: BorderRadius.circular(6),
                                  ),
                                  child: Text(
                                    eventName,
                                    style: GoogleFonts.inter(
                                      fontSize: 10,
                                      fontWeight: FontWeight.w800,
                                      color: sevColor,
                                    ),
                                  ),
                                ),
                                const Spacer(),
                                Text(
                                  _formatExactDateTime(ev['timestamp']),
                                  style: GoogleFonts.inter(
                                    fontSize: 10.5,
                                    color: const Color(0xFF64748B),
                                  ),
                                ),
                                const SizedBox(width: 4),
                                Icon(
                                  isExpanded
                                      ? Icons.keyboard_arrow_up_rounded
                                      : Icons.keyboard_arrow_down_rounded,
                                  size: 18,
                                  color: const Color(0xFF64748B),
                                ),
                              ],
                            ),
                            if (message.isNotEmpty) ...[
                              const SizedBox(height: 6),
                              Text(
                                message,
                                style: GoogleFonts.inter(
                                  fontSize: 12,
                                  fontWeight: FontWeight.w600,
                                  color: const Color(0xFF0F172A),
                                ),
                              ),
                            ],
                            if (previewParts.isNotEmpty) ...[
                              const SizedBox(height: 4),
                              Text(
                                previewParts.join(' • '),
                                maxLines: 1,
                                overflow: TextOverflow.ellipsis,
                                style: GoogleFonts.inter(
                                  fontSize: 11,
                                  color: const Color(0xFF64748B),
                                ),
                              ),
                            ],
                          ],
                        ),
                      ),
                    ),
                    if (isExpanded) ...[
                      const Divider(height: 1, color: Color(0xFFF1F5F9)),
                      Padding(
                        padding: const EdgeInsets.all(12),
                        child: Column(
                          crossAxisAlignment: CrossAxisAlignment.start,
                          children: [
                            if (dev['ip']?.toString().isNotEmpty == true)
                              _buildKeyValueRow(
                                'IP Address',
                                dev['ip'].toString(),
                                onTap: () => _copyToClipboard(dev['ip'].toString(), 'IP Address'),
                                trailingWidget: const Icon(
                                  Icons.copy_rounded,
                                  size: 13,
                                  color: Color(0xFF64748B),
                                ),
                              ),
                            if (dev['os']?.toString().isNotEmpty == true ||
                                dev['deviceType']?.toString().isNotEmpty == true)
                              _buildKeyValueRow(
                                'Device & OS',
                                [dev['os']?.toString() ?? '', dev['deviceType']?.toString() ?? '']
                                    .where((s) => s.isNotEmpty)
                                    .join(' • '),
                              ),
                            if (dev['browser']?.toString().isNotEmpty == true ||
                                dev['platform']?.toString().isNotEmpty == true)
                              _buildKeyValueRow(
                                'Browser / Plat',
                                [dev['browser']?.toString() ?? '', dev['platform']?.toString() ?? '']
                                    .where((s) => s.isNotEmpty)
                                    .join(' • '),
                              ),
                            if (dev['locationDisplay']?.toString().isNotEmpty == true)
                              _buildKeyValueRow(
                                'Geolocation',
                                dev['locationDisplay'].toString(),
                                onTap: () => _openExternalUrl(
                                  'https://www.google.com/maps/search/?api=1&query=${Uri.encodeComponent(dev['locationDisplay'].toString())}',
                                ),
                                trailingWidget: const Icon(
                                  Icons.open_in_new_rounded,
                                  size: 13,
                                  color: Color(0xFF2563EB),
                                ),
                              ),
                            if (dev['networkCarrier']?.toString().isNotEmpty == true ||
                                dev['networkType']?.toString().isNotEmpty == true)
                              _buildKeyValueRow(
                                'Network',
                                [
                                  dev['networkCarrier']?.toString() ?? '',
                                  dev['networkType']?.toString() ?? '',
                                ].where((s) => s.isNotEmpty).join(' • '),
                              ),
                            if (orderId.isNotEmpty)
                              Padding(
                                padding: const EdgeInsets.only(bottom: 8),
                                child: OutlinedButton.icon(
                                  onPressed: () => _openOrderById(orderId),
                                  icon: const Icon(Icons.receipt_long_rounded, size: 15),
                                  label: Text(
                                    orderNumber.isNotEmpty
                                        ? 'View Order #$orderNumber'
                                        : 'View Linked Order',
                                    style: GoogleFonts.inter(
                                      fontSize: 12,
                                      fontWeight: FontWeight.w600,
                                    ),
                                  ),
                                  style: OutlinedButton.styleFrom(
                                    foregroundColor: const Color(0xFF881337),
                                    side: const BorderSide(color: Color(0xFFFECDD3)),
                                    padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 6),
                                  ),
                                ),
                              ),
                            if (dev['userAgent']?.toString().isNotEmpty == true)
                              Container(
                                width: double.infinity,
                                padding: const EdgeInsets.all(8),
                                decoration: BoxDecoration(
                                  color: const Color(0xFFF8FAFC),
                                  borderRadius: BorderRadius.circular(8),
                                  border: Border.all(color: const Color(0xFFE2E8F0)),
                                ),
                                child: Text(
                                  dev['userAgent'].toString(),
                                  style: GoogleFonts.robotoMono(
                                    fontSize: 10,
                                    color: const Color(0xFF475569),
                                  ),
                                ),
                              ),
                          ],
                        ),
                      ),
                    ],
                  ],
                ),
              );
            }),
        ],
      ),
    );
  }

  // ── Tab 4: Loyalty & Referrals ──
  Widget _buildLoyaltyTab() {
    final loyalty = _asMap(_profileData?['loyalty']);
    final history = _asList(loyalty['history']);
    final referralCode = loyalty['referralCode']?.toString() ?? widget.customer.referralCode;
    final referredCount = (loyalty['referredCount'] as num?)?.toInt() ?? 0;

    return SingleChildScrollView(
      padding: const EdgeInsets.all(16),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Container(
            padding: const EdgeInsets.all(18),
            decoration: BoxDecoration(
              gradient: const LinearGradient(
                colors: [Color(0xFF800000), Color(0xFF4A0000)],
                begin: Alignment.topLeft,
                end: Alignment.bottomRight,
              ),
              borderRadius: BorderRadius.circular(18),
              boxShadow: [
                BoxShadow(
                  color: const Color(0xFF800000).withValues(alpha: 0.25),
                  blurRadius: 12,
                  offset: const Offset(0, 4),
                ),
              ],
            ),
            child: Row(
              mainAxisAlignment: MainAxisAlignment.spaceBetween,
              children: [
                Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      'AVAILABLE BALANCE',
                      style: GoogleFonts.inter(
                        color: Colors.white70,
                        fontSize: 10,
                        fontWeight: FontWeight.bold,
                        letterSpacing: 0.5,
                      ),
                    ),
                    const SizedBox(height: 6),
                    Row(
                      children: [
                        Text(
                          '${loyalty['points'] ?? widget.customer.loyaltyPoints}',
                          style: GoogleFonts.inter(
                            color: Colors.white,
                            fontSize: 28,
                            fontWeight: FontWeight.w800,
                          ),
                        ),
                        const SizedBox(width: 8),
                        const Icon(Icons.star_rounded, color: Colors.amber, size: 24),
                      ],
                    ),
                  ],
                ),
                Column(
                  crossAxisAlignment: CrossAxisAlignment.end,
                  children: [
                    Text(
                      'CURRENT TIER',
                      style: GoogleFonts.inter(
                        color: Colors.white70,
                        fontSize: 10,
                        fontWeight: FontWeight.bold,
                        letterSpacing: 0.5,
                      ),
                    ),
                    const SizedBox(height: 6),
                    Container(
                      padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                      decoration: BoxDecoration(
                        color: Colors.amber.withValues(alpha: 0.2),
                        borderRadius: BorderRadius.circular(10),
                        border: Border.all(color: Colors.amber.shade300),
                      ),
                      child: Text(
                        '${loyalty['tier'] ?? widget.customer.loyaltyTier}',
                        style: GoogleFonts.inter(
                          color: Colors.amber,
                          fontSize: 13,
                          fontWeight: FontWeight.bold,
                        ),
                      ),
                    ),
                  ],
                ),
              ],
            ),
          ),

          if (referralCode != null && referralCode.isNotEmpty) ...[
            const SizedBox(height: 14),
            Container(
              padding: const EdgeInsets.all(14),
              decoration: BoxDecoration(
                color: Colors.white,
                borderRadius: BorderRadius.circular(14),
                border: Border.all(color: const Color(0xFFE2E8F0)),
              ),
              child: Row(
                children: [
                  Container(
                    padding: const EdgeInsets.all(8),
                    decoration: BoxDecoration(
                      color: const Color(0xFFFFF1F2),
                      borderRadius: BorderRadius.circular(10),
                    ),
                    child: const Icon(Icons.share_rounded, size: 18, color: Color(0xFF881337)),
                  ),
                  const SizedBox(width: 10),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Text(
                          'Referral Code: $referralCode',
                          style: GoogleFonts.inter(
                            fontSize: 13,
                            fontWeight: FontWeight.bold,
                            color: const Color(0xFF0F172A),
                          ),
                        ),
                        Text(
                          '$referredCount friends successfully referred',
                          style: GoogleFonts.inter(
                            fontSize: 11.5,
                            color: const Color(0xFF64748B),
                          ),
                        ),
                      ],
                    ),
                  ),
                  IconButton(
                    icon: const Icon(Icons.copy_rounded, size: 18, color: Color(0xFF881337)),
                    onPressed: () => _copyToClipboard(referralCode, 'Referral Code'),
                  ),
                ],
              ),
            ),
          ],

          const SizedBox(height: 20),
          Text(
            'Points History',
            style: GoogleFonts.inter(
              fontSize: 15,
              fontWeight: FontWeight.bold,
              color: const Color(0xFF0F172A),
            ),
          ),
          const SizedBox(height: 10),
          if (history.isEmpty)
            Container(
              padding: const EdgeInsets.all(20),
              alignment: Alignment.center,
              child: Text(
                'No Activity Yet',
                style: GoogleFonts.inter(color: const Color(0xFF94A3B8), fontSize: 13),
              ),
            )
          else
            ...history.map((raw) {
              final h = _asMap(raw);
              final pts = (h['points'] as num?)?.toInt() ?? 0;
              final isPositive = pts > 0;
              return Container(
                margin: const EdgeInsets.only(bottom: 8),
                padding: const EdgeInsets.all(12),
                decoration: BoxDecoration(
                  color: Colors.white,
                  borderRadius: BorderRadius.circular(12),
                  border: Border.all(color: const Color(0xFFE2E8F0)),
                ),
                child: Row(
                  children: [
                    Expanded(
                      child: Column(
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Text(
                            h['description']?.toString() ?? 'Points Update',
                            style: GoogleFonts.inter(
                              fontWeight: FontWeight.bold,
                              fontSize: 13,
                              color: const Color(0xFF0F172A),
                            ),
                          ),
                          const SizedBox(height: 2),
                          Text(
                            _formatExactDateTime(h['createdAt']),
                            style: GoogleFonts.inter(fontSize: 11, color: const Color(0xFF64748B)),
                          ),
                        ],
                      ),
                    ),
                    const SizedBox(width: 8),
                    Text(
                      '${isPositive ? '+' : ''}$pts',
                      style: GoogleFonts.inter(
                        fontWeight: FontWeight.bold,
                        fontSize: 14,
                        color: isPositive ? const Color(0xFF16A34A) : Colors.red,
                      ),
                    ),
                  ],
                ),
              );
            }),
        ],
      ),
    );
  }
}
