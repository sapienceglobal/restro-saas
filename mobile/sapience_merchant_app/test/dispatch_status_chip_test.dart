import 'package:flutter/material.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:merchant_mobile/models/order_model.dart';
import 'package:merchant_mobile/widgets/live_orders/dispatch_status_chip.dart';

OrderModel createTestOrder({
  required String dispatchStatus,
  DateTime? dispatchAt,
  String orderType = 'delivery',
}) {
  return OrderModel(
    id: 'test_order_1',
    orderNumber: 'ORD-101',
    status: 'accepted',
    customerName: 'John Doe',
    customerPhone: '1234567890',
    orderType: orderType,
    total: 25.50,
    createdAt: DateTime.now(),
    items: [],
    dispatchStatus: dispatchStatus,
    dispatchAt: dispatchAt,
  );
}

Widget buildTestableWidget(Widget child, {double width = 360, double textScale = 1.0}) {
  return MaterialApp(
    home: MediaQuery(
      data: MediaQueryData(
        size: Size(width, 800),
        textScaler: TextScaler.linear(textScale),
      ),
      child: Scaffold(
        body: Center(
          child: SizedBox(
            width: width,
            child: child,
          ),
        ),
      ),
    ),
  );
}

void main() {
  testWidgets('DispatchStatusChip: displays scheduled countdown', (tester) async {
    final futureTime = DateTime.now().add(const Duration(minutes: 15, seconds: 30));
    final order = createTestOrder(
      dispatchStatus: 'scheduled',
      dispatchAt: futureTime,
    );

    await tester.pumpWidget(buildTestableWidget(DispatchStatusChip(order: order)));
    await tester.pump();

    expect(find.byIcon(Icons.timer_outlined), findsOneWidget);
    expect(find.textContaining('Rider request in'), findsOneWidget);
  });

  testWidgets('DispatchStatusChip: displays dispatching state with spinner', (tester) async {
    final order = createTestOrder(dispatchStatus: 'dispatching');

    await tester.pumpWidget(buildTestableWidget(DispatchStatusChip(order: order)));
    await tester.pump();

    expect(find.byType(CircularProgressIndicator), findsOneWidget);
    expect(find.text('Requesting rider...'), findsOneWidget);
  });

  testWidgets('DispatchStatusChip: displays dispatched state', (tester) async {
    final order = createTestOrder(dispatchStatus: 'dispatched');

    await tester.pumpWidget(buildTestableWidget(DispatchStatusChip(order: order)));
    await tester.pump();

    expect(find.byIcon(Icons.check_circle_outline), findsOneWidget);
    expect(find.text('Rider requested'), findsOneWidget);
  });

  testWidgets('DispatchStatusChip: displays failed state', (tester) async {
    final order = createTestOrder(dispatchStatus: 'failed');

    await tester.pumpWidget(buildTestableWidget(DispatchStatusChip(order: order)));
    await tester.pump();

    expect(find.byIcon(Icons.error_outline), findsOneWidget);
    expect(find.text('Rider request failed'), findsOneWidget);
  });

  testWidgets('DispatchStatusChip: non-delivery order renders empty shrink', (tester) async {
    final order = createTestOrder(
      dispatchStatus: 'scheduled',
      orderType: 'pickup',
    );

    await tester.pumpWidget(buildTestableWidget(DispatchStatusChip(order: order)));
    await tester.pump();

    expect(find.textContaining('Rider request'), findsNothing);
  });

  testWidgets('DispatchStatusChip: no RenderFlex overflow at 320dp width and 1.2 text scale', (tester) async {
    final futureTime = DateTime.now().add(const Duration(hours: 1, minutes: 25));
    final order = createTestOrder(
      dispatchStatus: 'scheduled',
      dispatchAt: futureTime,
    );

    // 320dp narrow viewport + 1.2 text scale factor
    await tester.pumpWidget(
      buildTestableWidget(
        DispatchStatusChip(order: order),
        width: 320,
        textScale: 1.2,
      ),
    );
    await tester.pump();

    expect(tester.takeException(), isNull);
    expect(find.textContaining('Rider request in'), findsOneWidget);
  });
}
