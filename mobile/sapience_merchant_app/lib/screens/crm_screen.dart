import 'dart:convert';
import 'dart:io';

import 'package:flutter/material.dart';
import 'package:go_router/go_router.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:intl/intl.dart';
import 'package:path_provider/path_provider.dart';
import 'package:provider/provider.dart';
import 'package:share_plus/share_plus.dart';

import '../models/customer_model.dart';
import '../providers/auth_provider.dart';
import '../services/api_service.dart';
import 'crm/crm_modals.dart';
import 'crm/customer_profile_modal.dart';

class CrmScreen extends StatefulWidget {
  const CrmScreen({super.key});

  @override
  State<CrmScreen> createState() => _CrmScreenState();
}

class _CrmScreenState extends State<CrmScreen> {
  final TextEditingController _searchController = TextEditingController();
  final FocusNode _searchFocusNode = FocusNode();
  bool _isLoading = true;
  List<Customer> _allCustomers = [];
  List<Customer> _filteredCustomers = [];

  String _searchQuery = '';
  String _selectedSegmentFilter = 'All Customers';
  String _selectedGroup = 'All';
  String _selectedTier = 'All';
  String _selectedStatus = 'All';
  String _selectedSort = 'newest';

  // Registration Date, Platform & Signup Method filters
  String _datePreset = 'all';
  DateTime? _specificDate;
  DateTime? _dateFrom;
  DateTime? _dateTo;
  String _selectedPlatform = 'all';
  String _selectedSource = 'all';

  final List<String> _selectedCustomerIds = [];

  Map<String, dynamic> _stats = {
    'totalCustomers': 0,
    'newCustomers': 0,
    'totalOrders': 0,
    'totalSpent': 0.0,
    'customerGrowth': '0%',
    'newCustomerGrowth': 'This Month',
    'orderGrowth': 'All Time',
    'spentGrowth': 'Lifetime',
  };

  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addPostFrameCallback((_) {
      _fetchCustomers();
    });
  }

  @override
  void dispose() {
    _searchController.dispose();
    _searchFocusNode.dispose();
    super.dispose();
  }

  void _unfocusSearch() {
    if (_searchFocusNode.hasFocus) {
      _searchFocusNode.unfocus();
    }
    FocusManager.instance.primaryFocus?.unfocus();
  }

  String _resolveRestaurantId(AuthProvider auth) {
    final raw = auth.user?['restaurantId'];
    if (raw is Map) {
      final id = raw['_id']?.toString() ?? raw['id']?.toString();
      if (id != null && id.isNotEmpty) return id;
    } else if (raw != null) {
      final id = raw.toString().trim();
      if (id.isNotEmpty) return id;
    }
    return 'demo_rest';
  }

  bool get _isDateFilterEffective {
    if (_datePreset == 'all') return false;
    if (_datePreset == 'specific_date') return _specificDate != null;
    if (_datePreset == 'custom_range') return _dateFrom != null || _dateTo != null;
    return true;
  }

  int get _activeFiltersCount {
    int count = 0;
    if (_searchQuery.trim().isNotEmpty) count++;
    if (_selectedSegmentFilter != 'All Customers') count++;
    if (_isDateFilterEffective) count++;
    if (_selectedPlatform != 'all') count++;
    if (_selectedSource != 'all') count++;
    if (_selectedGroup != 'All') count++;
    if (_selectedTier != 'All') count++;
    if (_selectedStatus != 'All') count++;
    if (_selectedSort != 'newest') count++;
    return count;
  }

  void _resetAllFilters() {
    _searchController.clear();
    setState(() {
      _searchQuery = '';
      _selectedSegmentFilter = 'All Customers';
      _datePreset = 'all';
      _specificDate = null;
      _dateFrom = null;
      _dateTo = null;
      _selectedPlatform = 'all';
      _selectedSource = 'all';
      _selectedGroup = 'All';
      _selectedTier = 'All';
      _selectedStatus = 'All';
      _selectedSort = 'newest';
    });
    _applyFilters();
  }

  DateTime _dayOnly(DateTime dt) => DateTime(dt.year, dt.month, dt.day);

  int _ymdInt(DateTime dt) => dt.year * 10000 + dt.month * 100 + dt.day;

  bool _matchesRegistrationDate(Customer c) {
    if (!_isDateFilterEffective) return true;
    final dt = c.effectiveRegisteredAt;
    if (dt == null) return false;

    final now = DateTime.now();
    final today = _dayOnly(now);
    final regYmd = _ymdInt(dt);

    switch (_datePreset) {
      case 'today':
        return regYmd == _ymdInt(today);
      case 'yesterday':
        return regYmd == _ymdInt(today.subtract(const Duration(days: 1)));
      case 'last_7_days':
        final start = _ymdInt(today.subtract(const Duration(days: 6)));
        return regYmd >= start && regYmd <= _ymdInt(today);
      case 'last_30_days':
        final start = _ymdInt(today.subtract(const Duration(days: 29)));
        return regYmd >= start && regYmd <= _ymdInt(today);
      case 'this_month':
        return dt.year == now.year && dt.month == now.month;
      case 'specific_date':
        if (_specificDate == null) return true;
        return regYmd == _ymdInt(_specificDate!);
      case 'custom_range':
        if (_dateFrom != null && regYmd < _ymdInt(_dateFrom!)) {
          return false;
        }
        if (_dateTo != null && regYmd > _ymdInt(_dateTo!)) {
          return false;
        }
        return true;
      default:
        return true;
    }
  }

  String _formatJoinedAgo(DateTime? dt) {
    if (dt == null) return 'Recently';
    final now = DateTime.now();
    final diff = now.difference(dt);
    if (diff.isNegative || diff.inMinutes < 60) return 'Just now';
    if (diff.inHours < 24) return '${diff.inHours}h ago';
    if (diff.inDays == 1) return 'Yesterday';
    if (diff.inDays < 7) return '${diff.inDays}d ago';
    if (diff.inDays < 14) return '1w ago';
    if (diff.inDays < 30) return '${(diff.inDays / 7).floor()}w ago';
    if (diff.inDays < 60) return '1mo ago';
    if (diff.inDays < 365) return '${(diff.inDays / 30).floor()}mo ago';
    return '${(diff.inDays / 365).floor()}y ago';
  }

  String _formatLastOrderAgo(String? dateStr) {
    if (dateStr == null || dateStr.trim().isEmpty) return 'No orders yet';
    final dt = DateTime.tryParse(dateStr.trim())?.toLocal();
    if (dt == null) {
      return dateStr;
    }
    final now = DateTime.now();
    final diff = now.difference(dt);
    if (diff.isNegative || diff.inMinutes < 60) return 'Just now';
    if (diff.inHours < 24) return '${diff.inHours}h ago';
    if (diff.inDays == 1) return 'Yesterday';
    if (diff.inDays < 7) return '${diff.inDays} days ago';
    if (diff.inDays < 14) return '1 week ago';
    if (diff.inDays < 30) return '${(diff.inDays / 7).floor()} weeks ago';
    if (diff.inDays < 60) return '1 month ago';
    if (diff.inDays < 365) return '${(diff.inDays / 30).floor()} months ago';
    return '${(diff.inDays / 365).floor()}y ago';
  }

  String _formatRegisteredDateTime(DateTime? dt) {
    if (dt == null) return 'Date unavailable';
    return DateFormat('MMM d, yyyy • h:mm a').format(dt);
  }

  String _datePresetDisplayLabel() {
    switch (_datePreset) {
      case 'today':
        return 'Today';
      case 'yesterday':
        return 'Yesterday';
      case 'last_7_days':
        return 'Last 7 Days';
      case 'last_30_days':
        return 'Last 30 Days';
      case 'this_month':
        return 'This Month';
      case 'specific_date':
        return _specificDate != null
            ? DateFormat('MMM d, yyyy').format(_specificDate!)
            : 'Pick Specific Date';
      case 'custom_range':
        final fromStr = _dateFrom != null ? DateFormat('MMM d').format(_dateFrom!) : '...';
        final toStr = _dateTo != null ? DateFormat('MMM d, yyyy').format(_dateTo!) : '...';
        if (_dateFrom == null && _dateTo == null) return 'Custom Range';
        return '$fromStr - $toStr';
      default:
        return 'All Time';
    }
  }

  String _platformFilterLabel(String key) {
    switch (key) {
      case 'web':
        return 'Website';
      case 'app':
        return 'Mobile App';
      case 'android':
        return 'Android App';
      case 'ios':
        return 'iOS App';
      case 'pos':
        return 'POS';
      case 'admin':
        return 'Admin CRM';
      default:
        return 'All Platforms';
    }
  }

  String _sourceFilterLabel(String key) {
    switch (key) {
      case 'manual':
        return 'Manual Signup';
      case 'guest_checkout':
        return 'Guest Checkout';
      case 'social':
        return 'Social Login';
      case 'google':
        return 'Google Sign-In';
      case 'apple':
        return 'Apple Sign-In';
      case 'facebook':
        return 'Facebook Sign-In';
      case 'admin':
        return 'Added by Admin';
      default:
        return 'All Signups';
    }
  }

  String _sortLabel(String key) {
    switch (key) {
      case 'oldest':
        return 'Oldest First';
      case 'most_orders':
        return 'Most Orders';
      case 'highest_spent':
        return 'Highest Spender';
      case 'recent_order':
        return 'Recent Order';
      case 'name':
        return 'Name (A-Z)';
      default:
        return 'Newest First';
    }
  }

  Future<void> _fetchCustomers() async {
    setState(() => _isLoading = true);
    try {
      final auth = context.read<AuthProvider>();
      final restaurantId = _resolveRestaurantId(auth);

      if (restaurantId != 'demo_rest' && restaurantId.isNotEmpty) {
        final response = await ApiService.getCustomers(restaurantId);
        final data = json.decode(response.body);
        final List<dynamic> customersData = data['data'] ?? [];

        _allCustomers = customersData
            .whereType<Map>()
            .map((e) => Customer.fromJson(Map<String, dynamic>.from(e)))
            .toList();

        if (data['stats'] is Map) {
          final s = data['stats'] as Map;
          final rawGrowth = s['customerGrowthPct']?.toString() ?? '0%';
          _stats = {
            'totalCustomers': s['totalCustomers'] ?? _allCustomers.length,
            'newCustomers': s['newCustomers'] ?? 0,
            'totalOrders': s['totalOrders'] ?? 0,
            'totalSpent': (s['totalSpent'] is num) ? (s['totalSpent'] as num).toDouble() : 0.0,
            'customerGrowth': rawGrowth.startsWith('-') || rawGrowth.startsWith('↑') || rawGrowth.startsWith('↓')
                ? rawGrowth
                : '↑ $rawGrowth',
            'newCustomerGrowth': 'This Month',
            'orderGrowth': 'All Time',
            'spentGrowth': 'Lifetime',
          };
        } else {
          _computeStats();
        }
      } else {
        _computeStats();
      }

      _applyFilters();
    } catch (e) {
      debugPrint('[CRM] Error fetching customers: $e');
      _computeStats();
      _applyFilters();
    } finally {
      if (mounted) setState(() => _isLoading = false);
    }
  }

  void _computeStats() {
    if (_allCustomers.isEmpty) {
      _stats = {
        'totalCustomers': 0,
        'newCustomers': 0,
        'totalOrders': 0,
        'totalSpent': 0.0,
        'customerGrowth': '0%',
        'newCustomerGrowth': 'This Month',
        'orderGrowth': 'All Time',
        'spentGrowth': 'Lifetime',
      };
      return;
    }

    final now = DateTime.now();
    final startOfMonth = DateTime(now.year, now.month, 1);
    final startOfLastMonth = DateTime(now.year, now.month - 1, 1);
    final endOfLastMonth = DateTime(now.year, now.month, 0, 23, 59, 59);

    int newCustomersCount = 0;
    int newCustomersLastMonthCount = 0;
    int ordersCount = 0;
    double spentTotal = 0;

    for (final c in _allCustomers) {
      final regAt = c.effectiveRegisteredAt;
      if (regAt != null && !regAt.isBefore(startOfMonth)) {
        newCustomersCount++;
      } else if (regAt != null &&
          regAt.isAfter(startOfLastMonth) &&
          regAt.isBefore(endOfLastMonth)) {
        newCustomersLastMonthCount++;
      }
      ordersCount += c.totalOrders;
      spentTotal += c.totalSpent;
    }

    final custGrowth = newCustomersLastMonthCount > 0
        ? ((newCustomersCount - newCustomersLastMonthCount) / newCustomersLastMonthCount * 100)
            .round()
        : (newCustomersCount > 0 ? 100 : 0);

    _stats = {
      'totalCustomers': _allCustomers.length,
      'newCustomers': newCustomersCount,
      'totalOrders': ordersCount,
      'totalSpent': spentTotal,
      'customerGrowth': custGrowth > 0 ? '↑ $custGrowth%' : '$custGrowth%',
      'newCustomerGrowth': 'This Month',
      'orderGrowth': 'All Time',
      'spentGrowth': 'Lifetime',
    };
  }

  bool _matchesNonSegmentFilters(Customer c, {String? searchLower}) {
    final q = searchLower ?? _searchQuery.toLowerCase().trim();
    final telemetry = c.lastTelemetry;
    final matchesSearch = q.isEmpty ||
        c.name.toLowerCase().contains(q) ||
        c.customerId.toLowerCase().contains(q) ||
        (c.phone != null && c.phone!.toLowerCase().contains(q)) ||
        (c.email != null && c.email!.toLowerCase().contains(q)) ||
        (telemetry?.ip != null && telemetry!.ip!.toLowerCase().contains(q)) ||
        (telemetry?.locationDisplay != null &&
            telemetry!.locationDisplay!.toLowerCase().contains(q)) ||
        (telemetry?.os != null && telemetry!.os!.toLowerCase().contains(q)) ||
        (telemetry?.networkCarrier != null &&
            telemetry!.networkCarrier!.toLowerCase().contains(q)) ||
        c.platformLabel.toLowerCase().contains(q) ||
        c.sourceLabel.toLowerCase().contains(q);

    final matchesDate = _matchesRegistrationDate(c);
    final matchesPlatform = c.matchesPlatformFilter(_selectedPlatform);
    final matchesSource = c.matchesSourceFilter(_selectedSource);
    final matchesGroup = _selectedGroup == 'All' || c.group == _selectedGroup;
    final matchesTier =
        _selectedTier == 'All' || c.loyaltyTier.toLowerCase() == _selectedTier.toLowerCase();
    final matchesStatus =
        _selectedStatus == 'All' || c.status.toLowerCase() == _selectedStatus.toLowerCase();

    return matchesSearch &&
        matchesDate &&
        matchesPlatform &&
        matchesSource &&
        matchesGroup &&
        matchesTier &&
        matchesStatus;
  }

  void _applyFilters() {
    setState(() {
      final q = _searchQuery.toLowerCase().trim();
      final list = _allCustomers.where((c) {
        if (!_matchesNonSegmentFilters(c, searchLower: q)) {
          return false;
        }

        if (_selectedSegmentFilter == 'Frequent') {
          return c.segment == 'Frequent' || c.totalOrders >= 3;
        } else if (_selectedSegmentFilter == 'VIP') {
          return c.segment == 'VIP';
        } else if (_selectedSegmentFilter == 'New') {
          return c.segment == 'New';
        } else if (_selectedSegmentFilter == 'Loyal') {
          return c.segment == 'Loyal';
        }
        return true;
      }).toList();

      list.sort((a, b) {
        switch (_selectedSort) {
          case 'newest':
            final aDate = a.effectiveRegisteredAt ??
                (a.lastOrderDate != null ? DateTime.tryParse(a.lastOrderDate!) : null) ??
                DateTime.fromMillisecondsSinceEpoch(0);
            final bDate = b.effectiveRegisteredAt ??
                (b.lastOrderDate != null ? DateTime.tryParse(b.lastOrderDate!) : null) ??
                DateTime.fromMillisecondsSinceEpoch(0);
            return bDate.compareTo(aDate);

          case 'oldest':
            final aDate = a.effectiveRegisteredAt ??
                (a.lastOrderDate != null ? DateTime.tryParse(a.lastOrderDate!) : null) ??
                DateTime.fromMillisecondsSinceEpoch(0);
            final bDate = b.effectiveRegisteredAt ??
                (b.lastOrderDate != null ? DateTime.tryParse(b.lastOrderDate!) : null) ??
                DateTime.fromMillisecondsSinceEpoch(0);
            return aDate.compareTo(bDate);

          case 'most_orders':
            final cmp = b.totalOrders.compareTo(a.totalOrders);
            if (cmp != 0) return cmp;
            return b.totalSpent.compareTo(a.totalSpent);

          case 'highest_spent':
            final cmp = b.totalSpent.compareTo(a.totalSpent);
            if (cmp != 0) return cmp;
            return b.totalOrders.compareTo(a.totalOrders);

          case 'recent_order':
            final aDate = (a.lastOrderDate != null ? DateTime.tryParse(a.lastOrderDate!) : null) ??
                a.effectiveRegisteredAt ??
                DateTime.fromMillisecondsSinceEpoch(0);
            final bDate = (b.lastOrderDate != null ? DateTime.tryParse(b.lastOrderDate!) : null) ??
                b.effectiveRegisteredAt ??
                DateTime.fromMillisecondsSinceEpoch(0);
            return bDate.compareTo(aDate);

          case 'name':
            return a.name.toLowerCase().compareTo(b.name.toLowerCase());

          default:
            final aDate = a.effectiveRegisteredAt ?? DateTime.fromMillisecondsSinceEpoch(0);
            final bDate = b.effectiveRegisteredAt ?? DateTime.fromMillisecondsSinceEpoch(0);
            return bDate.compareTo(aDate);
        }
      });

      _filteredCustomers = list;
    });
  }

  void _toggleSelection(String id) {
    setState(() {
      if (_selectedCustomerIds.contains(id)) {
        _selectedCustomerIds.remove(id);
      } else {
        _selectedCustomerIds.add(id);
      }
    });
  }

  void _clearSelection() {
    setState(() => _selectedCustomerIds.clear());
  }

  Future<void> _pickCalendarDate({
    BuildContext? dialogContext,
    required DateTime initialDate,
    DateTime? firstDate,
    DateTime? lastDate,
    required ValueChanged<DateTime> onPicked,
  }) async {
    final now = DateTime.now();
    final safeFirst = firstDate ?? DateTime(2020, 1, 1);
    final safeLast = lastDate ?? DateTime(now.year + 1, 12, 31);
    DateTime clampedInitial = initialDate;
    if (clampedInitial.isBefore(safeFirst)) clampedInitial = safeFirst;
    if (clampedInitial.isAfter(safeLast)) clampedInitial = safeLast;

    final effectiveContext =
        (dialogContext != null && dialogContext.mounted) ? dialogContext : context;
    if (!effectiveContext.mounted) return;

    final picked = await showDatePicker(
      context: effectiveContext,
      initialDate: clampedInitial,
      firstDate: safeFirst,
      lastDate: safeLast,
      useRootNavigator: true,
      builder: (ctx, child) {
        return Theme(
          data: Theme.of(ctx).copyWith(
            colorScheme: const ColorScheme.light(
              primary: Color(0xFF881337),
              onPrimary: Colors.white,
              onSurface: Color(0xFF0F172A),
            ),
          ),
          child: child!,
        );
      },
    );
    if (picked != null && mounted) {
      onPicked(_dayOnly(picked));
    }
  }

  Future<void> _pickDateRange({
    BuildContext? dialogContext,
    required void Function(DateTime start, DateTime end) onPicked,
  }) async {
    final now = DateTime.now();
    final safeFirst = DateTime(2020, 1, 1);
    final safeLast = DateTime(now.year + 1, 12, 31);

    DateTimeRange? initialRange;
    if (_dateFrom != null && _dateTo != null) {
      DateTime s = _dayOnly(_dateFrom!);
      DateTime e = _dayOnly(_dateTo!);
      if (s.isBefore(safeFirst)) s = safeFirst;
      if (e.isAfter(safeLast)) e = safeLast;
      if (!s.isAfter(e)) {
        initialRange = DateTimeRange(start: s, end: e);
      }
    }

    final effectiveContext =
        (dialogContext != null && dialogContext.mounted) ? dialogContext : context;
    if (!effectiveContext.mounted) return;

    final picked = await showDateRangePicker(
      context: effectiveContext,
      firstDate: safeFirst,
      lastDate: safeLast,
      initialDateRange: initialRange,
      useRootNavigator: true,
      builder: (ctx, child) {
        return Theme(
          data: Theme.of(ctx).copyWith(
            colorScheme: const ColorScheme.light(
              primary: Color(0xFF881337),
              onPrimary: Colors.white,
              onSurface: Color(0xFF0F172A),
            ),
          ),
          child: child!,
        );
      },
    );
    if (picked != null && mounted) {
      onPicked(_dayOnly(picked.start), _dayOnly(picked.end));
    }
  }

  String _csvCell(String? value) {
    final clean = (value ?? '').replaceAll('"', '""');
    return '"$clean"';
  }

  Future<void> _exportToCsv() async {
    try {
      final exportList = _selectedCustomerIds.isNotEmpty
          ? _allCustomers.where((c) => _selectedCustomerIds.contains(c.id)).toList()
          : _filteredCustomers;

      if (exportList.isEmpty) {
        if (mounted) {
          ScaffoldMessenger.of(context).showSnackBar(
            const SnackBar(content: Text('No customer records to export.')),
          );
        }
        return;
      }

      final List<String> headers = [
        'Customer Name',
        'Customer ID',
        'Phone',
        'Email',
        'Email Verified',
        'Registered Date',
        'Registered Time',
        'Platform',
        'Device OS',
        'Signup Method',
        'Last IP',
        'Device / OS',
        'Network / Carrier',
        'Last Location',
        'Lifecycle Segment',
        'Group',
        'Loyalty Tier',
        'Total Orders',
        'Total Spent',
        'Last Order Date',
        'Status',
      ];

      final StringBuffer sb = StringBuffer()..writeln(headers.map(_csvCell).join(','));
      for (final c in exportList) {
        final regAt = c.effectiveRegisteredAt;
        final regDate = regAt != null ? DateFormat('yyyy-MM-dd').format(regAt) : '';
        final regTime = regAt != null ? DateFormat('hh:mm a').format(regAt) : '';
        final devOs = c.lastTelemetry?.os ?? '';
        final devType = c.lastTelemetry?.deviceType ?? '';
        final deviceSummary = [devOs, devType].where((e) => e.isNotEmpty).join(' / ');
        final netSummary = [
          c.lastTelemetry?.networkCarrier ?? '',
          c.lastTelemetry?.networkType ?? '',
        ].where((e) => e.isNotEmpty).join(' • ');

        final row = [
          c.name,
          c.customerId,
          c.phone ?? '',
          c.email ?? '',
          c.isEmailVerified ? 'Yes' : 'No',
          regDate,
          regTime,
          c.platformLabel,
          c.registrationDeviceOs,
          c.sourceLabel,
          c.lastTelemetry?.ip ?? '',
          deviceSummary,
          netSummary,
          c.lastTelemetry?.locationDisplay ?? '',
          c.segment,
          c.group,
          c.loyaltyTier,
          c.totalOrders.toString(),
          c.totalSpent.toStringAsFixed(2),
          c.lastOrderDate ?? '',
          c.status,
        ];
        sb.writeln(row.map(_csvCell).join(','));
      }

      final directory = await getTemporaryDirectory();
      final path =
          '${directory.path}/customers_${DateTime.now().toIso8601String().split('T').first}.csv';
      final file = File(path);
      await file.writeAsString(sb.toString());

      await SharePlus.instance.share(
        ShareParams(
          files: [XFile(path)],
          text: 'Customer CRM Export CSV',
        ),
      );
    } catch (e) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text('Failed to export: $e')));
      }
    }
  }

  void _showProfileModal(Customer c) {
    _unfocusSearch();
    final auth = context.read<AuthProvider>();
    final restaurantId = _resolveRestaurantId(auth);

    showGeneralDialog(
      context: context,
      barrierDismissible: true,
      barrierLabel: 'Dismiss',
      barrierColor: Colors.black.withValues(alpha: 0.5),
      transitionDuration: const Duration(milliseconds: 280),
      pageBuilder: (context, anim1, anim2) {
        return Align(
          alignment: Alignment.centerRight,
          child: CustomerProfileModal(
            customer: c,
            restaurantId: restaurantId,
            onTriggerPromo: () {
              Navigator.pop(context);
              CrmModals.showSendPromoModal(context, restaurantId, [c.id], () {
                _fetchCustomers();
              });
            },
          ),
        );
      },
      transitionBuilder: (context, anim1, anim2, child) {
        return SlideTransition(
          position: Tween<Offset>(begin: const Offset(1, 0), end: Offset.zero).animate(anim1),
          child: child,
        );
      },
    );
  }

  void _showDateFilterBottomSheet() {
    _unfocusSearch();
    final dateOptions = [
      {'key': 'all', 'label': 'All Time'},
      {'key': 'today', 'label': 'Today'},
      {'key': 'yesterday', 'label': 'Yesterday'},
      {'key': 'last_7_days', 'label': 'Last 7 Days'},
      {'key': 'last_30_days', 'label': 'Last 30 Days'},
      {'key': 'this_month', 'label': 'This Month'},
      {'key': 'specific_date', 'label': 'Specific Date'},
      {'key': 'custom_range', 'label': 'Custom Range'},
    ];

    showModalBottomSheet(
      context: context,
      isScrollControlled: true,
      backgroundColor: Colors.transparent,
      builder: (sheetCtx) {
        return StatefulBuilder(
          builder: (sheetCtx, setModalState) {
            final maxHeight = MediaQuery.sizeOf(sheetCtx).height * 0.85;
            return Center(
              widthFactor: 1.0,
              heightFactor: 1.0,
              child: ConstrainedBox(
                constraints: BoxConstraints(maxWidth: 600, maxHeight: maxHeight),
                child: Container(
                  width: double.infinity,
                  decoration: const BoxDecoration(
                    color: Colors.white,
                    borderRadius: BorderRadius.vertical(top: Radius.circular(24)),
                  ),
                  child: SafeArea(
                    top: false,
                    child: SingleChildScrollView(
                      padding: const EdgeInsets.fromLTRB(20, 14, 20, 20),
                      child: Column(
                        mainAxisSize: MainAxisSize.min,
                        crossAxisAlignment: CrossAxisAlignment.start,
                        children: [
                          Center(
                            child: Container(
                              width: 40,
                              height: 4,
                              margin: const EdgeInsets.only(bottom: 14),
                              decoration: BoxDecoration(
                                color: Colors.grey.shade300,
                                borderRadius: BorderRadius.circular(2),
                              ),
                            ),
                          ),
                          Row(
                            mainAxisAlignment: MainAxisAlignment.spaceBetween,
                            children: [
                              Row(
                                children: [
                                  Container(
                                    padding: const EdgeInsets.all(8),
                                    decoration: BoxDecoration(
                                      color: const Color(0xFFFFF1F2),
                                      borderRadius: BorderRadius.circular(10),
                                    ),
                                    child: const Icon(
                                      Icons.calendar_month_rounded,
                                      color: Color(0xFF881337),
                                      size: 20,
                                    ),
                                  ),
                                  const SizedBox(width: 10),
                                  Text(
                                    'Filter by Registration Date',
                                    style: GoogleFonts.outfit(
                                      fontSize: 18,
                                      fontWeight: FontWeight.bold,
                                      color: const Color(0xFF0F172A),
                                    ),
                                  ),
                                ],
                              ),
                              IconButton(
                                icon: const Icon(Icons.close_rounded, size: 20),
                                onPressed: () => Navigator.pop(sheetCtx),
                              ),
                            ],
                          ),
                          const SizedBox(height: 12),
                          Wrap(
                            spacing: 8,
                            runSpacing: 8,
                            children: dateOptions.map((opt) {
                              final key = opt['key']!;
                              final selected = _datePreset == key;
                              final bool canReselect =
                                  key == 'specific_date' || key == 'custom_range';
                              return ChoiceChip(
                                label: Text(opt['label']!),
                                selected: selected,
                                onSelected: (val) async {
                                  if (!val && !canReselect) return;
                                  setState(() {
                                    _datePreset = key;
                                    if (key != 'specific_date') _specificDate = null;
                                    if (key != 'custom_range') {
                                      _dateFrom = null;
                                      _dateTo = null;
                                    }
                                    if (key == 'specific_date' && _specificDate == null) {
                                      _specificDate = _dayOnly(DateTime.now());
                                    }
                                  });
                                  setModalState(() {});
                                  _applyFilters();

                                  if (key == 'specific_date') {
                                    await _pickCalendarDate(
                                      dialogContext: sheetCtx,
                                      initialDate: _specificDate ?? DateTime.now(),
                                      onPicked: (picked) {
                                        setState(() => _specificDate = picked);
                                        if (sheetCtx.mounted) setModalState(() {});
                                        _applyFilters();
                                      },
                                    );
                                  } else if (key == 'custom_range') {
                                    await _pickDateRange(
                                      dialogContext: sheetCtx,
                                      onPicked: (start, end) {
                                        setState(() {
                                          _dateFrom = start;
                                          _dateTo = end;
                                        });
                                        if (sheetCtx.mounted) setModalState(() {});
                                        _applyFilters();
                                      },
                                    );
                                  }
                                },
                                selectedColor: const Color(0xFF881337),
                                backgroundColor: const Color(0xFFF8FAFC),
                                labelStyle: GoogleFonts.inter(
                                  color: selected ? Colors.white : const Color(0xFF475569),
                                  fontWeight: selected ? FontWeight.w600 : FontWeight.w500,
                                  fontSize: 13,
                                ),
                                side: BorderSide(
                                  color: selected ? Colors.transparent : Colors.grey.shade200,
                                ),
                                shape: RoundedRectangleBorder(
                                  borderRadius: BorderRadius.circular(20),
                                ),
                              );
                            }).toList(),
                          ),
                          if (_datePreset == 'specific_date') ...[
                            const SizedBox(height: 16),
                            _buildDatePickerButton(
                              label: 'Specific Registration Date',
                              value: _specificDate != null
                                  ? DateFormat('EEE, MMM d, yyyy').format(_specificDate!)
                                  : 'Select a date',
                              onTap: () => _pickCalendarDate(
                                dialogContext: sheetCtx,
                                initialDate: _specificDate ?? DateTime.now(),
                                onPicked: (picked) {
                                  setState(() => _specificDate = picked);
                                  if (sheetCtx.mounted) setModalState(() {});
                                  _applyFilters();
                                },
                              ),
                            ),
                          ],
                          if (_datePreset == 'custom_range') ...[
                            const SizedBox(height: 16),
                            Row(
                              children: [
                                Expanded(
                                  child: _buildDatePickerButton(
                                    label: 'From Date',
                                    value: _dateFrom != null
                                        ? DateFormat('MMM d, yyyy').format(_dateFrom!)
                                        : 'Start date',
                                    onTap: () => _pickCalendarDate(
                                      dialogContext: sheetCtx,
                                      initialDate: _dateFrom ?? _dateTo ?? DateTime.now(),
                                      onPicked: (picked) {
                                        setState(() {
                                          _dateFrom = picked;
                                          if (_dateTo != null && _dateTo!.isBefore(picked)) {
                                            _dateTo = picked;
                                          }
                                        });
                                        if (sheetCtx.mounted) setModalState(() {});
                                        _applyFilters();
                                      },
                                    ),
                                  ),
                                ),
                                const SizedBox(width: 10),
                                Expanded(
                                  child: _buildDatePickerButton(
                                    label: 'To Date',
                                    value: _dateTo != null
                                        ? DateFormat('MMM d, yyyy').format(_dateTo!)
                                        : 'End date',
                                    onTap: () => _pickCalendarDate(
                                      dialogContext: sheetCtx,
                                      initialDate: _dateTo ?? _dateFrom ?? DateTime.now(),
                                      onPicked: (picked) {
                                        setState(() {
                                          _dateTo = picked;
                                          if (_dateFrom != null && picked.isBefore(_dateFrom!)) {
                                            _dateFrom = picked;
                                          }
                                        });
                                        if (sheetCtx.mounted) setModalState(() {});
                                        _applyFilters();
                                      },
                                    ),
                                  ),
                                ),
                              ],
                            ),
                            const SizedBox(height: 8),
                            Align(
                              alignment: Alignment.centerRight,
                              child: TextButton.icon(
                                onPressed: () => _pickDateRange(
                                  dialogContext: sheetCtx,
                                  onPicked: (start, end) {
                                    setState(() {
                                      _dateFrom = start;
                                      _dateTo = end;
                                    });
                                    if (sheetCtx.mounted) setModalState(() {});
                                    _applyFilters();
                                  },
                                ),
                                icon: const Icon(Icons.date_range_rounded,
                                    size: 16, color: Color(0xFF881337)),
                                label: Text(
                                  'Pick Full Date Range',
                                  style: GoogleFonts.inter(
                                    fontSize: 12,
                                    fontWeight: FontWeight.w700,
                                    color: const Color(0xFF881337),
                                  ),
                                ),
                              ),
                            ),
                          ],
                          const SizedBox(height: 20),
                          SizedBox(
                            width: double.infinity,
                            child: ElevatedButton(
                              onPressed: () => Navigator.pop(sheetCtx),
                              style: ElevatedButton.styleFrom(
                                backgroundColor: const Color(0xFF881337),
                                padding: const EdgeInsets.symmetric(vertical: 14),
                                shape: RoundedRectangleBorder(
                                  borderRadius: BorderRadius.circular(12),
                                ),
                              ),
                              child: Text(
                                'Show ${_filteredCustomers.length} Customers',
                                style: GoogleFonts.inter(
                                  color: Colors.white,
                                  fontWeight: FontWeight.bold,
                                  fontSize: 14,
                                ),
                              ),
                            ),
                          ),
                        ],
                      ),
                    ),
                  ),
                ),
              ),
            );
          },
        );
      },
    ).whenComplete(() {
      if (mounted) _applyFilters();
    });
  }

  Widget _buildDatePickerButton({
    required String label,
    required String value,
    required VoidCallback onTap,
  }) {
    return InkWell(
      onTap: onTap,
      borderRadius: BorderRadius.circular(12),
      child: Container(
        padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 10),
        decoration: BoxDecoration(
          color: const Color(0xFFFFF1F2),
          borderRadius: BorderRadius.circular(12),
          border: Border.all(color: const Color(0xFFFECDD3)),
        ),
        child: Row(
          children: [
            const Icon(Icons.event_rounded, size: 18, color: Color(0xFF881337)),
            const SizedBox(width: 8),
            Expanded(
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(
                    label,
                    style: GoogleFonts.inter(
                      fontSize: 10,
                      fontWeight: FontWeight.w600,
                      color: const Color(0xFF991B1B),
                    ),
                  ),
                  const SizedBox(height: 2),
                  Text(
                    value,
                    maxLines: 1,
                    overflow: TextOverflow.ellipsis,
                    style: GoogleFonts.inter(
                      fontSize: 12.5,
                      fontWeight: FontWeight.w700,
                      color: const Color(0xFF0F172A),
                    ),
                  ),
                ],
              ),
            ),
            const Icon(Icons.edit_calendar_rounded, size: 16, color: Color(0xFF881337)),
          ],
        ),
      ),
    );
  }

  void _showSortBottomSheet() {
    _unfocusSearch();
    final sortOptions = [
      {
        'key': 'newest',
        'title': 'Newest Registered (Default)',
        'subtitle': 'Recently registered customers at the top',
        'icon': Icons.fiber_new_rounded,
      },
      {
        'key': 'recent_order',
        'title': 'Recently Ordered',
        'subtitle': 'Customers with the latest orders first',
        'icon': Icons.access_time_rounded,
      },
      {
        'key': 'most_orders',
        'title': 'Most Orders (Popular)',
        'subtitle': 'Highest order frequency customers first',
        'icon': Icons.local_fire_department_rounded,
      },
      {
        'key': 'highest_spent',
        'title': 'Highest Spender (Revenue)',
        'subtitle': 'Customers who spent the most money',
        'icon': Icons.payments_rounded,
      },
      {
        'key': 'oldest',
        'title': 'Oldest Registered',
        'subtitle': 'Earliest registered customers first',
        'icon': Icons.history_rounded,
      },
      {
        'key': 'name',
        'title': 'Name (A to Z)',
        'subtitle': 'Sort customers alphabetically by name',
        'icon': Icons.sort_by_alpha_rounded,
      },
    ];

    showModalBottomSheet(
      context: context,
      isScrollControlled: true,
      backgroundColor: Colors.transparent,
      builder: (sheetCtx) {
        final maxHeight = MediaQuery.sizeOf(sheetCtx).height * 0.85;
        return Center(
          widthFactor: 1.0,
          heightFactor: 1.0,
          child: ConstrainedBox(
            constraints: BoxConstraints(maxWidth: 600, maxHeight: maxHeight),
            child: Container(
              width: double.infinity,
              decoration: const BoxDecoration(
                color: Colors.white,
                borderRadius: BorderRadius.vertical(top: Radius.circular(24)),
              ),
              child: SafeArea(
                top: false,
                child: SingleChildScrollView(
                  padding: const EdgeInsets.symmetric(horizontal: 20, vertical: 20),
                  child: Column(
                    mainAxisSize: MainAxisSize.min,
                    crossAxisAlignment: CrossAxisAlignment.start,
                    children: [
                      Center(
                        child: Container(
                          width: 40,
                          height: 4,
                          margin: const EdgeInsets.only(bottom: 16),
                          decoration: BoxDecoration(
                            color: Colors.grey.shade300,
                            borderRadius: BorderRadius.circular(2),
                          ),
                        ),
                      ),
                      Row(
                        mainAxisAlignment: MainAxisAlignment.spaceBetween,
                        children: [
                          Row(
                            children: [
                              Container(
                                padding: const EdgeInsets.all(8),
                                decoration: BoxDecoration(
                                  color: const Color(0xFFFFF1F2),
                                  borderRadius: BorderRadius.circular(10),
                                ),
                                child: const Icon(
                                  Icons.swap_vert_rounded,
                                  color: Color(0xFF881337),
                                  size: 20,
                                ),
                              ),
                              const SizedBox(width: 10),
                              Text(
                                'Sort Customers',
                                style: GoogleFonts.outfit(
                                  fontSize: 18,
                                  fontWeight: FontWeight.bold,
                                  color: const Color(0xFF0F172A),
                                ),
                              ),
                            ],
                          ),
                          IconButton(
                            icon: const Icon(Icons.close_rounded, size: 20),
                            onPressed: () => Navigator.pop(sheetCtx),
                          ),
                        ],
                      ),
                      const SizedBox(height: 12),
                      ...sortOptions.map((opt) {
                        final isSelected = _selectedSort == opt['key'];
                        return Container(
                          margin: const EdgeInsets.only(bottom: 8),
                          decoration: BoxDecoration(
                            color: isSelected ? const Color(0xFFFFF1F2) : Colors.white,
                            borderRadius: BorderRadius.circular(12),
                            border: Border.all(
                              color: isSelected ? const Color(0xFF881337) : const Color(0xFFE2E8F0),
                              width: isSelected ? 1.5 : 1,
                            ),
                          ),
                          child: ListTile(
                            dense: true,
                            contentPadding: const EdgeInsets.symmetric(horizontal: 14, vertical: 4),
                            leading: Container(
                              width: 36,
                              height: 36,
                              decoration: BoxDecoration(
                                color: isSelected ? const Color(0xFF881337) : const Color(0xFFF1F5F9),
                                borderRadius: BorderRadius.circular(10),
                              ),
                              child: Icon(
                                opt['icon'] as IconData,
                                color: isSelected ? Colors.white : const Color(0xFF475569),
                                size: 18,
                              ),
                            ),
                            title: Text(
                              opt['title'] as String,
                              style: GoogleFonts.inter(
                                fontSize: 13.5,
                                fontWeight: isSelected ? FontWeight.w700 : FontWeight.w600,
                                color: isSelected ? const Color(0xFF881337) : const Color(0xFF0F172A),
                              ),
                            ),
                            subtitle: Text(
                              opt['subtitle'] as String,
                              style: GoogleFonts.inter(
                                fontSize: 11.5,
                                color: const Color(0xFF64748B),
                              ),
                            ),
                            trailing: isSelected
                                ? const Icon(Icons.check_circle_rounded,
                                    color: Color(0xFF881337), size: 20)
                                : null,
                            onTap: () {
                              setState(() {
                                _selectedSort = opt['key'] as String;
                              });
                              _applyFilters();
                              Navigator.pop(sheetCtx);
                            },
                          ),
                        );
                      }),
                    ],
                  ),
                ),
              ),
            ),
          ),
        );
      },
    ).whenComplete(() {
      if (mounted) _applyFilters();
    });
  }

  void _showFilterBottomSheet() {
    _unfocusSearch();
    showModalBottomSheet(
      context: context,
      isScrollControlled: true,
      backgroundColor: Colors.transparent,
      builder: (sheetCtx) {
        return StatefulBuilder(
          builder: (sheetCtx, setModalState) {
            final maxHeight = MediaQuery.sizeOf(sheetCtx).height * 0.88;
            final activeCount = _activeFiltersCount;

            return Center(
              widthFactor: 1.0,
              heightFactor: 1.0,
              child: ConstrainedBox(
                constraints: BoxConstraints(maxWidth: 600, maxHeight: maxHeight),
                child: Container(
                  width: double.infinity,
                  padding: EdgeInsets.only(bottom: MediaQuery.of(sheetCtx).viewInsets.bottom),
                  decoration: const BoxDecoration(
                    color: Colors.white,
                    borderRadius: BorderRadius.vertical(top: Radius.circular(24)),
                  ),
                  child: SafeArea(
                    top: false,
                    child: Column(
                      mainAxisSize: MainAxisSize.min,
                      children: [
                        Padding(
                          padding: const EdgeInsets.fromLTRB(24, 14, 16, 8),
                          child: Column(
                            children: [
                              Container(
                                width: 40,
                                height: 4,
                                margin: const EdgeInsets.only(bottom: 12),
                                decoration: BoxDecoration(
                                  color: Colors.grey.shade300,
                                  borderRadius: BorderRadius.circular(2),
                                ),
                              ),
                              Row(
                                mainAxisAlignment: MainAxisAlignment.spaceBetween,
                                children: [
                                  Text(
                                    'Filter & Intelligence',
                                    style: GoogleFonts.outfit(
                                      fontSize: 20,
                                      fontWeight: FontWeight.bold,
                                      color: const Color(0xFF0F172A),
                                    ),
                                  ),
                                  Row(
                                    mainAxisSize: MainAxisSize.min,
                                    children: [
                                      if (activeCount > 0)
                                        TextButton.icon(
                                          onPressed: () {
                                            _resetAllFilters();
                                            setModalState(() {});
                                          },
                                          icon: const Icon(
                                            Icons.refresh_rounded,
                                            size: 16,
                                            color: Color(0xFFDC2626),
                                          ),
                                          label: Text(
                                            'Reset ($activeCount)',
                                            style: GoogleFonts.inter(
                                              color: const Color(0xFFDC2626),
                                              fontSize: 13,
                                              fontWeight: FontWeight.w700,
                                            ),
                                          ),
                                        ),
                                      IconButton(
                                        icon: const Icon(Icons.close_rounded),
                                        onPressed: () => Navigator.pop(sheetCtx),
                                      ),
                                    ],
                                  ),
                                ],
                              ),
                            ],
                          ),
                        ),
                        const Divider(height: 1, color: Color(0xFFF1F5F9)),
                        Flexible(
                          child: SingleChildScrollView(
                            padding: const EdgeInsets.fromLTRB(24, 16, 24, 24),
                            child: Column(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                _buildSheetSectionTitle('REGISTERED DATE'),
                                const SizedBox(height: 10),
                                Wrap(
                                  spacing: 8,
                                  runSpacing: 8,
                                  children: [
                                    {'key': 'all', 'label': 'All Time'},
                                    {'key': 'today', 'label': 'Today'},
                                    {'key': 'yesterday', 'label': 'Yesterday'},
                                    {'key': 'last_7_days', 'label': 'Last 7 Days'},
                                    {'key': 'last_30_days', 'label': 'Last 30 Days'},
                                    {'key': 'this_month', 'label': 'This Month'},
                                    {'key': 'specific_date', 'label': 'Specific Date'},
                                    {'key': 'custom_range', 'label': 'Custom Range'},
                                  ].map((opt) {
                                    final key = opt['key']!;
                                    final selected = _datePreset == key;
                                    final bool canReselect =
                                        key == 'specific_date' || key == 'custom_range';
                                    return _buildFilterChoiceChip(
                                      label: opt['label']!,
                                      selected: selected,
                                      allowReselect: canReselect,
                                      onSelected: () async {
                                        setState(() {
                                          _datePreset = key;
                                          if (key != 'specific_date') _specificDate = null;
                                          if (key != 'custom_range') {
                                            _dateFrom = null;
                                            _dateTo = null;
                                          }
                                          if (key == 'specific_date' && _specificDate == null) {
                                            _specificDate = _dayOnly(DateTime.now());
                                          }
                                        });
                                        setModalState(() {});
                                        _applyFilters();

                                        if (key == 'specific_date') {
                                          await _pickCalendarDate(
                                            dialogContext: sheetCtx,
                                            initialDate: _specificDate ?? DateTime.now(),
                                            onPicked: (picked) {
                                              setState(() => _specificDate = picked);
                                              if (sheetCtx.mounted) setModalState(() {});
                                              _applyFilters();
                                            },
                                          );
                                        } else if (key == 'custom_range') {
                                          await _pickDateRange(
                                            dialogContext: sheetCtx,
                                            onPicked: (start, end) {
                                              setState(() {
                                                _dateFrom = start;
                                                _dateTo = end;
                                              });
                                              if (sheetCtx.mounted) setModalState(() {});
                                              _applyFilters();
                                            },
                                          );
                                        }
                                      },
                                    );
                                  }).toList(),
                                ),
                                if (_datePreset == 'specific_date') ...[
                                  const SizedBox(height: 12),
                                  _buildDatePickerButton(
                                    label: 'Selected Day',
                                    value: _specificDate != null
                                        ? DateFormat('EEE, MMM d, yyyy').format(_specificDate!)
                                        : 'Tap to pick date',
                                    onTap: () => _pickCalendarDate(
                                      dialogContext: sheetCtx,
                                      initialDate: _specificDate ?? DateTime.now(),
                                      onPicked: (picked) {
                                        setState(() => _specificDate = picked);
                                        if (sheetCtx.mounted) setModalState(() {});
                                        _applyFilters();
                                      },
                                    ),
                                  ),
                                ],
                                if (_datePreset == 'custom_range') ...[
                                  const SizedBox(height: 12),
                                  Row(
                                    children: [
                                      Expanded(
                                        child: _buildDatePickerButton(
                                          label: 'From',
                                          value: _dateFrom != null
                                              ? DateFormat('MMM d, yyyy').format(_dateFrom!)
                                              : 'Start date',
                                          onTap: () => _pickCalendarDate(
                                            dialogContext: sheetCtx,
                                            initialDate: _dateFrom ?? _dateTo ?? DateTime.now(),
                                            onPicked: (picked) {
                                              setState(() {
                                                _dateFrom = picked;
                                                if (_dateTo != null && _dateTo!.isBefore(picked)) {
                                                  _dateTo = picked;
                                                }
                                              });
                                              if (sheetCtx.mounted) setModalState(() {});
                                              _applyFilters();
                                            },
                                          ),
                                        ),
                                      ),
                                      const SizedBox(width: 8),
                                      Expanded(
                                        child: _buildDatePickerButton(
                                          label: 'To',
                                          value: _dateTo != null
                                              ? DateFormat('MMM d, yyyy').format(_dateTo!)
                                              : 'End date',
                                          onTap: () => _pickCalendarDate(
                                            dialogContext: sheetCtx,
                                            initialDate: _dateTo ?? _dateFrom ?? DateTime.now(),
                                            onPicked: (picked) {
                                              setState(() {
                                                _dateTo = picked;
                                                if (_dateFrom != null && picked.isBefore(_dateFrom!)) {
                                                  _dateFrom = picked;
                                                }
                                              });
                                              if (sheetCtx.mounted) setModalState(() {});
                                              _applyFilters();
                                            },
                                          ),
                                        ),
                                      ),
                                    ],
                                  ),
                                  const SizedBox(height: 6),
                                  Align(
                                    alignment: Alignment.centerRight,
                                    child: TextButton.icon(
                                      onPressed: () => _pickDateRange(
                                        dialogContext: sheetCtx,
                                        onPicked: (start, end) {
                                          setState(() {
                                            _dateFrom = start;
                                            _dateTo = end;
                                          });
                                          if (sheetCtx.mounted) setModalState(() {});
                                          _applyFilters();
                                        },
                                      ),
                                      icon: const Icon(Icons.date_range_rounded,
                                          size: 16, color: Color(0xFF881337)),
                                      label: Text(
                                        'Pick Full Date Range',
                                        style: GoogleFonts.inter(
                                          fontSize: 12,
                                          fontWeight: FontWeight.w700,
                                          color: const Color(0xFF881337),
                                        ),
                                      ),
                                    ),
                                  ),
                                ],

                                const SizedBox(height: 20),
                                _buildSheetSectionTitle('PLATFORM / DEVICE'),
                                const SizedBox(height: 10),
                                Wrap(
                                  spacing: 8,
                                  runSpacing: 8,
                                  children: [
                                    {'key': 'all', 'label': 'All Platforms'},
                                    {'key': 'web', 'label': 'Website'},
                                    {'key': 'app', 'label': 'Mobile App (All)'},
                                    {'key': 'android', 'label': 'Android App'},
                                    {'key': 'ios', 'label': 'iOS App'},
                                    {'key': 'pos', 'label': 'POS'},
                                    {'key': 'admin', 'label': 'Admin CRM'},
                                  ]
                                      .map((opt) => _buildFilterChoiceChip(
                                            label: opt['label']!,
                                            selected: _selectedPlatform == opt['key'],
                                            onSelected: () {
                                              setState(() => _selectedPlatform = opt['key']!);
                                              setModalState(() {});
                                              _applyFilters();
                                            },
                                          ))
                                      .toList(),
                                ),

                                const SizedBox(height: 20),
                                _buildSheetSectionTitle('SIGNUP METHOD'),
                                const SizedBox(height: 10),
                                Wrap(
                                  spacing: 8,
                                  runSpacing: 8,
                                  children: [
                                    {'key': 'all', 'label': 'All Methods'},
                                    {'key': 'manual', 'label': 'Manual Signup'},
                                    {'key': 'guest_checkout', 'label': 'Guest Checkout (Auto)'},
                                    {'key': 'social', 'label': 'All Social Logins'},
                                    {'key': 'google', 'label': 'Google'},
                                    {'key': 'apple', 'label': 'Apple'},
                                    {'key': 'facebook', 'label': 'Facebook'},
                                    {'key': 'admin', 'label': 'Added by Admin'},
                                  ]
                                      .map((opt) => _buildFilterChoiceChip(
                                            label: opt['label']!,
                                            selected: _selectedSource == opt['key'],
                                            onSelected: () {
                                              setState(() => _selectedSource = opt['key']!);
                                              setModalState(() {});
                                              _applyFilters();
                                            },
                                          ))
                                      .toList(),
                                ),

                                const SizedBox(height: 20),
                                _buildSheetSectionTitle('SORT BY'),
                                const SizedBox(height: 10),
                                Wrap(
                                  spacing: 8,
                                  runSpacing: 8,
                                  children: [
                                    {'key': 'newest', 'label': 'Newest Registered'},
                                    {'key': 'recent_order', 'label': 'Recent Order'},
                                    {'key': 'most_orders', 'label': 'Most Orders'},
                                    {'key': 'highest_spent', 'label': 'Highest Spent'},
                                    {'key': 'oldest', 'label': 'Oldest Registered'},
                                    {'key': 'name', 'label': 'A to Z'},
                                  ]
                                      .map((opt) => _buildFilterChoiceChip(
                                            label: opt['label']!,
                                            selected: _selectedSort == opt['key'],
                                            onSelected: () {
                                              setState(() => _selectedSort = opt['key']!);
                                              setModalState(() {});
                                              _applyFilters();
                                            },
                                          ))
                                      .toList(),
                                ),

                                const SizedBox(height: 20),
                                _buildSheetSectionTitle('GROUP'),
                                const SizedBox(height: 10),
                                Wrap(
                                  spacing: 8,
                                  runSpacing: 8,
                                  children: [
                                    'All',
                                    'General',
                                    'VIP',
                                    'Corporate',
                                    'Family',
                                    'Friends',
                                    'Guest',
                                    'Others'
                                  ]
                                      .map((group) => _buildFilterChoiceChip(
                                            label: group,
                                            selected: _selectedGroup == group,
                                            onSelected: () {
                                              setState(() => _selectedGroup = group);
                                              setModalState(() {});
                                              _applyFilters();
                                            },
                                          ))
                                      .toList(),
                                ),

                                const SizedBox(height: 20),
                                _buildSheetSectionTitle('LOYALTY TIER'),
                                const SizedBox(height: 10),
                                Wrap(
                                  spacing: 8,
                                  runSpacing: 8,
                                  children: ['All', 'Bronze', 'Silver', 'Gold', 'Platinum']
                                      .map((tier) => _buildFilterChoiceChip(
                                            label: tier,
                                            selected: _selectedTier == tier,
                                            onSelected: () {
                                              setState(() => _selectedTier = tier);
                                              setModalState(() {});
                                              _applyFilters();
                                            },
                                          ))
                                      .toList(),
                                ),

                                const SizedBox(height: 20),
                                _buildSheetSectionTitle('STATUS'),
                                const SizedBox(height: 10),
                                Wrap(
                                  spacing: 8,
                                  runSpacing: 8,
                                  children: ['All', 'Active', 'Inactive']
                                      .map((status) => _buildFilterChoiceChip(
                                            label: status,
                                            selected: _selectedStatus == status,
                                            onSelected: () {
                                              setState(() => _selectedStatus = status);
                                              setModalState(() {});
                                              _applyFilters();
                                            },
                                          ))
                                      .toList(),
                                ),
                              ],
                            ),
                          ),
                        ),
                        Container(
                          padding: const EdgeInsets.fromLTRB(24, 12, 24, 16),
                          decoration: const BoxDecoration(
                            color: Colors.white,
                            border: Border(top: BorderSide(color: Color(0xFFF1F5F9))),
                          ),
                          child: SizedBox(
                            width: double.infinity,
                            child: ElevatedButton(
                              onPressed: () => Navigator.pop(sheetCtx),
                              style: ElevatedButton.styleFrom(
                                backgroundColor: const Color(0xFF881337),
                                padding: const EdgeInsets.symmetric(vertical: 14),
                                shape: RoundedRectangleBorder(
                                  borderRadius: BorderRadius.circular(12),
                                ),
                              ),
                              child: Text(
                                'Apply Filters (${_filteredCustomers.length} matching)',
                                style: GoogleFonts.inter(
                                  color: Colors.white,
                                  fontWeight: FontWeight.bold,
                                  fontSize: 14.5,
                                ),
                              ),
                            ),
                          ),
                        ),
                      ],
                    ),
                  ),
                ),
              ),
            );
          },
        );
      },
    ).whenComplete(() {
      if (mounted) _applyFilters();
    });
  }

  Widget _buildSheetSectionTitle(String title) {
    return Text(
      title,
      style: GoogleFonts.inter(
        fontSize: 11,
        fontWeight: FontWeight.bold,
        color: const Color(0xFF94A3B8),
        letterSpacing: 1,
      ),
    );
  }

  Widget _buildFilterChoiceChip({
    required String label,
    required bool selected,
    required VoidCallback onSelected,
    bool allowReselect = false,
  }) {
    return ChoiceChip(
      label: Text(label),
      selected: selected,
      onSelected: (val) {
        if (val || allowReselect) onSelected();
      },
      selectedColor: const Color(0xFF881337),
      labelStyle: GoogleFonts.inter(
        color: selected ? Colors.white : const Color(0xFF475569),
        fontWeight: selected ? FontWeight.w600 : FontWeight.w500,
        fontSize: 12.5,
      ),
      backgroundColor: const Color(0xFFF8FAFC),
      side: BorderSide(color: selected ? Colors.transparent : Colors.grey.shade200),
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(20)),
    );
  }

  @override
  Widget build(BuildContext context) {
    final auth = context.read<AuthProvider>();
    final restaurantId = _resolveRestaurantId(auth);

    return Scaffold(
      backgroundColor: const Color(0xFFFAFAFA),
      appBar: AppBar(
        backgroundColor: Colors.white,
        elevation: 0,
        scrolledUnderElevation: 0,
        centerTitle: false,
        leading: IconButton(
          icon: const Icon(Icons.arrow_back_ios_new_rounded, size: 20, color: Color(0xFF0F172A)),
          onPressed: () {
            if (context.canPop()) {
              context.pop();
            } else {
              context.go('/');
            }
          },
        ),
        title: Text(
          'Customers & CRM',
          style: GoogleFonts.inter(
            color: const Color(0xFF0F172A),
            fontWeight: FontWeight.w700,
            fontSize: 20,
            letterSpacing: -0.4,
          ),
        ),
        actions: [
          IconButton(
            icon: const Icon(Icons.search_rounded, color: Color(0xFF0F172A), size: 24),
            onPressed: () {
              FocusScope.of(context).requestFocus(_searchFocusNode);
            },
          ),
          PopupMenuButton<String>(
            icon: const Icon(Icons.more_vert_rounded, color: Color(0xFF0F172A), size: 24),
            shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
            onSelected: (val) {
              if (val == 'export') {
                _exportToCsv();
              } else if (val == 'add') {
                CrmModals.showAddEditCustomerModal(context, restaurantId, _fetchCustomers);
              } else if (val == 'refresh') {
                _fetchCustomers();
              }
            },
            itemBuilder: (ctx) => [
              const PopupMenuItem(value: 'add', child: Text('Add New Customer')),
              const PopupMenuItem(value: 'export', child: Text('Export Customers CSV')),
              const PopupMenuItem(value: 'refresh', child: Text('Refresh Data')),
            ],
          ),
        ],
      ),
      body: SafeArea(
        child: GestureDetector(
          onTap: _unfocusSearch,
          child: LayoutBuilder(
            builder: (context, constraints) {
              final maxWidth = constraints.maxWidth;
              return Stack(
                children: [
                  Column(
                    children: [
                      Expanded(
                        child: RefreshIndicator(
                          onRefresh: _fetchCustomers,
                          color: const Color(0xFF881337),
                          child: SingleChildScrollView(
                            physics: const AlwaysScrollableScrollPhysics(
                              parent: BouncingScrollPhysics(),
                            ),
                            child: Column(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                Padding(
                                  padding: const EdgeInsets.only(
                                    left: 16,
                                    right: 16,
                                    top: 4,
                                    bottom: 12,
                                  ),
                                  child: Text(
                                    'Track signups, platforms, locations, promos, and 360° customer intelligence.',
                                    style: GoogleFonts.inter(
                                      fontSize: 12.5,
                                      color: const Color(0xFF64748B),
                                      fontWeight: FontWeight.w400,
                                    ),
                                  ),
                                ),

                                // Top 4 Stat Cards (Responsive: 4-col grid on wide tablets, horizontal scroll on mobile)
                                _buildStatCardsCarousel(maxWidth),

                                const SizedBox(height: 12),

                                // Live Acquisition & Platform Breakdown Quick Filters
                                _buildAcquisitionBreakdownStrip(maxWidth),

                                const SizedBox(height: 14),

                                // Search + Date + Sort + Filter Toolbar
                                _buildSearchAndFilterRow(),

                                // Conditional Specific/Range Date Picker Bar + Active Filter Pills
                                _buildActiveFiltersAndDateStrip(),

                                const SizedBox(height: 12),

                                // Segment filter pills
                                _buildSegmentPillsRow(),

                                const SizedBox(height: 14),

                                // Customer cards (Responsive 1 / 2 / 3 columns)
                                if (_isLoading)
                                  const Padding(
                                    padding: EdgeInsets.symmetric(vertical: 60),
                                    child: Center(
                                      child: CircularProgressIndicator(color: Color(0xFF881337)),
                                    ),
                                  )
                                else if (_filteredCustomers.isEmpty)
                                  Padding(
                                    padding: const EdgeInsets.symmetric(
                                      vertical: 56,
                                      horizontal: 24,
                                    ),
                                    child: Center(
                                      child: Column(
                                        mainAxisSize: MainAxisSize.min,
                                        children: [
                                          Icon(
                                            Icons.people_outline_rounded,
                                            size: 48,
                                            color: Colors.grey.shade400,
                                          ),
                                          const SizedBox(height: 12),
                                          Text(
                                            'No customers match your filters',
                                            style: GoogleFonts.inter(
                                              fontSize: 16,
                                              fontWeight: FontWeight.w600,
                                              color: const Color(0xFF334155),
                                            ),
                                          ),
                                          const SizedBox(height: 4),
                                          Text(
                                            'Try adjusting search keywords, date range, or platform filters.',
                                            textAlign: TextAlign.center,
                                            style: GoogleFonts.inter(
                                              fontSize: 13,
                                              color: Colors.grey.shade500,
                                            ),
                                          ),
                                          if (_activeFiltersCount > 0) ...[
                                            const SizedBox(height: 14),
                                            OutlinedButton.icon(
                                              onPressed: _resetAllFilters,
                                              icon: const Icon(
                                                Icons.refresh_rounded,
                                                size: 16,
                                                color: Color(0xFF881337),
                                              ),
                                              label: Text(
                                                'Reset All Filters',
                                                style: GoogleFonts.inter(
                                                  color: const Color(0xFF881337),
                                                  fontWeight: FontWeight.w600,
                                                  fontSize: 13,
                                                ),
                                              ),
                                              style: OutlinedButton.styleFrom(
                                                side: const BorderSide(color: Color(0xFFFECDD3)),
                                                backgroundColor: const Color(0xFFFFF1F2),
                                                shape: RoundedRectangleBorder(
                                                  borderRadius: BorderRadius.circular(10),
                                                ),
                                              ),
                                            ),
                                          ],
                                        ],
                                      ),
                                    ),
                                  )
                                else
                                  _buildResponsiveCustomerGrid(maxWidth, restaurantId),
                              ],
                            ),
                          ),
                        ),
                      ),
                      _buildBottomBar(restaurantId),
                    ],
                  ),
                  if (_selectedCustomerIds.isNotEmpty) _buildFloatingBulkBar(restaurantId),
                ],
              );
            },
          ),
        ),
      ),
    );
  }

  // ---------------------------------------------------------------------------
  // Top 4 Stat Cards (Responsive: 4 columns on tablet+, scroll on mobile)
  // ---------------------------------------------------------------------------
  Widget _buildStatCardsCarousel(double maxWidth) {
    final double totalSpent =
        (_stats['totalSpent'] is num) ? (_stats['totalSpent'] as num).toDouble() : 0.0;
    final totalSpentFormatted =
        totalSpent >= 1000 ? totalSpent.toStringAsFixed(0) : totalSpent.toStringAsFixed(2);

    final cards = [
      _buildStatCard(
        bgColor: const Color(0xFFFFF1F2),
        borderColor: const Color(0xFFFEE2E2),
        iconBg: const Color(0xFFFFE4E6),
        icon: Icons.groups_rounded,
        iconColor: const Color(0xFFBE123C),
        title: 'Total Customers',
        value: '${_stats['totalCustomers'] ?? 0}',
        trendText: '${_stats['customerGrowth'] ?? '0%'}',
        chartColor: const Color(0xFFFDA4AF),
        barHeights: const [7, 12, 17, 24],
        expandToFill: maxWidth >= 720,
      ),
      _buildStatCard(
        bgColor: const Color(0xFFF0FDF4),
        borderColor: const Color(0xFFDCFCE7),
        iconBg: const Color(0xFFDCFCE7),
        icon: Icons.person_add_alt_1_rounded,
        iconColor: const Color(0xFF16A34A),
        title: 'New This Month',
        value: '${_stats['newCustomers'] ?? 0}',
        trendText: '${_stats['newCustomerGrowth'] ?? 'This Month'}',
        chartColor: const Color(0xFF86EFAC),
        barHeights: const [6, 11, 16, 22],
        expandToFill: maxWidth >= 720,
      ),
      _buildStatCard(
        bgColor: const Color(0xFFF0F9FF),
        borderColor: const Color(0xFFE0F2FE),
        iconBg: const Color(0xFFE0F2FE),
        icon: Icons.shopping_bag_outlined,
        iconColor: const Color(0xFF0284C7),
        title: 'Total Orders',
        value: '${_stats['totalOrders'] ?? 0}',
        trendText: '${_stats['orderGrowth'] ?? 'All Time'}',
        chartColor: const Color(0xFF7DD3FC),
        barHeights: const [8, 13, 17, 24],
        expandToFill: maxWidth >= 720,
      ),
      _buildStatCard(
        bgColor: const Color(0xFFFAF5FF),
        borderColor: const Color(0xFFF3E8FF),
        iconBg: const Color(0xFFF3E8FF),
        icon: Icons.attach_money_rounded,
        iconColor: const Color(0xFF9333EA),
        title: 'Total Spent',
        value: '\$$totalSpentFormatted',
        trendText: '${_stats['spentGrowth'] ?? 'Lifetime'}',
        chartColor: const Color(0xFFD8B4FE),
        barHeights: const [7, 12, 18, 25],
        expandToFill: maxWidth >= 720,
      ),
    ];

    if (maxWidth >= 720) {
      return Padding(
        padding: const EdgeInsets.symmetric(horizontal: 16),
        child: Row(
          children: [
            for (int i = 0; i < cards.length; i++) ...[
              Expanded(child: cards[i]),
              if (i < cards.length - 1) const SizedBox(width: 10),
            ],
          ],
        ),
      );
    }

    return SingleChildScrollView(
      scrollDirection: Axis.horizontal,
      physics: const BouncingScrollPhysics(),
      padding: const EdgeInsets.symmetric(horizontal: 16),
      child: Row(
        children: [
          for (int i = 0; i < cards.length; i++) ...[
            cards[i],
            if (i < cards.length - 1) const SizedBox(width: 10),
          ],
        ],
      ),
    );
  }

  Widget _buildStatCard({
    required Color bgColor,
    required Color borderColor,
    required Color iconBg,
    required IconData icon,
    required Color iconColor,
    required String title,
    required String value,
    required String trendText,
    required Color chartColor,
    required List<double> barHeights,
    bool expandToFill = false,
  }) {
    return Container(
      width: expandToFill ? null : 140,
      padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 12),
      decoration: BoxDecoration(
        color: bgColor,
        borderRadius: BorderRadius.circular(16),
        border: Border.all(color: borderColor, width: 1.2),
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          Container(
            width: 34,
            height: 34,
            decoration: BoxDecoration(
              color: iconBg,
              borderRadius: BorderRadius.circular(10),
            ),
            child: Icon(icon, color: iconColor, size: 19),
          ),
          const SizedBox(height: 10),
          Text(
            title,
            maxLines: 1,
            overflow: TextOverflow.ellipsis,
            style: GoogleFonts.inter(
              fontSize: 11.5,
              fontWeight: FontWeight.w500,
              color: const Color(0xFF475569),
            ),
          ),
          const SizedBox(height: 2),
          Text(
            value,
            maxLines: 1,
            overflow: TextOverflow.ellipsis,
            style: GoogleFonts.inter(
              fontSize: 21,
              fontWeight: FontWeight.w800,
              color: const Color(0xFF0F172A),
              letterSpacing: -0.5,
            ),
          ),
          const SizedBox(height: 6),
          Row(
            crossAxisAlignment: CrossAxisAlignment.end,
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Expanded(
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      trendText,
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis,
                      style: GoogleFonts.inter(
                        fontSize: 10.5,
                        fontWeight: FontWeight.w700,
                        color: const Color(0xFF16A34A),
                      ),
                    ),
                    Text(
                      'overview',
                      maxLines: 1,
                      overflow: TextOverflow.ellipsis,
                      style: GoogleFonts.inter(
                        fontSize: 9,
                        color: const Color(0xFF94A3B8),
                      ),
                    ),
                  ],
                ),
              ),
              Row(
                crossAxisAlignment: CrossAxisAlignment.end,
                children: barHeights.map((h) {
                  return Container(
                    width: 3.5,
                    height: h,
                    margin: const EdgeInsets.only(left: 2),
                    decoration: BoxDecoration(
                      color: chartColor,
                      borderRadius: BorderRadius.circular(1.5),
                    ),
                  );
                }).toList(),
              ),
            ],
          ),
        ],
      ),
    );
  }

  // ---------------------------------------------------------------------------
  // Live Platform & Signup Breakdown Quick Filters
  // ---------------------------------------------------------------------------
  Widget _buildAcquisitionBreakdownStrip(double maxWidth) {
    final today = _dayOnly(DateTime.now());
    int todayCount = 0;
    int appCount = 0;
    int webCount = 0;
    int manualCount = 0;
    int guestCount = 0;
    int socialCount = 0;
    int adminCount = 0;

    for (final c in _allCustomers) {
      final reg = c.effectiveRegisteredAt;
      if (reg != null && _dayOnly(reg) == today) todayCount++;
      if (c.matchesPlatformFilter('app')) appCount++;
      if (c.matchesPlatformFilter('web')) webCount++;
      if (c.registrationSource == 'manual') {
        manualCount++;
      } else if (c.registrationSource == 'guest_checkout') {
        guestCount++;
      } else if (c.matchesSourceFilter('social')) {
        socialCount++;
      } else if (c.registrationSource == 'admin') {
        adminCount++;
      }
    }

    final chips = [
      _buildBreakdownChip(
        icon: Icons.today_rounded,
        label: 'Today',
        count: todayCount,
        isSelected: _datePreset == 'today',
        activeColor: const Color(0xFF881337),
        onTap: () {
          setState(() {
            _datePreset = _datePreset == 'today' ? 'all' : 'today';
            _specificDate = null;
            _dateFrom = null;
            _dateTo = null;
          });
          _applyFilters();
        },
      ),
      _buildBreakdownChip(
        icon: Icons.smartphone_rounded,
        label: 'Mobile App',
        count: appCount,
        isSelected: _selectedPlatform == 'app',
        activeColor: const Color(0xFF4F46E5),
        onTap: () {
          setState(() => _selectedPlatform = _selectedPlatform == 'app' ? 'all' : 'app');
          _applyFilters();
        },
      ),
      _buildBreakdownChip(
        icon: Icons.language_rounded,
        label: 'Website',
        count: webCount,
        isSelected: _selectedPlatform == 'web',
        activeColor: const Color(0xFF0284C7),
        onTap: () {
          setState(() => _selectedPlatform = _selectedPlatform == 'web' ? 'all' : 'web');
          _applyFilters();
        },
      ),
      _buildBreakdownChip(
        icon: Icons.person_outline_rounded,
        label: 'Manual Signup',
        count: manualCount,
        isSelected: _selectedSource == 'manual',
        activeColor: const Color(0xFF059669),
        onTap: () {
          setState(() => _selectedSource = _selectedSource == 'manual' ? 'all' : 'manual');
          _applyFilters();
        },
      ),
      _buildBreakdownChip(
        icon: Icons.shopping_bag_outlined,
        label: 'Guest Checkout',
        count: guestCount,
        isSelected: _selectedSource == 'guest_checkout',
        activeColor: const Color(0xFFD97706),
        onTap: () {
          setState(() {
            _selectedSource =
                _selectedSource == 'guest_checkout' ? 'all' : 'guest_checkout';
          });
          _applyFilters();
        },
      ),
      _buildBreakdownChip(
        icon: Icons.share_rounded,
        label: 'Social Login',
        count: socialCount,
        isSelected: _selectedSource == 'social',
        activeColor: const Color(0xFF7C3AED),
        onTap: () {
          setState(() => _selectedSource = _selectedSource == 'social' ? 'all' : 'social');
          _applyFilters();
        },
      ),
      if (adminCount > 0)
        _buildBreakdownChip(
          icon: Icons.admin_panel_settings_outlined,
          label: 'Admin Added',
          count: adminCount,
          isSelected: _selectedSource == 'admin',
          activeColor: const Color(0xFF334155),
          onTap: () {
            setState(() => _selectedSource = _selectedSource == 'admin' ? 'all' : 'admin');
            _applyFilters();
          },
        ),
    ];

    if (maxWidth >= 860) {
      return Padding(
        padding: const EdgeInsets.symmetric(horizontal: 16),
        child: Wrap(spacing: 8, runSpacing: 8, children: chips),
      );
    }

    return SingleChildScrollView(
      scrollDirection: Axis.horizontal,
      physics: const BouncingScrollPhysics(),
      padding: const EdgeInsets.symmetric(horizontal: 16),
      child: Row(
        children: [
          for (int i = 0; i < chips.length; i++) ...[
            chips[i],
            if (i < chips.length - 1) const SizedBox(width: 8),
          ],
        ],
      ),
    );
  }

  Widget _buildBreakdownChip({
    required IconData icon,
    required String label,
    required int count,
    required bool isSelected,
    required Color activeColor,
    required VoidCallback onTap,
  }) {
    return InkWell(
      onTap: onTap,
      borderRadius: BorderRadius.circular(12),
      child: AnimatedContainer(
        duration: const Duration(milliseconds: 180),
        padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 7),
        decoration: BoxDecoration(
          color: isSelected ? activeColor : Colors.white,
          borderRadius: BorderRadius.circular(12),
          border: Border.all(
            color: isSelected ? activeColor : const Color(0xFFE2E8F0),
            width: 1.1,
          ),
          boxShadow: isSelected
              ? [
                  BoxShadow(
                    color: activeColor.withValues(alpha: 0.2),
                    blurRadius: 6,
                    offset: const Offset(0, 2),
                  )
                ]
              : null,
        ),
        child: Row(
          mainAxisSize: MainAxisSize.min,
          children: [
            Icon(
              icon,
              size: 14,
              color: isSelected ? Colors.white : activeColor,
            ),
            const SizedBox(width: 6),
            Text(
              label,
              style: GoogleFonts.inter(
                fontSize: 11.5,
                fontWeight: FontWeight.w600,
                color: isSelected ? Colors.white : const Color(0xFF334155),
              ),
            ),
            const SizedBox(width: 6),
            Container(
              padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 1.5),
              decoration: BoxDecoration(
                color: isSelected
                    ? Colors.white.withValues(alpha: 0.22)
                    : const Color(0xFFF1F5F9),
                borderRadius: BorderRadius.circular(8),
              ),
              child: Text(
                '$count',
                style: GoogleFonts.inter(
                  fontSize: 10.5,
                  fontWeight: FontWeight.w700,
                  color: isSelected ? Colors.white : const Color(0xFF0F172A),
                ),
              ),
            ),
          ],
        ),
      ),
    );
  }

  // ---------------------------------------------------------------------------
  // Search + Date + Sort + Filter Toolbar
  // ---------------------------------------------------------------------------
  Widget _buildSearchAndFilterRow() {
    final bool hasActiveDate = _datePreset != 'all';
    final bool hasActiveSort = _selectedSort != 'newest';
    final int totalActive = _activeFiltersCount;

    return Padding(
      padding: const EdgeInsets.symmetric(horizontal: 16),
      child: Row(
        children: [
          Expanded(
            child: Container(
              height: 46,
              decoration: BoxDecoration(
                color: Colors.white,
                borderRadius: BorderRadius.circular(12),
                border: Border.all(color: const Color(0xFFE2E8F0), width: 1.2),
              ),
              child: Row(
                children: [
                  const SizedBox(width: 12),
                  const Icon(Icons.search_rounded, color: Color(0xFF94A3B8), size: 20),
                  const SizedBox(width: 8),
                  Expanded(
                    child: TextField(
                      controller: _searchController,
                      focusNode: _searchFocusNode,
                      onChanged: (val) {
                        _searchQuery = val;
                        _applyFilters();
                      },
                      style: GoogleFonts.inter(fontSize: 13, color: const Color(0xFF0F172A)),
                      decoration: InputDecoration(
                        isDense: true,
                        hintText: 'Search name, phone, IP, city...',
                        hintStyle: GoogleFonts.inter(
                          fontSize: 12.5,
                          color: const Color(0xFF94A3B8),
                        ),
                        border: InputBorder.none,
                        contentPadding: const EdgeInsets.symmetric(vertical: 12),
                      ),
                    ),
                  ),
                  if (_searchQuery.isNotEmpty)
                    IconButton(
                      icon: const Icon(Icons.close_rounded, size: 18, color: Color(0xFF94A3B8)),
                      onPressed: () {
                        _searchController.clear();
                        _searchQuery = '';
                        _applyFilters();
                      },
                    ),
                ],
              ),
            ),
          ),
          const SizedBox(width: 8),
          _buildToolbarIconBtn(
            icon: Icons.calendar_month_rounded,
            isActive: hasActiveDate,
            onTap: _showDateFilterBottomSheet,
          ),
          const SizedBox(width: 8),
          _buildToolbarIconBtn(
            icon: Icons.swap_vert_rounded,
            isActive: hasActiveSort,
            onTap: _showSortBottomSheet,
          ),
          const SizedBox(width: 8),
          _buildToolbarIconBtn(
            icon: Icons.tune_rounded,
            isActive: totalActive > 0,
            badgeCount: totalActive,
            onTap: _showFilterBottomSheet,
          ),
        ],
      ),
    );
  }

  Widget _buildToolbarIconBtn({
    required IconData icon,
    required bool isActive,
    int badgeCount = 0,
    required VoidCallback onTap,
  }) {
    return InkWell(
      onTap: onTap,
      borderRadius: BorderRadius.circular(12),
      child: Container(
        width: 44,
        height: 46,
        decoration: BoxDecoration(
          color: isActive ? const Color(0xFFFFF1F2) : Colors.white,
          borderRadius: BorderRadius.circular(12),
          border: Border.all(
            color: isActive ? const Color(0xFF881337) : const Color(0xFFE2E8F0),
            width: 1.2,
          ),
        ),
        child: Stack(
          alignment: Alignment.center,
          children: [
            Icon(
              icon,
              color: isActive ? const Color(0xFF881337) : const Color(0xFF334155),
              size: 20,
            ),
            if (badgeCount > 0)
              Positioned(
                top: 5,
                right: 5,
                child: Container(
                  padding: const EdgeInsets.symmetric(horizontal: 4.5, vertical: 1),
                  decoration: BoxDecoration(
                    color: const Color(0xFFDC2626),
                    borderRadius: BorderRadius.circular(10),
                  ),
                  child: Text(
                    '$badgeCount',
                    style: GoogleFonts.inter(
                      fontSize: 9.5,
                      fontWeight: FontWeight.w800,
                      color: Colors.white,
                    ),
                  ),
                ),
              )
            else if (isActive)
              Positioned(
                top: 9,
                right: 9,
                child: Container(
                  width: 7,
                  height: 7,
                  decoration: const BoxDecoration(
                    color: Color(0xFFDC2626),
                    shape: BoxShape.circle,
                  ),
                ),
              ),
          ],
        ),
      ),
    );
  }

  // ---------------------------------------------------------------------------
  // Conditional Specific / Custom Date Picker Strip + Active Filter Summary
  // ---------------------------------------------------------------------------
  Widget _buildActiveFiltersAndDateStrip() {
    final bool showCustomDateStrip =
        _datePreset == 'specific_date' || _datePreset == 'custom_range';
    final int activeCount = _activeFiltersCount;

    if (!showCustomDateStrip && activeCount == 0) {
      return const SizedBox.shrink();
    }

    final List<Widget> activeChips = [];
    if (_isDateFilterEffective) {
      activeChips.add(_buildRemovableFilterChip(
        label: 'Date: ${_datePresetDisplayLabel()}',
        onRemove: () {
          setState(() {
            _datePreset = 'all';
            _specificDate = null;
            _dateFrom = null;
            _dateTo = null;
          });
          _applyFilters();
        },
      ));
    }
    if (_selectedPlatform != 'all') {
      activeChips.add(_buildRemovableFilterChip(
        label: 'Platform: ${_platformFilterLabel(_selectedPlatform)}',
        onRemove: () {
          setState(() => _selectedPlatform = 'all');
          _applyFilters();
        },
      ));
    }
    if (_selectedSource != 'all') {
      activeChips.add(_buildRemovableFilterChip(
        label: 'Signup: ${_sourceFilterLabel(_selectedSource)}',
        onRemove: () {
          setState(() => _selectedSource = 'all');
          _applyFilters();
        },
      ));
    }
    if (_selectedSort != 'newest') {
      activeChips.add(_buildRemovableFilterChip(
        label: 'Sort: ${_sortLabel(_selectedSort)}',
        onRemove: () {
          setState(() => _selectedSort = 'newest');
          _applyFilters();
        },
      ));
    }
    if (_selectedSegmentFilter != 'All Customers') {
      activeChips.add(_buildRemovableFilterChip(
        label: 'Segment: $_selectedSegmentFilter',
        onRemove: () {
          setState(() => _selectedSegmentFilter = 'All Customers');
          _applyFilters();
        },
      ));
    }
    if (_selectedGroup != 'All') {
      activeChips.add(_buildRemovableFilterChip(
        label: 'Group: $_selectedGroup',
        onRemove: () {
          setState(() => _selectedGroup = 'All');
          _applyFilters();
        },
      ));
    }
    if (_selectedTier != 'All') {
      activeChips.add(_buildRemovableFilterChip(
        label: 'Tier: $_selectedTier',
        onRemove: () {
          setState(() => _selectedTier = 'All');
          _applyFilters();
        },
      ));
    }
    if (_selectedStatus != 'All') {
      activeChips.add(_buildRemovableFilterChip(
        label: 'Status: $_selectedStatus',
        onRemove: () {
          setState(() => _selectedStatus = 'All');
          _applyFilters();
        },
      ));
    }
    if (_searchQuery.trim().isNotEmpty) {
      activeChips.add(_buildRemovableFilterChip(
        label: 'Search: "${_searchQuery.trim()}"',
        onRemove: () {
          _searchController.clear();
          _searchQuery = '';
          _applyFilters();
        },
      ));
    }

    return Padding(
      padding: const EdgeInsets.fromLTRB(16, 10, 16, 0),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          if (showCustomDateStrip) ...[
            Container(
              padding: const EdgeInsets.all(10),
              decoration: BoxDecoration(
                color: Colors.white,
                borderRadius: BorderRadius.circular(12),
                border: Border.all(color: const Color(0xFFFECDD3)),
              ),
              child: _datePreset == 'specific_date'
                  ? Row(
                      children: [
                        Expanded(
                          child: _buildDatePickerButton(
                            label: 'Specific Registered Date',
                            value: _specificDate != null
                                ? DateFormat('EEE, MMM d, yyyy').format(_specificDate!)
                                : 'Tap to choose date',
                            onTap: () => _pickCalendarDate(
                              initialDate: _specificDate ?? DateTime.now(),
                              onPicked: (picked) {
                                setState(() => _specificDate = picked);
                                _applyFilters();
                              },
                            ),
                          ),
                        ),
                      ],
                    )
                  : Row(
                      children: [
                        Expanded(
                          child: _buildDatePickerButton(
                            label: 'From',
                            value: _dateFrom != null
                                ? DateFormat('MMM d, yy').format(_dateFrom!)
                                : 'Start date',
                            onTap: () => _pickCalendarDate(
                              initialDate: _dateFrom ?? _dateTo ?? DateTime.now(),
                              onPicked: (picked) {
                                setState(() {
                                  _dateFrom = picked;
                                  if (_dateTo != null && _dateTo!.isBefore(picked)) {
                                    _dateTo = picked;
                                  }
                                });
                                _applyFilters();
                              },
                            ),
                          ),
                        ),
                        const Padding(
                          padding: EdgeInsets.symmetric(horizontal: 6),
                          child: Icon(
                            Icons.arrow_forward_rounded,
                            size: 16,
                            color: Color(0xFF94A3B8),
                          ),
                        ),
                        Expanded(
                          child: _buildDatePickerButton(
                            label: 'To',
                            value: _dateTo != null
                                ? DateFormat('MMM d, yy').format(_dateTo!)
                                : 'End date',
                            onTap: () => _pickCalendarDate(
                              initialDate: _dateTo ?? _dateFrom ?? DateTime.now(),
                              onPicked: (picked) {
                                setState(() {
                                  _dateTo = picked;
                                  if (_dateFrom != null && picked.isBefore(_dateFrom!)) {
                                    _dateFrom = picked;
                                  }
                                });
                                _applyFilters();
                              },
                            ),
                          ),
                        ),
                        const SizedBox(width: 6),
                        Tooltip(
                          message: 'Select date range',
                          child: InkWell(
                            onTap: () => _pickDateRange(
                              onPicked: (start, end) {
                                setState(() {
                                  _dateFrom = start;
                                  _dateTo = end;
                                });
                                _applyFilters();
                              },
                            ),
                            borderRadius: BorderRadius.circular(10),
                            child: Container(
                              padding: const EdgeInsets.all(10),
                              decoration: BoxDecoration(
                                color: const Color(0xFF881337),
                                borderRadius: BorderRadius.circular(10),
                              ),
                              child: const Icon(
                                Icons.date_range_rounded,
                                size: 18,
                                color: Colors.white,
                              ),
                            ),
                          ),
                        ),
                      ],
                    ),
            ),
            const SizedBox(height: 8),
          ],
          if (activeCount > 0)
            Wrap(
              spacing: 6,
              runSpacing: 6,
              crossAxisAlignment: WrapCrossAlignment.center,
              children: [
                Container(
                  padding: const EdgeInsets.symmetric(horizontal: 9, vertical: 5),
                  decoration: BoxDecoration(
                    color: const Color(0xFFF1F5F9),
                    borderRadius: BorderRadius.circular(16),
                  ),
                  child: Text(
                    '${_filteredCustomers.length} matching',
                    style: GoogleFonts.inter(
                      fontSize: 11,
                      fontWeight: FontWeight.w700,
                      color: const Color(0xFF334155),
                    ),
                  ),
                ),
                ...activeChips,
                InkWell(
                  onTap: _resetAllFilters,
                  borderRadius: BorderRadius.circular(16),
                  child: Container(
                    padding: const EdgeInsets.symmetric(horizontal: 9, vertical: 5),
                    decoration: BoxDecoration(
                      color: const Color(0xFFFEF2F2),
                      borderRadius: BorderRadius.circular(16),
                      border: Border.all(color: const Color(0xFFFECACA)),
                    ),
                    child: Row(
                      mainAxisSize: MainAxisSize.min,
                      children: [
                        const Icon(Icons.close_rounded, size: 13, color: Color(0xFFDC2626)),
                        const SizedBox(width: 4),
                        Text(
                          'Reset ($activeCount)',
                          style: GoogleFonts.inter(
                            fontSize: 11,
                            fontWeight: FontWeight.w700,
                            color: const Color(0xFFDC2626),
                          ),
                        ),
                      ],
                    ),
                  ),
                ),
              ],
            ),
        ],
      ),
    );
  }

  Widget _buildRemovableFilterChip({
    required String label,
    required VoidCallback onRemove,
  }) {
    return InkWell(
      onTap: onRemove,
      borderRadius: BorderRadius.circular(16),
      child: Container(
        padding: const EdgeInsets.symmetric(horizontal: 9, vertical: 5),
        decoration: BoxDecoration(
          color: const Color(0xFFFFF1F2),
          borderRadius: BorderRadius.circular(16),
          border: Border.all(color: const Color(0xFFFECDD3)),
        ),
        child: Row(
          mainAxisSize: MainAxisSize.min,
          children: [
            Text(
              label,
              style: GoogleFonts.inter(
                fontSize: 11,
                fontWeight: FontWeight.w600,
                color: const Color(0xFF881337),
              ),
            ),
            const SizedBox(width: 4),
            const Icon(Icons.cancel_rounded, size: 13, color: Color(0xFF9F1239)),
          ],
        ),
      ),
    );
  }

  // ---------------------------------------------------------------------------
  // Horizontal Segment Filter Pills
  // ---------------------------------------------------------------------------
  Widget _buildSegmentPillsRow() {
    final baseFiltered = _allCustomers.where((c) => _matchesNonSegmentFilters(c)).toList();
    final allCount = baseFiltered.length;
    final frequentCount =
        baseFiltered.where((c) => c.segment == 'Frequent' || c.totalOrders >= 3).length;
    final vipCount = baseFiltered.where((c) => c.segment == 'VIP').length;
    final newCount = baseFiltered.where((c) => c.segment == 'New').length;
    final loyalCount = baseFiltered.where((c) => c.segment == 'Loyal').length;

    final pills = [
      {'label': 'All Customers', 'count': '$allCount'},
      {'label': 'Frequent', 'count': '$frequentCount'},
      {'label': 'VIP', 'count': '$vipCount'},
      {'label': 'New', 'count': '$newCount'},
      if (loyalCount > 0) {'label': 'Loyal', 'count': '$loyalCount'},
    ];

    return SingleChildScrollView(
      scrollDirection: Axis.horizontal,
      physics: const BouncingScrollPhysics(),
      padding: const EdgeInsets.symmetric(horizontal: 16),
      child: Row(
        children: pills.map((pill) {
          final isSelected = _selectedSegmentFilter == pill['label'];
          return Padding(
            padding: const EdgeInsets.only(right: 8),
            child: InkWell(
              onTap: () {
                _selectedSegmentFilter = pill['label']!;
                _applyFilters();
              },
              borderRadius: BorderRadius.circular(20),
              child: AnimatedContainer(
                duration: const Duration(milliseconds: 200),
                padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 7),
                decoration: BoxDecoration(
                  color: isSelected ? const Color(0xFF881337) : const Color(0xFFF1F5F9),
                  borderRadius: BorderRadius.circular(20),
                  border: Border.all(
                    color: isSelected ? const Color(0xFF881337) : const Color(0xFFE2E8F0),
                  ),
                ),
                child: Row(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    Text(
                      pill['label']!,
                      style: GoogleFonts.inter(
                        fontSize: 12.5,
                        fontWeight: isSelected ? FontWeight.w700 : FontWeight.w500,
                        color: isSelected ? Colors.white : const Color(0xFF475569),
                      ),
                    ),
                    const SizedBox(width: 6),
                    Container(
                      padding: const EdgeInsets.symmetric(horizontal: 6, vertical: 1.5),
                      decoration: BoxDecoration(
                        color: isSelected ? Colors.white : const Color(0xFFE2E8F0),
                        borderRadius: BorderRadius.circular(10),
                      ),
                      child: Text(
                        pill['count']!,
                        style: GoogleFonts.inter(
                          fontSize: 11,
                          fontWeight: FontWeight.w700,
                          color: isSelected ? const Color(0xFF881337) : const Color(0xFF64748B),
                        ),
                      ),
                    ),
                  ],
                ),
              ),
            ),
          );
        }).toList(),
      ),
    );
  }

  // ---------------------------------------------------------------------------
  // Responsive Customer Cards Grid (1 col mobile, 2 col tablet, 3 col large)
  // ---------------------------------------------------------------------------
  Widget _buildResponsiveCustomerGrid(double maxWidth, String restaurantId) {
    final int cols = maxWidth >= 1080
        ? 3
        : maxWidth >= 680
            ? 2
            : 1;

    final gridKey = ValueKey(
      'crm_grid_${_datePreset}_${_specificDate != null ? _ymdInt(_specificDate!) : 0}'
      '_${_dateFrom != null ? _ymdInt(_dateFrom!) : 0}'
      '_${_dateTo != null ? _ymdInt(_dateTo!) : 0}'
      '_${_selectedPlatform}_${_selectedSource}_$_selectedSegmentFilter'
      '_${_selectedGroup}_${_selectedTier}_${_selectedStatus}_$_selectedSort'
      '_${_searchQuery.trim()}_${_filteredCustomers.length}',
    );

    if (cols == 1) {
      return Padding(
        padding: const EdgeInsets.only(left: 16, right: 16, bottom: 90),
        child: Column(
          key: gridKey,
          children: _filteredCustomers
              .map(
                (c) => KeyedSubtree(
                  key: ValueKey('cust_${c.id}_${c.customerId}'),
                  child: _buildCustomerCard(c, restaurantId),
                ),
              )
              .toList(),
        ),
      );
    }

    final int rowCount = (_filteredCustomers.length / cols).ceil();
    return Padding(
      padding: const EdgeInsets.only(left: 16, right: 16, bottom: 90),
      child: Column(
        key: gridKey,
        children: List.generate(rowCount, (rowIdx) {
          return Row(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              for (int colIdx = 0; colIdx < cols; colIdx++) ...[
                Expanded(
                  child: (rowIdx * cols + colIdx) < _filteredCustomers.length
                      ? KeyedSubtree(
                          key: ValueKey(
                            'cust_${_filteredCustomers[rowIdx * cols + colIdx].id}_${_filteredCustomers[rowIdx * cols + colIdx].customerId}',
                          ),
                          child: _buildCustomerCard(
                            _filteredCustomers[rowIdx * cols + colIdx],
                            restaurantId,
                          ),
                        )
                      : const SizedBox.shrink(),
                ),
                if (colIdx < cols - 1) const SizedBox(width: 12),
              ],
            ],
          );
        }),
      ),
    );
  }

  // ---------------------------------------------------------------------------
  // Customer Card (Registered Date/Time + Platform/Source Badges + Telemetry)
  // ---------------------------------------------------------------------------
  Widget _buildCustomerCard(Customer c, String restaurantId) {
    final isSelected = _selectedCustomerIds.contains(c.id);

    Color cardBg;
    Color cardBorder;
    String tagLabel = c.tag;
    IconData tagIcon;
    Color tagBg;
    Color tagTextColor;

    switch (c.segment) {
      case 'VIP':
        cardBg = const Color(0xFFFFF9F5);
        cardBorder = const Color(0xFFFFE4D6);
        tagIcon = Icons.workspace_premium_rounded;
        tagBg = const Color(0xFFFEE2E2);
        tagTextColor = const Color(0xFFDC2626);
        break;
      case 'Frequent':
        cardBg = const Color(0xFFF0FDF4);
        cardBorder = const Color(0xFFDCFCE7);
        tagIcon = Icons.local_fire_department_rounded;
        tagBg = const Color(0xFFDCFCE7);
        tagTextColor = const Color(0xFF16A34A);
        break;
      case 'Loyal':
        cardBg = const Color(0xFFF0F9FF);
        cardBorder = const Color(0xFFE0F2FE);
        tagIcon = Icons.workspace_premium_rounded;
        tagBg = const Color(0xFFE0F2FE);
        tagTextColor = const Color(0xFF0284C7);
        break;
      case 'New':
        cardBg = const Color(0xFFFAF5FF);
        cardBorder = const Color(0xFFF3E8FF);
        tagIcon = c.totalOrders <= 1 ? Icons.person_rounded : Icons.star_rounded;
        tagBg = const Color(0xFFF3E8FF);
        tagTextColor = const Color(0xFF9333EA);
        break;
      case 'Inactive':
        cardBg = const Color(0xFFF8FAFC);
        cardBorder = const Color(0xFFE2E8F0);
        tagIcon = Icons.bedtime_outlined;
        tagBg = const Color(0xFFF1F5F9);
        tagTextColor = const Color(0xFF64748B);
        break;
      default:
        cardBg = const Color(0xFFFFFBF5);
        cardBorder = const Color(0xFFFED7AA);
        tagIcon = Icons.access_time_rounded;
        tagBg = const Color(0xFFFEF3C7);
        tagTextColor = const Color(0xFFD97706);
        break;
    }

    final initialLetter = c.name.trim().isNotEmpty ? c.name.trim()[0].toUpperCase() : 'C';
    final lastOrderFormatted = _formatLastOrderAgo(c.lastOrderDate);
    final regDateFormatted = _formatRegisteredDateTime(c.effectiveRegisteredAt);

    final plat = c.effectivePlatform;
    final IconData platIcon = plat == 'app'
        ? Icons.smartphone_rounded
        : plat == 'web'
            ? Icons.language_rounded
            : plat == 'pos'
                ? Icons.point_of_sale_rounded
                : Icons.devices_other_rounded;
    final Color platBg = plat == 'app'
        ? const Color(0xFFEEF2FF)
        : plat == 'web'
            ? const Color(0xFFE0F2FE)
            : const Color(0xFFF1F5F9);
    final Color platFg = plat == 'app'
        ? const Color(0xFF4338CA)
        : plat == 'web'
            ? const Color(0xFF0369A1)
            : const Color(0xFF475569);

    final src = c.registrationSource;
    final IconData srcIcon = src == 'guest_checkout'
        ? Icons.shopping_bag_outlined
        : src == 'manual'
            ? Icons.person_add_alt_1_outlined
            : src == 'admin'
                ? Icons.admin_panel_settings_outlined
                : const ['google', 'apple', 'facebook'].contains(src)
                    ? Icons.verified_user_outlined
                    : Icons.login_rounded;
    final Color srcBg = src == 'guest_checkout'
        ? const Color(0xFFFEF3C7)
        : src == 'manual'
            ? const Color(0xFFDCFCE7)
            : const ['google', 'apple', 'facebook'].contains(src)
                ? const Color(0xFFF3E8FF)
                : const Color(0xFFF1F5F9);
    final Color srcFg = src == 'guest_checkout'
        ? const Color(0xFFB45309)
        : src == 'manual'
            ? const Color(0xFF15803D)
            : const ['google', 'apple', 'facebook'].contains(src)
                ? const Color(0xFF7E22CE)
                : const Color(0xFF475569);

    final String? telemetryHint =
        c.lastTelemetry?.locationDisplay ?? c.lastTelemetry?.ip;

    return Container(
      margin: const EdgeInsets.only(bottom: 12),
      decoration: BoxDecoration(
        color: cardBg,
        borderRadius: BorderRadius.circular(16),
        border: Border.all(
          color: isSelected ? const Color(0xFF881337) : cardBorder,
          width: isSelected ? 1.8 : 1.2,
        ),
        boxShadow: [
          BoxShadow(
            color: Colors.black.withValues(alpha: 0.02),
            blurRadius: 8,
            offset: const Offset(0, 3),
          ),
        ],
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        children: [
          InkWell(
            onTap: () {
              if (_selectedCustomerIds.isNotEmpty) {
                _toggleSelection(c.id);
              } else {
                _showProfileModal(c);
              }
            },
            onLongPress: () => _toggleSelection(c.id),
            borderRadius: const BorderRadius.vertical(top: Radius.circular(16)),
            child: Padding(
              padding: const EdgeInsets.fromLTRB(12, 12, 12, 8),
              child: Row(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  if (_selectedCustomerIds.isNotEmpty) ...[
                    Checkbox(
                      value: isSelected,
                      onChanged: (_) => _toggleSelection(c.id),
                      activeColor: const Color(0xFF881337),
                      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(4)),
                      materialTapTargetSize: MaterialTapTargetSize.shrinkWrap,
                    ),
                    const SizedBox(width: 2),
                  ],
                  Container(
                    width: 42,
                    height: 42,
                    decoration: const BoxDecoration(
                      color: Color(0xFF881337),
                      shape: BoxShape.circle,
                    ),
                    alignment: Alignment.center,
                    child: Text(
                      initialLetter,
                      style: GoogleFonts.outfit(
                        color: Colors.white,
                        fontSize: 19,
                        fontWeight: FontWeight.bold,
                      ),
                    ),
                  ),
                  const SizedBox(width: 10),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Row(
                          children: [
                            Expanded(
                              child: Text(
                                c.name,
                                maxLines: 1,
                                overflow: TextOverflow.ellipsis,
                                style: GoogleFonts.inter(
                                  fontWeight: FontWeight.w700,
                                  fontSize: 14.5,
                                  color: const Color(0xFF0F172A),
                                ),
                              ),
                            ),
                            if (c.isEmailVerified) ...[
                              const SizedBox(width: 4),
                              const Tooltip(
                                message: 'Email Verified',
                                child: Icon(
                                  Icons.verified_rounded,
                                  size: 15,
                                  color: Color(0xFF16A34A),
                                ),
                              ),
                            ],
                          ],
                        ),
                        if (c.phone != null && c.phone!.isNotEmpty) ...[
                          const SizedBox(height: 3),
                          Row(
                            children: [
                              const Icon(Icons.phone_outlined, size: 12, color: Color(0xFF64748B)),
                              const SizedBox(width: 4),
                              Expanded(
                                child: Text(
                                  c.phone!,
                                  maxLines: 1,
                                  overflow: TextOverflow.ellipsis,
                                  style: GoogleFonts.inter(
                                    fontSize: 12,
                                    color: const Color(0xFF64748B),
                                  ),
                                ),
                              ),
                            ],
                          ),
                        ],
                        if (c.email != null && c.email!.isNotEmpty) ...[
                          const SizedBox(height: 2),
                          Row(
                            children: [
                              const Icon(
                                Icons.mail_outline_rounded,
                                size: 12,
                                color: Color(0xFF64748B),
                              ),
                              const SizedBox(width: 4),
                              Expanded(
                                child: Text(
                                  c.email!,
                                  maxLines: 1,
                                  overflow: TextOverflow.ellipsis,
                                  style: GoogleFonts.inter(
                                    fontSize: 11.5,
                                    color: const Color(0xFF64748B),
                                  ),
                                ),
                              ),
                            ],
                          ),
                        ],
                        const SizedBox(height: 3),
                        Row(
                          children: [
                            const Icon(
                              Icons.event_available_rounded,
                              size: 12,
                              color: Color(0xFF881337),
                            ),
                            const SizedBox(width: 4),
                            Expanded(
                              child: Text(
                                'Reg: $regDateFormatted',
                                maxLines: 1,
                                overflow: TextOverflow.ellipsis,
                                style: GoogleFonts.inter(
                                  fontSize: 11,
                                  fontWeight: FontWeight.w500,
                                  color: const Color(0xFF475569),
                                ),
                              ),
                            ),
                          ],
                        ),
                      ],
                    ),
                  ),
                  const SizedBox(width: 8),
                  Column(
                    crossAxisAlignment: CrossAxisAlignment.end,
                    mainAxisSize: MainAxisSize.min,
                    children: [
                      Text(
                        '${c.totalOrders} ${c.totalOrders == 1 ? 'Order' : 'Orders'}',
                        style: GoogleFonts.inter(
                          fontSize: 12,
                          fontWeight: FontWeight.w700,
                          color: const Color(0xFF0F172A),
                        ),
                      ),
                      const SizedBox(height: 2),
                      Text(
                        '\$${c.totalSpent.toStringAsFixed(2)}',
                        style: GoogleFonts.inter(
                          fontSize: 13.5,
                          fontWeight: FontWeight.w800,
                          color: const Color(0xFF16A34A),
                        ),
                      ),
                      Text(
                        'Total Spent',
                        style: GoogleFonts.inter(
                          fontSize: 9.5,
                          fontWeight: FontWeight.w500,
                          color: const Color(0xFF94A3B8),
                        ),
                      ),
                    ],
                  ),
                ],
              ),
            ),
          ),

          // Acquisition, Segment & Telemetry Badges Wrap (overflow-safe on every width)
          Padding(
            padding: const EdgeInsets.symmetric(horizontal: 12),
            child: Wrap(
              spacing: 6,
              runSpacing: 6,
              children: [
                _buildMicroPill(
                  icon: tagIcon,
                  label: tagLabel,
                  bgColor: tagBg,
                  fgColor: tagTextColor,
                ),
                _buildMicroPill(
                  icon: platIcon,
                  label: c.platformLabel,
                  bgColor: platBg,
                  fgColor: platFg,
                ),
                _buildMicroPill(
                  icon: srcIcon,
                  label: c.sourceLabel,
                  bgColor: srcBg,
                  fgColor: srcFg,
                ),
                if (telemetryHint != null && telemetryHint.isNotEmpty)
                  _buildMicroPill(
                    icon: c.lastTelemetry?.locationDisplay != null
                        ? Icons.location_on_outlined
                        : Icons.public_rounded,
                    label: telemetryHint,
                    bgColor: Colors.white,
                    fgColor: const Color(0xFF475569),
                    borderColor: const Color(0xFFE2E8F0),
                  ),
              ],
            ),
          ),

          // Footer Row: Last order / Joined ago on Left + Action buttons on Right
          Padding(
            padding: const EdgeInsets.fromLTRB(12, 8, 12, 12),
            child: Row(
              children: [
                Expanded(
                  child: Container(
                    padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 4.5),
                    decoration: BoxDecoration(
                      color: c.totalOrders == 0 ? const Color(0xFFFAF5FF) : Colors.white,
                      borderRadius: BorderRadius.circular(8),
                      border: Border.all(
                        color: c.totalOrders == 0
                            ? const Color(0xFFE9D5FF)
                            : const Color(0xFFE2E8F0),
                      ),
                    ),
                    child: Row(
                      mainAxisSize: MainAxisSize.min,
                      children: [
                        Icon(
                          c.totalOrders == 0
                              ? Icons.person_add_rounded
                              : Icons.access_time_rounded,
                          size: 11.5,
                          color: c.totalOrders == 0
                              ? const Color(0xFF9333EA)
                              : const Color(0xFF64748B),
                        ),
                        const SizedBox(width: 4),
                        Expanded(
                          child: Text(
                            c.totalOrders == 0
                                ? (c.effectiveRegisteredAt != null
                                    ? 'Joined ${_formatJoinedAgo(c.effectiveRegisteredAt)}'
                                    : 'New Customer')
                                : 'Last: $lastOrderFormatted',
                            maxLines: 1,
                            overflow: TextOverflow.ellipsis,
                            style: GoogleFonts.inter(
                              fontSize: 10.5,
                              fontWeight: c.totalOrders == 0 ? FontWeight.w600 : FontWeight.w500,
                              color: c.totalOrders == 0
                                  ? const Color(0xFF7E22CE)
                                  : const Color(0xFF64748B),
                            ),
                          ),
                        ),
                      ],
                    ),
                  ),
                ),
                const SizedBox(width: 8),
                Row(
                  mainAxisSize: MainAxisSize.min,
                  children: [
                    _buildActionButton(
                      icon: Icons.edit_outlined,
                      iconColor: const Color(0xFFDC2626),
                      onTap: () {
                        _unfocusSearch();
                        CrmModals.showAddEditCustomerModal(
                          context,
                          restaurantId,
                          _fetchCustomers,
                          customer: c,
                        );
                      },
                    ),
                    const SizedBox(width: 6),
                    _buildActionButton(
                      icon: Icons.visibility_outlined,
                      iconColor: const Color(0xFF475569),
                      onTap: () => _showProfileModal(c),
                    ),
                    const SizedBox(width: 6),
                    _buildCustomerMoreMenu(c, restaurantId),
                  ],
                ),
              ],
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildMicroPill({
    required IconData icon,
    required String label,
    required Color bgColor,
    required Color fgColor,
    Color? borderColor,
  }) {
    return Container(
      constraints: const BoxConstraints(maxWidth: 190),
      padding: const EdgeInsets.symmetric(horizontal: 7, vertical: 3.5),
      decoration: BoxDecoration(
        color: bgColor,
        borderRadius: BorderRadius.circular(7),
        border: borderColor != null ? Border.all(color: borderColor) : null,
      ),
      child: Row(
        mainAxisSize: MainAxisSize.min,
        children: [
          Icon(icon, size: 11, color: fgColor),
          const SizedBox(width: 4),
          Flexible(
            child: Text(
              label,
              maxLines: 1,
              overflow: TextOverflow.ellipsis,
              style: GoogleFonts.inter(
                fontSize: 10,
                fontWeight: FontWeight.w600,
                color: fgColor,
              ),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildActionButton({
    required IconData icon,
    required Color iconColor,
    required VoidCallback onTap,
  }) {
    return InkWell(
      onTap: onTap,
      borderRadius: BorderRadius.circular(8),
      child: Container(
        width: 30,
        height: 30,
        decoration: BoxDecoration(
          color: Colors.white,
          borderRadius: BorderRadius.circular(8),
          border: Border.all(color: const Color(0xFFE2E8F0)),
        ),
        child: Icon(icon, color: iconColor, size: 15),
      ),
    );
  }

  Widget _buildCustomerMoreMenu(Customer c, String restaurantId) {
    return PopupMenuButton<String>(
      padding: EdgeInsets.zero,
      shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
      icon: Container(
        width: 30,
        height: 30,
        decoration: BoxDecoration(
          color: Colors.white,
          borderRadius: BorderRadius.circular(8),
          border: Border.all(color: const Color(0xFFE2E8F0)),
        ),
        child: const Icon(Icons.more_vert_rounded, color: Color(0xFF475569), size: 16),
      ),
      onSelected: (val) {
        if (val == 'view') {
          _showProfileModal(c);
        } else if (val == 'promo') {
          CrmModals.showSendPromoModal(context, restaurantId, [c.id], () {
            _fetchCustomers();
          });
        } else if (val == 'group') {
          CrmModals.showAssignGroupModal(context, restaurantId, [c.id], () {
            _fetchCustomers();
          });
        } else if (val == 'status') {
          CrmModals.showChangeStatusModal(context, restaurantId, [c.id], () {
            _fetchCustomers();
          });
        } else if (val == 'delete') {
          CrmModals.showDeleteModal(context, restaurantId, [c.id], () {
            _fetchCustomers();
          });
        }
      },
      itemBuilder: (ctx) => [
        const PopupMenuItem(value: 'view', child: Text('View 360° Profile')),
        const PopupMenuItem(value: 'promo', child: Text('Send Promo')),
        const PopupMenuItem(value: 'group', child: Text('Assign Group')),
        const PopupMenuItem(value: 'status', child: Text('Change Status')),
        const PopupMenuItem(
          value: 'delete',
          child: Text('Delete Customer', style: TextStyle(color: Colors.red)),
        ),
      ],
    );
  }

  Widget _buildBottomBar(String restaurantId) {
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 12),
      decoration: BoxDecoration(
        color: Colors.white,
        border: const Border(
          top: BorderSide(color: Color(0xFFE2E8F0), width: 1.2),
        ),
        boxShadow: [
          BoxShadow(
            color: Colors.black.withValues(alpha: 0.04),
            blurRadius: 10,
            offset: const Offset(0, -4),
          ),
        ],
      ),
      child: Row(
        children: [
          Expanded(
            child: SizedBox(
              height: 46,
              child: OutlinedButton.icon(
                onPressed: _exportToCsv,
                icon: const Icon(Icons.file_download_outlined, color: Color(0xFF881337), size: 19),
                label: Text(
                  'Export CSV',
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: GoogleFonts.inter(
                    color: const Color(0xFF881337),
                    fontWeight: FontWeight.w700,
                    fontSize: 14,
                  ),
                ),
                style: OutlinedButton.styleFrom(
                  backgroundColor: Colors.white,
                  side: const BorderSide(color: Color(0xFF881337), width: 1.5),
                  shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
                ),
              ),
            ),
          ),
          const SizedBox(width: 12),
          Expanded(
            child: SizedBox(
              height: 46,
              child: ElevatedButton.icon(
                onPressed: () {
                  _unfocusSearch();
                  CrmModals.showAddEditCustomerModal(context, restaurantId, _fetchCustomers);
                },
                icon: const Icon(Icons.add_rounded, color: Colors.white, size: 20),
                label: Text(
                  'Add Customer',
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: GoogleFonts.inter(
                    color: Colors.white,
                    fontWeight: FontWeight.w700,
                    fontSize: 14,
                  ),
                ),
                style: ElevatedButton.styleFrom(
                  backgroundColor: const Color(0xFF881337),
                  elevation: 0,
                  shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
                ),
              ),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildFloatingBulkBar(String restaurantId) {
    return Positioned(
      bottom: 76,
      left: 16,
      right: 16,
      child: Center(
        child: Container(
          constraints: const BoxConstraints(maxWidth: 520),
          padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 8),
          decoration: BoxDecoration(
            color: const Color(0xFF0F172A),
            borderRadius: BorderRadius.circular(16),
            boxShadow: [
              BoxShadow(
                color: Colors.black.withValues(alpha: 0.25),
                blurRadius: 16,
                offset: const Offset(0, 8),
              ),
            ],
          ),
          child: SingleChildScrollView(
            scrollDirection: Axis.horizontal,
            child: Row(
              mainAxisSize: MainAxisSize.min,
              children: [
                Container(
                  padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 4),
                  decoration: BoxDecoration(
                    color: Colors.white.withValues(alpha: 0.15),
                    borderRadius: BorderRadius.circular(8),
                  ),
                  child: Text(
                    '${_selectedCustomerIds.length} Selected',
                    style: GoogleFonts.inter(
                      color: Colors.white,
                      fontWeight: FontWeight.bold,
                      fontSize: 12.5,
                    ),
                  ),
                ),
                const SizedBox(width: 8),
                _buildBulkBtn(Icons.card_giftcard_rounded, 'Promo', () {
                  CrmModals.showSendPromoModal(context, restaurantId, _selectedCustomerIds, () {
                    _clearSelection();
                    _fetchCustomers();
                  });
                }),
                _buildBulkBtn(Icons.group_rounded, 'Group', () {
                  CrmModals.showAssignGroupModal(context, restaurantId, _selectedCustomerIds, () {
                    _clearSelection();
                    _fetchCustomers();
                  });
                }),
                _buildBulkBtn(Icons.delete_outline_rounded, 'Delete', () {
                  CrmModals.showDeleteModal(context, restaurantId, _selectedCustomerIds, () {
                    _clearSelection();
                    _fetchCustomers();
                  });
                }, isDestructive: true),
                IconButton(
                  icon: const Icon(Icons.close_rounded, color: Colors.grey, size: 18),
                  onPressed: _clearSelection,
                ),
              ],
            ),
          ),
        ),
      ),
    );
  }

  Widget _buildBulkBtn(
    IconData icon,
    String label,
    VoidCallback onTap, {
    bool isDestructive = false,
  }) {
    return InkWell(
      onTap: () {
        _unfocusSearch();
        onTap();
      },
      borderRadius: BorderRadius.circular(8),
      child: Padding(
        padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 6),
        child: Row(
          mainAxisSize: MainAxisSize.min,
          children: [
            Icon(
              icon,
              size: 15,
              color: isDestructive ? Colors.red.shade400 : Colors.grey.shade300,
            ),
            const SizedBox(width: 4),
            Text(
              label,
              style: GoogleFonts.inter(
                color: isDestructive ? Colors.red.shade400 : Colors.grey.shade300,
                fontSize: 12,
                fontWeight: FontWeight.w600,
              ),
            ),
          ],
        ),
      ),
    );
  }
}
