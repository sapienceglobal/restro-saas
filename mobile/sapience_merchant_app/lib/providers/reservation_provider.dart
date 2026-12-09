import 'dart:convert';
import 'package:flutter/material.dart';
import 'package:shared_preferences/shared_preferences.dart';
import '../models/reservation_model.dart';
import '../services/api_service.dart';

class ReservationProvider extends ChangeNotifier {
  List<ReservationModel> _reservations = [];
  bool _isLoading = false;
  bool _isInitialized = false;
  String? _error;
  String? _restaurantId;

  List<ReservationModel> get reservations => _reservations;
  bool get isLoading => _isLoading;
  String? get error => _error;

  Future<String?> _resolveRestaurantId() async {
    if (_restaurantId != null && _restaurantId!.isNotEmpty) {
      return _restaurantId;
    }

    try {
      final prefs = await SharedPreferences.getInstance();
      final cachedId = prefs.getString('restaurantId');
      if (cachedId != null && cachedId.isNotEmpty) {
        _restaurantId = cachedId;
        return _restaurantId;
      }
      final userStr = prefs.getString('user');
      if (userStr != null) {
        final decodedUser = jsonDecode(userStr);
        final uRestId = decodedUser['restaurantId'] is Map
            ? (decodedUser['restaurantId']['_id'] ?? decodedUser['restaurantId']['id'])?.toString()
            : decodedUser['restaurantId']?.toString();
        if (uRestId != null && uRestId.isNotEmpty) {
          _restaurantId = uRestId;
          await prefs.setString('restaurantId', uRestId);
          return _restaurantId;
        }
      }
    } catch (e) {
      debugPrint('[ReservationProvider] Error reading restaurantId from prefs: $e');
    }

    try {
      final res = await ApiService.get('/api/restaurants/merchant/my');
      final decoded = jsonDecode(res.body);
      if (decoded != null && decoded['data'] != null) {
        final id = decoded['data']['_id']?.toString();
        if (id != null && id.isNotEmpty) {
          _restaurantId = id;
          return _restaurantId;
        }
      }
    } catch (e) {
      debugPrint('[ReservationProvider] Could not fetch restaurant ID: $e');
    }
    return null;
  }

  Future<void> fetchReservations({bool force = false}) async {
    if (_isInitialized && !force && _reservations.isNotEmpty) return;

    final restId = await _resolveRestaurantId();
    if (restId == null || restId.isEmpty) return;

    _isLoading = _reservations.isEmpty;
    _error = null;
    notifyListeners();

    try {
      final response = await ApiService.get('/api/reservations/restaurant/$restId');
      final decoded = jsonDecode(response.body);
      if (decoded != null && decoded['data'] != null) {
        final List<dynamic> data = decoded['data'];
        _reservations = data.map((json) => ReservationModel.fromJson(json)).toList();

        // Sort descending by date/time
        _reservations.sort((a, b) => b.date.compareTo(a.date));
      }
    } catch (e) {
      _error = 'Failed to load reservations: $e';
    } finally {
      _isLoading = false;
      _isInitialized = true;
      notifyListeners();
    }
  }

  Future<void> createReservation(Map<String, dynamic> data) async {
    try {
      if (_restaurantId == null) {
        try {
          final res = await ApiService.get('/api/restaurants/merchant/my');
          final decoded = jsonDecode(res.body);
          if (decoded != null && decoded['data'] != null) {
            _restaurantId = decoded['data']['_id'];
          }
        } catch (e) {
          debugPrint("Could not fetch restaurant ID: $e");
        }
      }
      if (_restaurantId != null) {
        data['restaurantId'] = _restaurantId;
      }
      final response = await ApiService.post('/api/reservations', data);
      final decoded = jsonDecode(response.body);
      if (decoded != null && decoded['data'] != null) {
        _reservations.insert(0, ReservationModel.fromJson(decoded['data']));
        notifyListeners();
      } else {
        await fetchReservations();
      }
    } catch (e) {
      rethrow;
    }
  }

  Future<void> updateReservation(String id, Map<String, dynamic> data) async {
    try {
      final response = await ApiService.put('/api/reservations/$id', data);
      final decoded = jsonDecode(response.body);
      if (decoded != null && decoded['data'] != null) {
        final updated = ReservationModel.fromJson(decoded['data']);
        final index = _reservations.indexWhere((r) => r.id == id);
        if (index != -1) {
          _reservations[index] = updated;
          notifyListeners();
        }
      } else {
        await fetchReservations();
      }
    } catch (e) {
      rethrow;
    }
  }

  Future<void> updateReservationStatus(String id, String status) async {
    try {
      await ApiService.put('/api/reservations/$id/status', {'status': status});
      
      // Optimistic update
      final index = _reservations.indexWhere((r) => r.id == id);
      if (index != -1) {
        _reservations[index] = _reservations[index].copyWith(status: status);
        notifyListeners();
      }
    } catch (e) {
      rethrow;
    }
  }

  // Derived stats for a given date
  Map<String, dynamic> getStatsForDate(DateTime date) {
    final dateStr = '${date.year}-${date.month.toString().padLeft(2, '0')}-${date.day.toString().padLeft(2, '0')}';
    
    final daysRes = _reservations.where((r) {
      final rDateStr = '${r.date.year}-${r.date.month.toString().padLeft(2, '0')}-${r.date.day.toString().padLeft(2, '0')}';
      return rDateStr == dateStr;
    }).toList();

    int confirmed = 0;
    int pending = 0;
    int cancelled = 0;
    int seated = 0;
    int totalGuests = 0;

    for (var r in daysRes) {
      if (r.status == 'confirmed') confirmed++;
      if (r.status == 'pending') pending++;
      if (r.status == 'cancelled') cancelled++;
      if (r.status == 'seated') seated++;
      totalGuests += r.partySize;
    }

    return {
      'total': daysRes.length,
      'confirmed': confirmed,
      'pending': pending,
      'cancelled': cancelled,
      'seated': seated,
      'totalGuests': totalGuests,
    };
  }
}
