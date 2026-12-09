import 'dart:convert';
import 'dart:typed_data';

import 'package:firebase_messaging/firebase_messaging.dart';
import 'package:flutter/material.dart';
import 'package:flutter_local_notifications/flutter_local_notifications.dart';
import 'package:go_router/go_router.dart';
import 'package:http/http.dart' as http;
import 'package:provider/provider.dart';
import 'package:shared_preferences/shared_preferences.dart';
import 'package:toastification/toastification.dart';

import '../providers/auth_provider.dart';
import '../providers/catering_provider.dart';
import '../providers/notification_provider.dart';
import '../providers/order_provider.dart';
import '../providers/reservation_provider.dart';
import '../providers/restaurant_provider.dart';
import '../providers/support_messages_provider.dart';
import 'api_service.dart';
import 'socket_service.dart';

// Global navigator key to be used in main.dart GoRouter
final GlobalKey<NavigatorState> rootNavigatorKey = GlobalKey<NavigatorState>();

@pragma('vm:entry-point')
void _notificationTapBackground(NotificationResponse response) {
  debugPrint('Background local notification tapped: ${response.payload}');
}

class PushNotificationService {
  static final PushNotificationService _instance = PushNotificationService._internal();
  factory PushNotificationService() => _instance;
  PushNotificationService._internal();

  final FirebaseMessaging _fcm = FirebaseMessaging.instance;
  final FlutterLocalNotificationsPlugin _localNotifications = FlutterLocalNotificationsPlugin();

  static const AndroidNotificationChannel _channel = AndroidNotificationChannel(
    'merchant_orders_channel_v4',
    'New Orders & Urgent Alerts',
    description: 'High-priority notifications with alarm audio for incoming orders.',
    importance: Importance.max,
    playSound: true,
    sound: RawResourceAndroidNotificationSound('new_order_sound'),
    audioAttributesUsage: AudioAttributesUsage.alarm,
    enableVibration: true,
  );

  static const AndroidNotificationChannel _alertsChannel = AndroidNotificationChannel(
    'merchant_alerts_channel_v2',
    'Reservations, Catering & Support',
    description: 'Notifications for table reservations, catering inquiries, and support messages.',
    importance: Importance.max,
    playSound: true,
    sound: RawResourceAndroidNotificationSound('new_order_sound'),
    audioAttributesUsage: AudioAttributesUsage.notification,
    enableVibration: true,
  );

  static final Set<String> _notifiedEntityKeys = <String>{};
  static final Set<String> _inAppNotifiedKeys = <String>{};
  static bool _handledLocalLaunch = false;

  static const String _prefOrderCancelledKey = 'merchant_push_order_cancelled';
  static const String _prefReservationsKey = 'merchant_push_reservations';
  static const String _prefCateringKey = 'merchant_push_catering';
  static const String _prefSupportKey = 'merchant_push_support';

  static bool _orderCancelledPushEnabled = true;
  static bool _reservationsPushEnabled = true;
  static bool _cateringPushEnabled = true;
  static bool _supportMessagesPushEnabled = true;

  static Future<void> loadCachedPreferences({bool reload = false}) async {
    try {
      final prefs = await SharedPreferences.getInstance();
      if (reload) {
        await prefs.reload();
      }
      _orderCancelledPushEnabled = prefs.getBool(_prefOrderCancelledKey) ?? true;
      _reservationsPushEnabled = prefs.getBool(_prefReservationsKey) ?? true;
      _cateringPushEnabled = prefs.getBool(_prefCateringKey) ?? true;
      _supportMessagesPushEnabled = prefs.getBool(_prefSupportKey) ?? true;
    } catch (e) {
      debugPrint('Failed to load cached notification preferences: $e');
    }
  }

  static Future<void> syncPreferencesFromSettingsMap(
    Map<String, dynamic>? settings,
  ) async {
    if (settings == null) return;
    _orderCancelledPushEnabled = settings['orderCancelledPushEnabled'] != false;
    _reservationsPushEnabled = settings['reservationsPushEnabled'] != false;
    _cateringPushEnabled = settings['cateringPushEnabled'] != false;
    _supportMessagesPushEnabled =
        settings['supportMessagesPushEnabled'] != false;

    try {
      final prefs = await SharedPreferences.getInstance();
      await prefs.setBool(_prefOrderCancelledKey, _orderCancelledPushEnabled);
      await prefs.setBool(_prefReservationsKey, _reservationsPushEnabled);
      await prefs.setBool(_prefCateringKey, _cateringPushEnabled);
      await prefs.setBool(_prefSupportKey, _supportMessagesPushEnabled);
    } catch (e) {
      debugPrint('Failed to persist notification preferences: $e');
    }
  }

  static Future<void> syncPreferencesFromRestaurant(
    Map<String, dynamic>? restaurant,
  ) async {
    if (restaurant == null) return;
    final raw = restaurant['notificationSettings'];
    if (raw is Map) {
      await syncPreferencesFromSettingsMap(Map<String, dynamic>.from(raw));
    }
  }

  static bool isPushAllowedForTypeSync(String rawType) {
    final t = rawType.toLowerCase();
    if (t.contains('cancel')) {
      return _orderCancelledPushEnabled;
    }
    // Live orders are critical and stay permanently enabled
    if (t.contains('order')) {
      return true;
    }
    if (t.contains('reservation')) {
      return _reservationsPushEnabled;
    }
    if (t.contains('catering')) {
      return _cateringPushEnabled;
    }
    if (t.contains('contact') || t.contains('support')) {
      return _supportMessagesPushEnabled;
    }
    return true;
  }

  static Future<bool> isPushAllowedForTypeAsync(String rawType) async {
    await loadCachedPreferences(reload: true);
    return isPushAllowedForTypeSync(rawType);
  }

  static void _recordKey(Set<String> set, String key) {
    set.add(key);
    if (set.length > 120) {
      set.remove(set.first);
    }
  }

  static void showInAppOrderBanner({
    required String orderId,
    required String orderNumber,
    String? total,
  }) {
    _showInAppBanner(
      dedupeKey: 'order:$orderId',
      title: orderNumber.isNotEmpty
          ? 'New Order #$orderNumber Received! 🛎️'
          : 'New Order Received! 🛎️',
      body: total != null && total.isNotEmpty
          ? 'Total: \$$total • Tap to view order details'
          : 'New order waiting for confirmation • Tap to view',
      data: {
        'type': 'new_order',
        'orderId': orderId,
        'actionUrl': '/orders/$orderId',
      },
    );
  }

  static void _showInAppBanner({
    required String dedupeKey,
    required String title,
    required String body,
    required Map<String, dynamic> data,
    ToastificationType toastType = ToastificationType.success,
  }) {
    if (dedupeKey.isEmpty || _inAppNotifiedKeys.contains(dedupeKey)) return;
    _recordKey(_inAppNotifiedKeys, dedupeKey);

    final activeContext = rootNavigatorKey.currentContext;
    if (activeContext == null || !activeContext.mounted) return;

    toastification.show(
      context: activeContext,
      type: toastType,
      style: ToastificationStyle.flat,
      title: Text(
        title,
        style: const TextStyle(fontWeight: FontWeight.bold, fontSize: 14),
      ),
      description: Text(
        body,
        style: const TextStyle(fontSize: 12),
      ),
      alignment: Alignment.topCenter,
      autoCloseDuration: const Duration(seconds: 6),
      showProgressBar: true,
      callbacks: ToastificationCallbacks(
        onTap: (toastItem) {
          toastification.dismiss(toastItem);
          _navigateFromDataStatic(data);
        },
      ),
    );
  }

  bool _initialized = false;
  bool _socketListenersRegistered = false;

  Future<void> initialize(BuildContext context) async {
    await loadCachedPreferences();
    if (context.mounted) {
      try {
        final restProvider = Provider.of<RestaurantProvider>(
          context,
          listen: false,
        );
        if (restProvider.restaurant != null) {
          await syncPreferencesFromRestaurant(restProvider.restaurant);
        } else {
          restProvider.fetchMyRestaurant();
        }
      } catch (_) {}
    }

    _registerRealtimeListeners();

    // Always sync token with backend whenever Dashboard loads or user returns
    _fcm.getToken().then((token) {
      if (token != null && context.mounted) {
        _syncTokenWithBackend(context, token);
      }
    }).catchError((e) {
      debugPrint('Error fetching FCM token: $e');
    });

    if (_initialized) return;
    _initialized = true;

    final settings = await _fcm.requestPermission(
      alert: true,
      badge: true,
      sound: true,
    );

    const AndroidInitializationSettings androidInit =
        AndroidInitializationSettings('@drawable/ic_notification');
    const DarwinInitializationSettings iosInit = DarwinInitializationSettings(
      requestAlertPermission: true,
      requestBadgePermission: true,
      requestSoundPermission: true,
    );
    const InitializationSettings initSettings =
        InitializationSettings(android: androidInit, iOS: iosInit);

    await _localNotifications.initialize(
      settings: initSettings,
      onDidReceiveNotificationResponse: _onNotificationTap,
      onDidReceiveBackgroundNotificationResponse: _notificationTapBackground,
    );

    final androidImplementation = _localNotifications
        .resolvePlatformSpecificImplementation<AndroidFlutterLocalNotificationsPlugin>();
    if (androidImplementation != null) {
      await androidImplementation.requestNotificationsPermission();
      await androidImplementation.createNotificationChannel(_channel);
      await androidImplementation.createNotificationChannel(_alertsChannel);
    }

    if (!_handledLocalLaunch) {
      _handledLocalLaunch = true;
      try {
        final launchDetails = await _localNotifications.getNotificationAppLaunchDetails();
        final payload = launchDetails?.notificationResponse?.payload;
        if (launchDetails?.didNotificationLaunchApp == true &&
            payload != null &&
            payload.isNotEmpty) {
          WidgetsBinding.instance.addPostFrameCallback((_) {
            try {
              final data = jsonDecode(payload) as Map<String, dynamic>;
              _navigateFromDataStatic(data);
            } catch (e) {
              debugPrint('Error parsing cold-start local notification payload: $e');
            }
          });
        }
      } catch (e) {
        debugPrint('Local launch details check error: $e');
      }
    }

    if (settings.authorizationStatus == AuthorizationStatus.authorized ||
        settings.authorizationStatus == AuthorizationStatus.provisional) {
      final token = await _fcm.getToken();
      if (token != null && context.mounted) _syncTokenWithBackend(context, token);
      _fcm.onTokenRefresh.listen((newToken) {
        final ctx = rootNavigatorKey.currentContext ?? context;
        if (ctx.mounted) _syncTokenWithBackend(ctx, newToken);
      });
    }

    FirebaseMessaging.onMessage.listen((RemoteMessage message) {
      final type = (message.data['type'] ?? '').toString().toLowerCase();
      final activeContext = rootNavigatorKey.currentContext ?? context;

      if (!isPushAllowedForTypeSync(type)) {
        if (activeContext.mounted) {
          _refreshDataOnlyForType(activeContext, type);
        }
        return;
      }

      _showRichNotification(message);

      if (activeContext.mounted) {
        _refreshProviderForType(activeContext, type);

        final notification = message.notification;
        final data = Map<String, dynamic>.from(message.data);
        final title = notification?.title ?? data['title']?.toString() ?? 'New Notification!';
        final body = notification?.body ?? data['body']?.toString() ?? '';
        final entityKey = _extractDedupeKey(data) ?? 'fcm:${message.messageId ?? title.hashCode}';

        _showInAppBanner(
          dedupeKey: entityKey,
          title: title,
          body: body,
          data: data,
          toastType: type.contains('cancel')
              ? ToastificationType.error
              : (type.contains('contact') || type.contains('support')
                  ? ToastificationType.info
                  : ToastificationType.success),
        );
      }
    });

    FirebaseMessaging.onMessageOpenedApp.listen(_handleNotificationOpen);

    final initialMessage = await _fcm.getInitialMessage();
    if (initialMessage != null) {
      WidgetsBinding.instance.addPostFrameCallback((_) => _handleNotificationOpen(initialMessage));
    }
  }

  static void _refreshDataOnlyForType(BuildContext ctx, String type) {
    if (!ctx.mounted) return;
    try {
      if (type.contains('order')) {
        Provider.of<OrderProvider>(ctx, listen: false).fetchOrders(force: true);
      } else if (type.contains('reservation')) {
        Provider.of<ReservationProvider>(ctx, listen: false).fetchReservations(force: true);
      } else if (type.contains('catering')) {
        Provider.of<CateringProvider>(ctx, listen: false).fetchEnquiries(force: true);
      } else if (type.contains('contact') || type.contains('support')) {
        Provider.of<SupportMessagesProvider>(ctx, listen: false).fetchMessages();
      }
    } catch (_) {}
  }

  static void _refreshProviderForType(BuildContext ctx, String type) {
    if (!ctx.mounted) return;
    _refreshDataOnlyForType(ctx, type);
    try {
      Provider.of<NotificationProvider>(ctx, listen: false).fetchNotifications();
    } catch (_) {}
  }

  void _registerRealtimeListeners() {
    if (_socketListenersRegistered) return;
    _socketListenersRegistered = true;

    final socket = SocketService();

    socket.on('restaurant_settings_updated', (raw) {
      final payload = _decodeSocketMap(raw);
      if (payload == null) return;
      final notifRaw = payload['notificationSettings'];
      if (notifRaw is Map) {
        syncPreferencesFromSettingsMap(Map<String, dynamic>.from(notifRaw));
      }
      final ctx = rootNavigatorKey.currentContext;
      if (ctx != null && ctx.mounted) {
        try {
          Provider.of<RestaurantProvider>(ctx, listen: false).fetchMyRestaurant();
        } catch (_) {}
      }
    });

    socket.on('new_contact_message', (raw) {
      final payload = _decodeSocketMap(raw);
      if (payload == null) return;
      final id = (payload['_id'] ?? payload['id'])?.toString() ?? '';
      final name = payload['name']?.toString() ?? 'Customer';
      final subject = payload['subject']?.toString() ?? '';
      final messageText = payload['message']?.toString() ?? '';
      final inquiryType = payload['inquiryType']?.toString() ?? 'general';
      final snippet = messageText.length > 90 ? '${messageText.substring(0, 90)}...' : messageText;
      final subjectPrefix =
          subject.isNotEmpty && subject != 'General Inquiry' ? '$subject — ' : '';

      final data = <String, dynamic>{
        'type': 'contact_new',
        'entityType': 'contact_message',
        if (id.isNotEmpty) 'entityId': id,
        'inquiryType': inquiryType,
        'actionUrl': '/support-messages',
        'title': 'New Support Message 💬',
        'body': '$name: "$subjectPrefix$snippet"',
      };

      final ctx = rootNavigatorKey.currentContext;
      final bool pushAllowed = isPushAllowedForTypeSync('contact_new');
      if (ctx != null && ctx.mounted) {
        if (pushAllowed) {
          _refreshProviderForType(ctx, 'contact_new');
        } else {
          _refreshDataOnlyForType(ctx, 'contact_new');
        }
      }
      if (!pushAllowed) return;

      _showInAppBanner(
        dedupeKey: id.isNotEmpty ? 'contact_new:$id' : 'contact:${DateTime.now().millisecondsSinceEpoch}',
        title: data['title'] as String,
        body: data['body'] as String,
        data: data,
        toastType: ToastificationType.info,
      );
      Future.delayed(const Duration(seconds: 2), () {
        showRichNotificationFromData(data);
      });
    });

    socket.on('contact_message_deleted', (_) {
      final ctx = rootNavigatorKey.currentContext;
      if (ctx != null && ctx.mounted) {
        try {
          Provider.of<SupportMessagesProvider>(ctx, listen: false).fetchMessages();
        } catch (_) {}
      }
    });

    socket.on('new_catering', (raw) {
      final payload = _decodeSocketMap(raw);
      if (payload == null) return;
      final id = (payload['_id'] ?? payload['id'])?.toString() ?? '';
      final customerName = payload['customerName']?.toString() ?? 'Customer';
      final eventType = payload['eventType']?.toString() ?? 'Event';
      final guestCount = payload['guestCount']?.toString() ?? '';

      final data = <String, dynamic>{
        'type': 'catering_new',
        'entityType': 'catering',
        if (id.isNotEmpty) 'entityId': id,
        'actionUrl': id.isNotEmpty ? '/catering/$id' : '/catering',
        'title': 'New Catering Inquiry 🍱',
        'body':
            '$customerName inquired for a $eventType${guestCount.isNotEmpty ? ' for $guestCount guests' : ''}.',
      };

      final ctx = rootNavigatorKey.currentContext;
      final bool pushAllowed = isPushAllowedForTypeSync('catering_new');
      if (ctx != null && ctx.mounted) {
        if (pushAllowed) {
          _refreshProviderForType(ctx, 'catering_new');
        } else {
          _refreshDataOnlyForType(ctx, 'catering_new');
        }
      }
      if (!pushAllowed) return;

      _showInAppBanner(
        dedupeKey: id.isNotEmpty ? 'catering_new:$id' : 'catering:${DateTime.now().millisecondsSinceEpoch}',
        title: data['title'] as String,
        body: data['body'] as String,
        data: data,
      );
      Future.delayed(const Duration(seconds: 2), () {
        showRichNotificationFromData(data);
      });
    });

    socket.on('new_reservation', (raw) {
      final payload = _decodeSocketMap(raw);
      if (payload == null) return;
      final id = (payload['_id'] ?? payload['id'])?.toString() ?? '';
      final customerName = payload['customerName']?.toString() ?? 'Customer';
      final partySize = payload['partySize']?.toString() ?? '';
      final date = payload['date']?.toString() ?? '';
      final time = payload['time']?.toString() ?? '';

      final data = <String, dynamic>{
        'type': 'reservation_new',
        'entityType': 'reservation',
        if (id.isNotEmpty) 'entityId': id,
        if (date.isNotEmpty) 'date': date,
        'actionUrl': id.isNotEmpty ? '/reservations/$id' : '/reservations',
        'title': 'New Reservation Request 📅',
        'body':
            '$customerName requested a table${partySize.isNotEmpty ? ' for $partySize' : ''}${date.isNotEmpty ? ' on $date' : ''}${time.isNotEmpty ? ' at $time' : ''}.',
      };

      final ctx = rootNavigatorKey.currentContext;
      final bool pushAllowed = isPushAllowedForTypeSync('reservation_new');
      if (ctx != null && ctx.mounted) {
        if (pushAllowed) {
          _refreshProviderForType(ctx, 'reservation_new');
        } else {
          _refreshDataOnlyForType(ctx, 'reservation_new');
        }
      }
      if (!pushAllowed) return;

      _showInAppBanner(
        dedupeKey: id.isNotEmpty ? 'reservation_new:$id' : 'reservation:${DateTime.now().millisecondsSinceEpoch}',
        title: data['title'] as String,
        body: data['body'] as String,
        data: data,
      );
      Future.delayed(const Duration(seconds: 2), () {
        showRichNotificationFromData(data);
      });
    });

    socket.on('new_notification', (_) {
      final ctx = rootNavigatorKey.currentContext;
      if (ctx != null && ctx.mounted) {
        try {
          Provider.of<NotificationProvider>(ctx, listen: false).fetchNotifications();
        } catch (_) {}
      }
    });
  }

  static Map<String, dynamic>? _decodeSocketMap(dynamic raw) {
    try {
      if (raw == null) return null;
      if (raw is Map<String, dynamic>) return raw;
      if (raw is Map) return Map<String, dynamic>.from(raw);
      if (raw is String) {
        final decoded = jsonDecode(raw);
        if (decoded is Map) return Map<String, dynamic>.from(decoded);
      } else if (raw is List && raw.isNotEmpty) {
        return _decodeSocketMap(raw.first);
      }
    } catch (_) {}
    return null;
  }

  static String? _extractDedupeKey(Map<String, dynamic> data) {
    final type = (data['type'] ?? '').toString().toLowerCase();
    String? extractedOrderId = data['orderId']?.toString();
    final actionUrl = data['actionUrl']?.toString() ?? '';
    if ((extractedOrderId == null || extractedOrderId.isEmpty) &&
        actionUrl.startsWith('/orders/')) {
      extractedOrderId = actionUrl.split('/').last;
    }

    if ((type == 'new_order' || type == 'order_cancelled') &&
        extractedOrderId != null &&
        extractedOrderId.isNotEmpty) {
      return '$type:$extractedOrderId';
    }

    final entityId = data['entityId']?.toString() ?? '';
    if (entityId.isNotEmpty && type.isNotEmpty) {
      return '$type:$entityId';
    }

    if (actionUrl.contains('/')) {
      final seg = actionUrl.split('/').last;
      if (seg.isNotEmpty && seg != 'support-messages' && seg != 'reservations' && seg != 'catering') {
        return '$type:$seg';
      }
    }

    final notifId = data['notificationId']?.toString() ?? '';
    if (notifId.isNotEmpty) {
      return 'notif:$notifId';
    }
    return null;
  }

  // Exposed globally so the background handler in main.dart and socket fallbacks can call it
  static Future<void> showRichNotificationFromData(Map<String, dynamic> data) async {
    final String rawType = (data['type'] ?? 'new_order').toString().toLowerCase();
    if (!(await isPushAllowedForTypeAsync(rawType))) {
      return;
    }

    final FlutterLocalNotificationsPlugin localNotifications = FlutterLocalNotificationsPlugin();

    // Ensure plugin is initialized even when invoked in a fresh background isolate
    try {
      const AndroidInitializationSettings androidInit =
          AndroidInitializationSettings('@drawable/ic_notification');
      const DarwinInitializationSettings iosInit = DarwinInitializationSettings();
      const InitializationSettings initSettings =
          InitializationSettings(android: androidInit, iOS: iosInit);
      await localNotifications.initialize(
        settings: initSettings,
        onDidReceiveBackgroundNotificationResponse: _notificationTapBackground,
      );
    } catch (e) {
      debugPrint('Background localNotifications init warning: $e');
    }

    final androidImplementation = localNotifications
        .resolvePlatformSpecificImplementation<AndroidFlutterLocalNotificationsPlugin>();
    if (androidImplementation != null) {
      await androidImplementation.createNotificationChannel(_channel);
      await androidImplementation.createNotificationChannel(_alertsChannel);
    }

    final String title = data['title']?.toString() ?? 'New Notification!';
    final String body = data['body']?.toString() ?? '';
    final String? imageUrl = (data['image'] ?? data['imageUrl'])?.toString();
    final String type = (data['type'] ?? 'new_order').toString().toLowerCase();
    final bool isOrder = type.contains('order') && !type.contains('cancel');
    final bool isReservation = type.contains('reservation');
    final bool isCatering = type.contains('catering');
    final bool isSupport = type.contains('contact') || type.contains('support');

    String? extractedOrderId = data['orderId']?.toString();
    if ((extractedOrderId == null || extractedOrderId.isEmpty) && data['actionUrl'] != null) {
      final actionUrl = data['actionUrl'].toString();
      if (actionUrl.startsWith('/orders/')) {
        extractedOrderId = actionUrl.split('/').last;
      }
    }

    // Deduplicate within the same isolate so Socket.IO + FCM never double-notify
    final dedupeKey = _extractDedupeKey(data);
    if (dedupeKey != null) {
      if (_notifiedEntityKeys.contains(dedupeKey)) {
        return;
      }
      _recordKey(_notifiedEntityKeys, dedupeKey);
    }

    ByteArrayAndroidBitmap? largeIconBitmap;
    StyleInformation styleInformation = BigTextStyleInformation(
      body,
      htmlFormatBigText: true,
      contentTitle: '<b>$title</b>',
      htmlFormatContentTitle: true,
    );

    if (imageUrl != null && imageUrl.isNotEmpty) {
      try {
        final response =
            await http.get(Uri.parse(imageUrl)).timeout(const Duration(seconds: 4));
        if (response.statusCode == 200) {
          final imageBytes = response.bodyBytes;
          largeIconBitmap = ByteArrayAndroidBitmap(imageBytes);
          styleInformation = BigPictureStyleInformation(
            ByteArrayAndroidBitmap(imageBytes),
            largeIcon: ByteArrayAndroidBitmap(imageBytes),
            contentTitle: '<b>$title</b>',
            htmlFormatContentTitle: true,
            summaryText: body,
            htmlFormatSummaryText: true,
          );
        }
      } catch (e) {
        debugPrint('Error downloading background image: $e');
      }
    }

    int notificationId = data.hashCode;
    if (extractedOrderId != null && extractedOrderId.isNotEmpty) {
      notificationId = extractedOrderId.hashCode;
    } else if (data['entityId'] != null && data['entityId'].toString().isNotEmpty) {
      notificationId = data['entityId'].toString().hashCode;
    } else if (data['notificationId'] != null) {
      notificationId = data['notificationId'].toString().hashCode;
    }

    final List<AndroidNotificationAction> actions = [];
    if (isOrder) {
      actions.add(const AndroidNotificationAction('view_order', 'View Order', showsUserInterface: true));
    } else if (isReservation) {
      actions.add(const AndroidNotificationAction('view_reservation', 'View Reservation', showsUserInterface: true));
    } else if (isCatering) {
      actions.add(const AndroidNotificationAction('view_catering', 'View Inquiry', showsUserInterface: true));
    } else if (isSupport) {
      actions.add(const AndroidNotificationAction('view_support', 'View Message', showsUserInterface: true));
    }

    final activeChannel = isOrder ? _channel : _alertsChannel;

    await localNotifications.show(
      id: notificationId,
      title: title,
      body: body,
      notificationDetails: NotificationDetails(
        android: AndroidNotificationDetails(
          activeChannel.id,
          activeChannel.name,
          channelDescription: activeChannel.description,
          icon: '@drawable/ic_notification',
          largeIcon: largeIconBitmap,
          color: const Color(0xFFDC2626),
          styleInformation: styleInformation,
          importance: Importance.max,
          priority: Priority.high,
          playSound: true,
          sound: const RawResourceAndroidNotificationSound('new_order_sound'),
          audioAttributesUsage:
              isOrder ? AudioAttributesUsage.alarm : AudioAttributesUsage.notification,
          fullScreenIntent: isOrder,
          additionalFlags: isOrder ? Int32List.fromList(<int>[4]) : null,
          actions: actions.isNotEmpty ? actions : null,
        ),
        iOS: const DarwinNotificationDetails(
          presentAlert: true,
          presentBadge: true,
          presentSound: true,
          sound: 'new_order_sound.wav',
        ),
      ),
      payload: jsonEncode(data),
    );
  }

  Future<void> _showRichNotification(RemoteMessage message) async {
    final notification = message.notification;
    final data = message.data;

    final mergedData = Map<String, dynamic>.from(data);
    if (notification != null) {
      mergedData['title'] = notification.title ?? mergedData['title'];
      mergedData['body'] = notification.body ?? mergedData['body'];
      if (notification.android?.imageUrl != null) {
        mergedData['image'] = notification.android?.imageUrl;
      }
    }

    await showRichNotificationFromData(mergedData);
  }

  void _onNotificationTap(NotificationResponse response) {
    if (response.payload == null || response.payload!.isEmpty) {
      _navigateFromDataStatic({});
      return;
    }
    try {
      final data = jsonDecode(response.payload!) as Map<String, dynamic>;
      _navigateFromDataStatic(data);
    } catch (e) {
      debugPrint('Error parsing notification payload: $e');
      _navigateFromDataStatic({});
    }
  }

  void _handleNotificationOpen(RemoteMessage message) {
    _navigateFromDataStatic(message.data);
  }

  static void _navigateFromDataStatic(Map<String, dynamic> data) {
    final context = rootNavigatorKey.currentContext;
    if (context == null) return;

    final type = (data['type'] ?? '').toString().toLowerCase();
    final url = (data['actionUrl'] ?? '').toString();
    final orderId = data['orderId']?.toString() ?? '';

    String id = orderId;
    if (id.isEmpty && data['entityId'] != null) {
      id = data['entityId'].toString();
    }
    if (id.isEmpty && url.isNotEmpty) {
      final segments = url.split('/');
      if (segments.isNotEmpty) {
        id = segments.last;
      }
    }

    if (type.contains('contact') ||
        type.contains('support') ||
        url.contains('support') ||
        url.contains('messages')) {
      context.push('/support-messages');
    } else if (type.contains('reservation') || url.contains('reservation')) {
      final params = <String, String>{};
      if (id.isNotEmpty) params['id'] = id;
      final date = data['date']?.toString() ?? '';
      if (date.isNotEmpty) params['date'] = date;
      context.push(
        Uri(
          path: '/reservations',
          queryParameters: params.isEmpty ? null : params,
        ).toString(),
      );
    } else if (type.contains('catering') || url.contains('catering')) {
      context.push('/catering');
    } else if (type.contains('order')) {
      if (id.isNotEmpty && id.length == 24) {
        context.push('/order-details/$id');
      } else {
        context.push('/live-orders');
      }
    } else {
      context.push('/live-orders');
    }
  }

  void _syncTokenWithBackend(BuildContext context, String token) {
    Future.microtask(() async {
      if (!context.mounted) return;
      final authProvider = Provider.of<AuthProvider>(context, listen: false);
      if (authProvider.isAuthenticated || authProvider.user != null) {
        try {
          final response = await http.post(
            Uri.parse('${ApiService.baseUrl}/api/auth/me/fcm-token'),
            headers: ApiService.buildHeaders(),
            body: jsonEncode({'fcmToken': token}),
          );
          debugPrint('FCM Token sync response: ${response.statusCode} - ${response.body}');
        } catch (e) {
          debugPrint('Failed to update merchant FCM token: $e');
        }
      }
    });
  }
}
