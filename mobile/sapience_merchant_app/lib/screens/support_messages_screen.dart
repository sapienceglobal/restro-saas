import 'package:flutter/material.dart';
import 'package:google_fonts/google_fonts.dart';
import 'package:provider/provider.dart';
import 'package:url_launcher/url_launcher.dart';
import 'package:toastification/toastification.dart';

import '../providers/support_messages_provider.dart';
import '../widgets/app_drawer.dart';
import '../widgets/shared_bottom_nav.dart';

class SupportMessagesScreen extends StatefulWidget {
  const SupportMessagesScreen({super.key});

  @override
  State<SupportMessagesScreen> createState() => _SupportMessagesScreenState();
}

class _SupportMessagesScreenState extends State<SupportMessagesScreen> {
  final TextEditingController _searchController = TextEditingController();
  final Set<String> _deletingIds = {};

  static const Color _primaryRed = Color(0xFF8B0000);
  static const Color _bgGrey = Color(0xFFF8FAFC);
  static const Color _cardBorder = Color(0xFFE2E8F0);

  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addPostFrameCallback((_) {
      context.read<SupportMessagesProvider>().fetchMessages();
    });
  }

  @override
  void dispose() {
    _searchController.dispose();
    super.dispose();
  }

  Future<void> _handleReply(Map<String, dynamic> msg) async {
    final email = msg['email']?.toString() ?? '';
    final subject = 'Re: ${msg['subject'] ?? 'Customer Inquiry'}';
    final body = '\n\n--- Original Inquiry ---\nFrom: ${msg['name']}\nMessage: ${msg['message']}';

    final uri = Uri(
      scheme: 'mailto',
      path: email,
      queryParameters: {
        'subject': subject,
        'body': body,
      },
    );

    try {
      if (await canLaunchUrl(uri)) {
        await launchUrl(uri);
      } else {
        await launchUrl(uri, mode: LaunchMode.externalApplication);
      }

      if (msg['status'] == 'new' && mounted) {
        final provider = context.read<SupportMessagesProvider>();
        await provider.updateMessageStatus(msg['_id'], 'replied');
      }
    } catch (e) {
      if (mounted) {
        toastification.show(
          context: context,
          type: ToastificationType.warning,
          title: const Text('Email Client'),
          description: Text('Could not open default mail client. Replying to: $email'),
          autoCloseDuration: const Duration(seconds: 4),
        );
      }
    }
  }

  Future<bool> _confirmAndDeleteMessage(Map<String, dynamic> msg) async {
    final id = msg['_id']?.toString() ?? '';
    if (id.isEmpty || _deletingIds.contains(id)) return false;

    final senderName = msg['name']?.toString() ?? 'Customer';
    final subject = msg['subject']?.toString() ?? 'Support Inquiry';

    final confirmed = await showDialog<bool>(
      context: context,
      builder: (dialogCtx) => AlertDialog(
        shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(20)),
        insetPadding: const EdgeInsets.symmetric(horizontal: 20, vertical: 24),
        titlePadding: const EdgeInsets.fromLTRB(20, 20, 20, 8),
        contentPadding: const EdgeInsets.fromLTRB(20, 4, 20, 16),
        actionsPadding: const EdgeInsets.fromLTRB(20, 0, 20, 16),
        title: Row(
          children: [
            Container(
              padding: const EdgeInsets.all(8),
              decoration: BoxDecoration(
                color: const Color(0xFFFEE2E2),
                borderRadius: BorderRadius.circular(10),
              ),
              child: const Icon(Icons.delete_outline_rounded, color: Color(0xFFDC2626), size: 20),
            ),
            const SizedBox(width: 12),
            Expanded(
              child: Text(
                'Delete Message?',
                style: GoogleFonts.outfit(
                  fontWeight: FontWeight.bold,
                  fontSize: 18,
                  color: const Color(0xFF111827),
                ),
              ),
            ),
          ],
        ),
        content: ConstrainedBox(
          constraints: const BoxConstraints(maxWidth: 420),
          child: Column(
            mainAxisSize: MainAxisSize.min,
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              Text(
                'This support message will be permanently removed and cannot be undone.',
                style: GoogleFonts.inter(fontSize: 13, color: const Color(0xFF475569), height: 1.45),
              ),
              const SizedBox(height: 12),
              Container(
                width: double.infinity,
                padding: const EdgeInsets.all(12),
                decoration: BoxDecoration(
                  color: const Color(0xFFF8FAFC),
                  borderRadius: BorderRadius.circular(12),
                  border: Border.all(color: _cardBorder),
                ),
                child: Column(
                  crossAxisAlignment: CrossAxisAlignment.start,
                  children: [
                    Text(
                      senderName,
                      style: GoogleFonts.inter(
                        fontWeight: FontWeight.w700,
                        fontSize: 13,
                        color: const Color(0xFF0F172A),
                      ),
                    ),
                    const SizedBox(height: 2),
                    Text(
                      subject,
                      maxLines: 2,
                      overflow: TextOverflow.ellipsis,
                      style: GoogleFonts.inter(fontSize: 12, color: const Color(0xFF64748B)),
                    ),
                  ],
                ),
              ),
            ],
          ),
        ),
        actions: [
          OutlinedButton(
            onPressed: () => Navigator.pop(dialogCtx, false),
            style: OutlinedButton.styleFrom(
              padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 10),
              shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
              side: const BorderSide(color: _cardBorder),
            ),
            child: Text(
              'Cancel',
              style: GoogleFonts.inter(fontWeight: FontWeight.w600, color: const Color(0xFF475569)),
            ),
          ),
          ElevatedButton.icon(
            onPressed: () => Navigator.pop(dialogCtx, true),
            icon: const Icon(Icons.delete_rounded, size: 16, color: Colors.white),
            label: Text(
              'Delete',
              style: GoogleFonts.inter(fontWeight: FontWeight.bold, color: Colors.white),
            ),
            style: ElevatedButton.styleFrom(
              backgroundColor: const Color(0xFFDC2626),
              elevation: 0,
              padding: const EdgeInsets.symmetric(horizontal: 16, vertical: 10),
              shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(10)),
            ),
          ),
        ],
      ),
    );

    if (confirmed != true || !mounted) return false;

    setState(() => _deletingIds.add(id));
    final success = await context.read<SupportMessagesProvider>().deleteMessage(id);

    if (!mounted) return success;
    setState(() => _deletingIds.remove(id));

    toastification.show(
      context: context,
      type: success ? ToastificationType.success : ToastificationType.error,
      title: Text(success ? 'Message Deleted' : 'Delete Failed'),
      description: Text(
        success ? 'Support message removed from inbox.' : 'Could not delete support message.',
      ),
      autoCloseDuration: const Duration(seconds: 3),
    );
    return success;
  }

  void _showDetailModal(Map<String, dynamic> msg) {
    final provider = context.read<SupportMessagesProvider>();
    final isNew = msg['status'] == 'new';

    // Auto mark as read if it was new when viewing detail
    if (isNew) {
      provider.updateMessageStatus(msg['_id'], 'read');
    }

    showModalBottomSheet(
      context: context,
      isScrollControlled: true,
      backgroundColor: Colors.transparent,
      builder: (ctx) => StatefulBuilder(
        builder: (ctx, setModalState) {
          final currentStatus = msg['status']?.toString() ?? 'new';
          final maxHeight = MediaQuery.sizeOf(ctx).height * 0.85;

          DateTime? createdAt;
          if (msg['createdAt'] != null) {
            createdAt = DateTime.tryParse(msg['createdAt'].toString());
          }
          final dateStr = createdAt != null
              ? '${createdAt.month}/${createdAt.day}/${createdAt.year} at ${createdAt.hour % 12 == 0 ? 12 : createdAt.hour % 12}:${createdAt.minute.toString().padLeft(2, '0')} ${createdAt.hour >= 12 ? 'PM' : 'AM'}'
              : 'Recent';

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
                child: Column(
                  children: [
                    // Modal Handle & Header
                    Padding(
                      padding: const EdgeInsets.fromLTRB(20, 16, 12, 12),
                      child: Row(
                        children: [
                          Container(
                            padding: const EdgeInsets.all(8),
                            decoration: BoxDecoration(
                              color: _primaryRed.withValues(alpha: 0.1),
                              shape: BoxShape.circle,
                            ),
                            child: const Icon(Icons.mail_outline_rounded, color: _primaryRed, size: 20),
                          ),
                          const SizedBox(width: 12),
                          Expanded(
                            child: Column(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                Text(
                                  'Customer Inquiry',
                                  style: GoogleFonts.inter(
                                    fontWeight: FontWeight.bold,
                                    fontSize: 16,
                                    color: const Color(0xFF111827),
                                  ),
                                ),
                                Text(
                                  'Received: $dateStr',
                                  style: GoogleFonts.inter(fontSize: 11, color: const Color(0xFF64748B)),
                                  overflow: TextOverflow.ellipsis,
                                ),
                              ],
                            ),
                          ),
                          IconButton(
                            tooltip: 'Delete message',
                            icon: const Icon(Icons.delete_outline_rounded, color: Color(0xFFDC2626)),
                            onPressed: () async {
                              final deleted = await _confirmAndDeleteMessage(msg);
                              if (deleted && ctx.mounted) {
                                Navigator.pop(ctx);
                              }
                            },
                          ),
                          IconButton(
                            tooltip: 'Close',
                            icon: const Icon(Icons.close, color: Color(0xFF64748B)),
                            onPressed: () => Navigator.pop(ctx),
                          ),
                        ],
                      ),
                    ),
                    const Divider(height: 1),

                    // Body
                    Expanded(
                      child: ListView(
                        padding: const EdgeInsets.all(20),
                        children: [
                          // Sender Card
                          Container(
                            padding: const EdgeInsets.all(16),
                            decoration: BoxDecoration(
                              color: const Color(0xFFF8FAFC),
                              borderRadius: BorderRadius.circular(14),
                              border: Border.all(color: _cardBorder),
                            ),
                            child: Row(
                              crossAxisAlignment: CrossAxisAlignment.start,
                              children: [
                                CircleAvatar(
                                  radius: 22,
                                  backgroundColor: _primaryRed.withValues(alpha: 0.12),
                                  child: Text(
                                    (msg['name']?.toString().isNotEmpty == true)
                                        ? msg['name'][0].toUpperCase()
                                        : 'C',
                                    style: GoogleFonts.outfit(
                                      fontWeight: FontWeight.bold,
                                      color: _primaryRed,
                                      fontSize: 18,
                                    ),
                                  ),
                                ),
                                const SizedBox(width: 12),
                                Expanded(
                                  child: Column(
                                    crossAxisAlignment: CrossAxisAlignment.start,
                                    children: [
                                      Wrap(
                                        spacing: 8,
                                        runSpacing: 6,
                                        crossAxisAlignment: WrapCrossAlignment.center,
                                        children: [
                                          Text(
                                            msg['name']?.toString() ?? 'Customer',
                                            style: GoogleFonts.inter(
                                              fontWeight: FontWeight.bold,
                                              fontSize: 15,
                                              color: const Color(0xFF111827),
                                            ),
                                          ),
                                          _buildStatusBadge(currentStatus),
                                        ],
                                      ),
                                      const SizedBox(height: 3),
                                      Text(
                                        msg['email']?.toString() ?? '',
                                        style: GoogleFonts.inter(
                                          fontSize: 12.5,
                                          color: const Color(0xFF64748B),
                                        ),
                                      ),
                                      if ((msg['phone']?.toString() ?? '').isNotEmpty) ...[
                                        const SizedBox(height: 2),
                                        Text(
                                          msg['phone'].toString(),
                                          style: GoogleFonts.inter(
                                            fontSize: 12,
                                            fontWeight: FontWeight.w600,
                                            color: _primaryRed,
                                          ),
                                        ),
                                      ],
                                      const SizedBox(height: 8),
                                      _buildInquiryTypeBadge(msg['inquiryType']?.toString()),
                                    ],
                                  ),
                                ),
                              ],
                            ),
                          ),
                          const SizedBox(height: 18),

                          // Subject
                          Text(
                            'Subject',
                            style: GoogleFonts.inter(
                              fontSize: 12,
                              fontWeight: FontWeight.bold,
                              color: const Color(0xFF64748B),
                            ),
                          ),
                          const SizedBox(height: 4),
                          Text(
                            msg['subject']?.toString() ?? 'No Subject',
                            style: GoogleFonts.inter(
                              fontWeight: FontWeight.bold,
                              fontSize: 17,
                              color: const Color(0xFF1E293B),
                            ),
                          ),
                          const SizedBox(height: 16),

                          // Message Body
                          Text(
                            'Message',
                            style: GoogleFonts.inter(
                              fontSize: 12,
                              fontWeight: FontWeight.bold,
                              color: const Color(0xFF64748B),
                            ),
                          ),
                          const SizedBox(height: 6),
                          Container(
                            padding: const EdgeInsets.all(16),
                            decoration: BoxDecoration(
                              color: Colors.white,
                              borderRadius: BorderRadius.circular(12),
                              border: Border.all(color: _cardBorder),
                            ),
                            child: Text(
                              msg['message']?.toString() ?? '',
                              style: GoogleFonts.inter(
                                fontSize: 14,
                                color: const Color(0xFF334155),
                                height: 1.5,
                              ),
                            ),
                          ),
                          const SizedBox(height: 20),

                          // Status changer pills (responsive Wrap prevents narrow-screen overflow)
                          Text(
                            'Change Status',
                            style: GoogleFonts.inter(
                              fontSize: 12,
                              fontWeight: FontWeight.bold,
                              color: const Color(0xFF64748B),
                            ),
                          ),
                          const SizedBox(height: 8),
                          Wrap(
                            spacing: 8,
                            runSpacing: 8,
                            children: [
                              _buildStatusPill(msg, 'new', 'Mark as New', currentStatus, setModalState),
                              _buildStatusPill(msg, 'read', 'Mark as Read', currentStatus, setModalState),
                              _buildStatusPill(msg, 'replied', 'Mark as Replied', currentStatus, setModalState),
                            ],
                          ),
                        ],
                      ),
                    ),

                    // Footer Actions (Delete + Close + Reply)
                    SafeArea(
                      top: false,
                      child: Container(
                        padding: const EdgeInsets.all(16),
                        decoration: const BoxDecoration(
                          color: Colors.white,
                          border: Border(top: BorderSide(color: Color(0xFFF1F5F9))),
                        ),
                        child: Row(
                          children: [
                            OutlinedButton(
                              onPressed: () async {
                                final deleted = await _confirmAndDeleteMessage(msg);
                                if (deleted && ctx.mounted) {
                                  Navigator.pop(ctx);
                                }
                              },
                              style: OutlinedButton.styleFrom(
                                foregroundColor: const Color(0xFFDC2626),
                                side: const BorderSide(color: Color(0xFFFECACA)),
                                backgroundColor: const Color(0xFFFEF2F2),
                                padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 14),
                                minimumSize: const Size(44, 44),
                                shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
                              ),
                              child: const Icon(Icons.delete_outline_rounded, size: 18),
                            ),
                            const SizedBox(width: 10),
                            Expanded(
                              child: OutlinedButton(
                                onPressed: () => Navigator.pop(ctx),
                                style: OutlinedButton.styleFrom(
                                  padding: const EdgeInsets.symmetric(vertical: 14),
                                  shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
                                ),
                                child: Text(
                                  'Close',
                                  style: GoogleFonts.inter(
                                    fontWeight: FontWeight.bold,
                                    color: const Color(0xFF475569),
                                  ),
                                ),
                              ),
                            ),
                            const SizedBox(width: 10),
                            Expanded(
                              flex: 2,
                              child: ElevatedButton.icon(
                                onPressed: () {
                                  Navigator.pop(ctx);
                                  _handleReply(msg);
                                },
                                icon: const Icon(Icons.reply_rounded, color: Colors.white, size: 18),
                                label: Text(
                                  'Reply via Email',
                                  maxLines: 1,
                                  overflow: TextOverflow.ellipsis,
                                  style: GoogleFonts.inter(
                                    fontWeight: FontWeight.bold,
                                    color: Colors.white,
                                    fontSize: 13.5,
                                  ),
                                ),
                                style: ElevatedButton.styleFrom(
                                  backgroundColor: const Color(0xFF0F172A),
                                  padding: const EdgeInsets.symmetric(vertical: 14, horizontal: 10),
                                  shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(12)),
                                ),
                              ),
                            ),
                          ],
                        ),
                      ),
                    ),
                  ],
                ),
              ),
            ),
          );
        },
      ),
    );
  }

  Widget _buildStatusPill(
    Map<String, dynamic> msg,
    String targetStatus,
    String label,
    String currentStatus,
    StateSetter setModalState,
  ) {
    final isSelected = currentStatus == targetStatus;
    return InkWell(
      onTap: () async {
        final provider = context.read<SupportMessagesProvider>();
        final success = await provider.updateMessageStatus(msg['_id'], targetStatus);
        if (success) {
          setModalState(() {
            msg['status'] = targetStatus;
          });
        }
      },
      borderRadius: BorderRadius.circular(8),
      child: Container(
        padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 8),
        decoration: BoxDecoration(
          color: isSelected ? const Color(0xFF0F172A) : const Color(0xFFF1F5F9),
          borderRadius: BorderRadius.circular(8),
        ),
        child: Text(
          label,
          style: GoogleFonts.inter(
            fontSize: 11.5,
            fontWeight: FontWeight.bold,
            color: isSelected ? Colors.white : const Color(0xFF475569),
          ),
        ),
      ),
    );
  }

  @override
  Widget build(BuildContext context) {
    final support = context.watch<SupportMessagesProvider>();
    final query = _searchController.text.toLowerCase().trim();

    final filtered = support.messages.where((msg) {
      if (query.isNotEmpty) {
        final name = msg['name']?.toString().toLowerCase() ?? '';
        final email = msg['email']?.toString().toLowerCase() ?? '';
        final subject = msg['subject']?.toString().toLowerCase() ?? '';
        final message = msg['message']?.toString().toLowerCase() ?? '';

        return name.contains(query) ||
            email.contains(query) ||
            subject.contains(query) ||
            message.contains(query);
      }
      return true;
    }).toList();

    return Scaffold(
      backgroundColor: _bgGrey,
      appBar: AppBar(
        title: Column(
          children: [
            Text(
              'Support Messages',
              style: GoogleFonts.outfit(
                color: const Color(0xFF111827),
                fontSize: 20,
                fontWeight: FontWeight.bold,
              ),
            ),
            Text(
              'Customer Inquiries & Support Tickets',
              style: GoogleFonts.inter(
                color: const Color(0xFF6B7280),
                fontSize: 11,
                fontWeight: FontWeight.w500,
              ),
            ),
          ],
        ),
        backgroundColor: Colors.white,
        elevation: 0.5,
        centerTitle: true,
        iconTheme: const IconThemeData(color: Color(0xFF111827)),
        actions: [
          IconButton(
            icon: const Icon(Icons.refresh_rounded, color: Color(0xFF475569)),
            tooltip: 'Refresh',
            onPressed: () => support.fetchMessages(),
          ),
        ],
      ),
      drawer: const AppDrawer(),
      body: support.isLoading
          ? const Center(
              child: Column(
                mainAxisSize: MainAxisSize.min,
                children: [
                  CircularProgressIndicator(color: _primaryRed),
                  SizedBox(height: 16),
                  Text('Loading support messages...', style: TextStyle(color: Color(0xFF64748B))),
                ],
              ),
            )
          : RefreshIndicator(
              color: _primaryRed,
              onRefresh: () => support.fetchMessages(),
              child: LayoutBuilder(
                builder: (context, constraints) {
                  final maxWidth = constraints.maxWidth;
                  return Center(
                    child: ConstrainedBox(
                      constraints: const BoxConstraints(maxWidth: 1100),
                      child: ListView(
                        padding: EdgeInsets.all(maxWidth >= 600 ? 20 : 16),
                        children: [
                          // 4 Stat Cards (2 cols on phones, 4 cols on tablet+)
                          _buildStatsGrid(support, maxWidth),
                          const SizedBox(height: 18),

                          // Search & Filter Header
                          _buildSearchAndFilters(support),
                          const SizedBox(height: 14),

                          // Messages Feed
                          if (filtered.isEmpty)
                            Container(
                              padding: const EdgeInsets.symmetric(vertical: 48, horizontal: 20),
                              decoration: BoxDecoration(
                                color: Colors.white,
                                borderRadius: BorderRadius.circular(16),
                                border: Border.all(color: _cardBorder),
                              ),
                              child: Column(
                                children: [
                                  const Icon(Icons.mark_email_read_outlined, size: 44, color: Color(0xFF94A3B8)),
                                  const SizedBox(height: 10),
                                  Text(
                                    'No support messages found',
                                    textAlign: TextAlign.center,
                                    style: GoogleFonts.inter(
                                      fontWeight: FontWeight.bold,
                                      fontSize: 15,
                                      color: const Color(0xFF64748B),
                                    ),
                                  ),
                                  const SizedBox(height: 4),
                                  Text(
                                    'Customer contact inquiries from website & app appear here.',
                                    textAlign: TextAlign.center,
                                    style: GoogleFonts.inter(fontSize: 12, color: const Color(0xFF94A3B8)),
                                  ),
                                ],
                              ),
                            )
                          else
                            ...filtered.map((msg) => _buildMessageCard(msg)),

                          const SizedBox(height: 80),
                        ],
                      ),
                    ),
                  );
                },
              ),
            ),
      bottomNavigationBar: const SharedBottomNav(currentIndex: -1),
    );
  }

  // -------------------------------------------------------------
  // STATS GRID (Responsive: 2 cols mobile, 4 cols tablet+)
  // -------------------------------------------------------------
  Widget _buildStatsGrid(SupportMessagesProvider support, double maxWidth) {
    final int cols = maxWidth >= 720 ? 4 : 2;
    final double ratio = maxWidth >= 720
        ? 1.65
        : (maxWidth < 360 ? 1.25 : 1.45);

    return GridView.count(
      crossAxisCount: cols,
      crossAxisSpacing: 10,
      mainAxisSpacing: 10,
      shrinkWrap: true,
      physics: const NeverScrollableScrollPhysics(),
      childAspectRatio: ratio,
      children: [
        _buildStatTile(
          'Total Messages',
          support.totalMessages.toString(),
          Icons.mail_outline_rounded,
          const Color(0xFF3B82F6),
          const Color(0xFFEFF6FF),
        ),
        _buildStatTile(
          'New Inquiries',
          support.newMessagesCount.toString(),
          Icons.mark_email_unread_rounded,
          const Color(0xFFEA580C),
          const Color(0xFFFFF7ED),
        ),
        _buildStatTile(
          'Replied',
          support.repliedMessagesCount.toString(),
          Icons.check_circle_outline_rounded,
          const Color(0xFF10B981),
          const Color(0xFFECFDF5),
        ),
        _buildStatTile(
          'Read',
          support.readMessagesCount.toString(),
          Icons.drafts_outlined,
          const Color(0xFF64748B),
          const Color(0xFFF8FAFC),
        ),
      ],
    );
  }

  Widget _buildStatTile(String title, String value, IconData icon, Color color, Color bgColor) {
    return Container(
      padding: const EdgeInsets.all(12),
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(14),
        border: Border.all(color: _cardBorder),
        boxShadow: [
          BoxShadow(color: Colors.black.withValues(alpha: 0.02), blurRadius: 4, offset: const Offset(0, 2)),
        ],
      ),
      child: Column(
        crossAxisAlignment: CrossAxisAlignment.start,
        mainAxisAlignment: MainAxisAlignment.spaceBetween,
        children: [
          Row(
            mainAxisAlignment: MainAxisAlignment.spaceBetween,
            children: [
              Expanded(
                child: Text(
                  title,
                  maxLines: 1,
                  overflow: TextOverflow.ellipsis,
                  style: GoogleFonts.inter(
                    fontSize: 11.5,
                    fontWeight: FontWeight.w600,
                    color: const Color(0xFF64748B),
                  ),
                ),
              ),
              const SizedBox(width: 6),
              Container(
                padding: const EdgeInsets.all(5),
                decoration: BoxDecoration(color: bgColor, borderRadius: BorderRadius.circular(6)),
                child: Icon(icon, color: color, size: 16),
              ),
            ],
          ),
          Text(
            value,
            style: GoogleFonts.outfit(
              fontSize: 22,
              fontWeight: FontWeight.bold,
              color: const Color(0xFF111827),
            ),
          ),
        ],
      ),
    );
  }

  // -------------------------------------------------------------
  // SEARCH & FILTERS
  // -------------------------------------------------------------
  Widget _buildSearchAndFilters(SupportMessagesProvider support) {
    return Column(
      crossAxisAlignment: CrossAxisAlignment.start,
      children: [
        // Search Input
        TextField(
          controller: _searchController,
          onChanged: (_) => setState(() {}),
          decoration: InputDecoration(
            hintText: 'Search by customer, email, or subject...',
            hintStyle: GoogleFonts.inter(fontSize: 13, color: const Color(0xFF94A3B8)),
            prefixIcon: const Icon(Icons.search, size: 20, color: Color(0xFF94A3B8)),
            suffixIcon: _searchController.text.isNotEmpty
                ? IconButton(
                    icon: const Icon(Icons.clear, size: 18, color: Color(0xFF94A3B8)),
                    onPressed: () {
                      _searchController.clear();
                      setState(() {});
                    },
                  )
                : null,
            contentPadding: const EdgeInsets.symmetric(horizontal: 14, vertical: 10),
            filled: true,
            fillColor: Colors.white,
            border: OutlineInputBorder(
              borderRadius: BorderRadius.circular(12),
              borderSide: const BorderSide(color: _cardBorder),
            ),
            enabledBorder: OutlineInputBorder(
              borderRadius: BorderRadius.circular(12),
              borderSide: const BorderSide(color: _cardBorder),
            ),
            focusedBorder: OutlineInputBorder(
              borderRadius: BorderRadius.circular(12),
              borderSide: const BorderSide(color: _primaryRed, width: 2),
            ),
          ),
        ),
        const SizedBox(height: 10),

        // Scrollable Filter Pills (prevents overflow on small screens)
        SingleChildScrollView(
          scrollDirection: Axis.horizontal,
          physics: const BouncingScrollPhysics(),
          child: Row(
            children: [
              _buildFilterPill(support, 'all', 'All Messages'),
              const SizedBox(width: 8),
              _buildFilterPill(support, 'new', 'New'),
              const SizedBox(width: 8),
              _buildFilterPill(support, 'read', 'Read'),
              const SizedBox(width: 8),
              _buildFilterPill(support, 'replied', 'Replied'),
            ],
          ),
        ),
      ],
    );
  }

  Widget _buildFilterPill(SupportMessagesProvider support, String filterKey, String label) {
    final isSelected = support.statusFilter == filterKey;

    return InkWell(
      onTap: () => support.fetchMessages(status: filterKey),
      borderRadius: BorderRadius.circular(20),
      child: Container(
        padding: const EdgeInsets.symmetric(horizontal: 13, vertical: 7),
        decoration: BoxDecoration(
          color: isSelected ? _primaryRed : Colors.white,
          borderRadius: BorderRadius.circular(20),
          border: Border.all(color: isSelected ? _primaryRed : _cardBorder),
        ),
        child: Text(
          label,
          style: GoogleFonts.inter(
            fontSize: 12,
            fontWeight: FontWeight.w600,
            color: isSelected ? Colors.white : const Color(0xFF64748B),
          ),
        ),
      ),
    );
  }

  // -------------------------------------------------------------
  // MESSAGE CARD
  // -------------------------------------------------------------
  Widget _buildMessageCard(Map<String, dynamic> msg) {
    final id = msg['_id']?.toString() ?? '';
    final status = msg['status']?.toString().toLowerCase() ?? 'new';
    final isNew = status == 'new';
    final isDeleting = _deletingIds.contains(id);

    final name = msg['name']?.toString() ?? 'Customer';
    final email = msg['email']?.toString() ?? '';
    final subject = msg['subject']?.toString() ?? 'No Subject';
    final message = msg['message']?.toString() ?? '';

    DateTime? createdAt;
    if (msg['createdAt'] != null) {
      createdAt = DateTime.tryParse(msg['createdAt'].toString());
    }

    final dateStr = createdAt != null ? '${createdAt.month}/${createdAt.day}/${createdAt.year}' : 'Recent';
    final timeStr = createdAt != null
        ? '${createdAt.hour % 12 == 0 ? 12 : createdAt.hour % 12}:${createdAt.minute.toString().padLeft(2, '0')} ${createdAt.hour >= 12 ? 'PM' : 'AM'}'
        : '';

    return Container(
      key: ValueKey('support_msg_$id'),
      margin: const EdgeInsets.only(bottom: 12),
      decoration: BoxDecoration(
        color: isNew ? const Color(0xFFFFFBEB) : Colors.white,
        borderRadius: BorderRadius.circular(16),
        border: Border.all(
          color: isNew ? const Color(0xFFFDE68A) : _cardBorder,
          width: isNew ? 1.5 : 1,
        ),
        boxShadow: [
          BoxShadow(color: Colors.black.withValues(alpha: 0.02), blurRadius: 6, offset: const Offset(0, 2)),
        ],
      ),
      child: InkWell(
        onTap: () => _showDetailModal(msg),
        borderRadius: BorderRadius.circular(16),
        child: Padding(
          padding: const EdgeInsets.all(16),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.start,
            children: [
              // Top sender row
              Row(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  CircleAvatar(
                    radius: 20,
                    backgroundColor: _primaryRed.withValues(alpha: 0.1),
                    child: Text(
                      name.isNotEmpty ? name[0].toUpperCase() : 'C',
                      style: GoogleFonts.outfit(fontWeight: FontWeight.bold, color: _primaryRed, fontSize: 16),
                    ),
                  ),
                  const SizedBox(width: 12),
                  Expanded(
                    child: Column(
                      crossAxisAlignment: CrossAxisAlignment.start,
                      children: [
                        Wrap(
                          spacing: 6,
                          runSpacing: 6,
                          crossAxisAlignment: WrapCrossAlignment.center,
                          children: [
                            Text(
                              name,
                              style: GoogleFonts.inter(
                                fontWeight: FontWeight.bold,
                                fontSize: 14.5,
                                color: const Color(0xFF111827),
                              ),
                            ),
                            _buildInquiryTypeBadge(msg['inquiryType']?.toString()),
                            _buildStatusBadge(status),
                          ],
                        ),
                        const SizedBox(height: 3),
                        Wrap(
                          spacing: 6,
                          runSpacing: 2,
                          crossAxisAlignment: WrapCrossAlignment.center,
                          children: [
                            Text(
                              email,
                              style: GoogleFonts.inter(fontSize: 11.5, color: const Color(0xFF64748B)),
                            ),
                            if ((msg['phone']?.toString() ?? '').isNotEmpty)
                              Text(
                                '• ${msg['phone']}',
                                style: GoogleFonts.inter(
                                  fontSize: 11.5,
                                  fontWeight: FontWeight.w600,
                                  color: _primaryRed,
                                ),
                              ),
                          ],
                        ),
                      ],
                    ),
                  ),
                ],
              ),
              const SizedBox(height: 10),

              // Subject & Message Snippet
              Text(
                subject,
                style: GoogleFonts.inter(
                  fontWeight: FontWeight.bold,
                  fontSize: 14.5,
                  color: const Color(0xFF1E293B),
                ),
              ),
              const SizedBox(height: 4),
              Text(
                message,
                style: GoogleFonts.inter(fontSize: 12.5, color: const Color(0xFF475569), height: 1.4),
                maxLines: 2,
                overflow: TextOverflow.ellipsis,
              ),
              const SizedBox(height: 12),
              const Divider(height: 1),
              const SizedBox(height: 10),

              // Footer time & Quick Actions (Wrap prevents horizontal overflow on 320px screens)
              SizedBox(
                width: double.infinity,
                child: Wrap(
                  spacing: 8,
                  runSpacing: 8,
                  alignment: WrapAlignment.spaceBetween,
                  crossAxisAlignment: WrapCrossAlignment.center,
                  children: [
                    Row(
                      mainAxisSize: MainAxisSize.min,
                      children: [
                        const Icon(Icons.access_time_rounded, size: 14, color: Color(0xFF94A3B8)),
                        const SizedBox(width: 4),
                        Text(
                          '$dateStr • $timeStr',
                          style: GoogleFonts.inter(fontSize: 11.5, color: const Color(0xFF94A3B8)),
                        ),
                      ],
                    ),
                    Wrap(
                      spacing: 8,
                      runSpacing: 6,
                      crossAxisAlignment: WrapCrossAlignment.center,
                      children: [
                        if (isNew)
                          TextButton(
                            onPressed: () {
                              context.read<SupportMessagesProvider>().updateMessageStatus(id, 'read');
                            },
                            style: TextButton.styleFrom(
                              padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 6),
                              minimumSize: Size.zero,
                              tapTargetSize: MaterialTapTargetSize.shrinkWrap,
                            ),
                            child: Text(
                              'Mark Read',
                              style: GoogleFonts.inter(
                                fontSize: 12,
                                fontWeight: FontWeight.bold,
                                color: const Color(0xFF64748B),
                              ),
                            ),
                          ),
                        OutlinedButton.icon(
                          onPressed: isDeleting ? null : () => _confirmAndDeleteMessage(msg),
                          icon: isDeleting
                              ? const SizedBox(
                                  width: 13,
                                  height: 13,
                                  child: CircularProgressIndicator(
                                    strokeWidth: 2,
                                    color: Color(0xFFDC2626),
                                  ),
                                )
                              : const Icon(Icons.delete_outline_rounded, size: 15, color: Color(0xFFDC2626)),
                          label: Text(
                            'Delete',
                            style: GoogleFonts.inter(
                              fontSize: 12,
                              fontWeight: FontWeight.bold,
                              color: const Color(0xFFDC2626),
                            ),
                          ),
                          style: OutlinedButton.styleFrom(
                            backgroundColor: const Color(0xFFFEF2F2),
                            side: const BorderSide(color: Color(0xFFFECACA)),
                            padding: const EdgeInsets.symmetric(horizontal: 10, vertical: 6),
                            minimumSize: Size.zero,
                            tapTargetSize: MaterialTapTargetSize.shrinkWrap,
                            shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(8)),
                          ),
                        ),
                        ElevatedButton.icon(
                          onPressed: () => _handleReply(msg),
                          icon: const Icon(Icons.reply_rounded, size: 14, color: Colors.white),
                          label: Text(
                            'Reply',
                            style: GoogleFonts.inter(
                              fontSize: 12,
                              fontWeight: FontWeight.bold,
                              color: Colors.white,
                            ),
                          ),
                          style: ElevatedButton.styleFrom(
                            backgroundColor: const Color(0xFF0F172A),
                            padding: const EdgeInsets.symmetric(horizontal: 12, vertical: 7),
                            minimumSize: Size.zero,
                            tapTargetSize: MaterialTapTargetSize.shrinkWrap,
                            shape: RoundedRectangleBorder(borderRadius: BorderRadius.circular(8)),
                          ),
                        ),
                      ],
                    ),
                  ],
                ),
              ),
            ],
          ),
        ),
      ),
    );
  }

  static Widget _buildStatusBadge(String status) {
    if (status == 'new') {
      return Container(
        padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
        decoration: BoxDecoration(
          color: const Color(0xFFFFF7ED),
          borderRadius: BorderRadius.circular(6),
          border: Border.all(color: const Color(0xFFFFEDD5)),
        ),
        child: Text(
          'NEW',
          style: GoogleFonts.inter(fontSize: 10, fontWeight: FontWeight.w800, color: const Color(0xFFEA580C)),
        ),
      );
    }
    if (status == 'replied') {
      return Container(
        padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
        decoration: BoxDecoration(
          color: const Color(0xFFECFDF5),
          borderRadius: BorderRadius.circular(6),
          border: Border.all(color: const Color(0xFFA7F3D0)),
        ),
        child: Row(
          mainAxisSize: MainAxisSize.min,
          children: [
            const Icon(Icons.check_circle_rounded, size: 12, color: Color(0xFF10B981)),
            const SizedBox(width: 3),
            Text(
              'REPLIED',
              style: GoogleFonts.inter(fontSize: 10, fontWeight: FontWeight.w800, color: const Color(0xFF10B981)),
            ),
          ],
        ),
      );
    }
    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
      decoration: BoxDecoration(color: const Color(0xFFF3F4F6), borderRadius: BorderRadius.circular(6)),
      child: Text(
        'READ',
        style: GoogleFonts.inter(fontSize: 10, fontWeight: FontWeight.w700, color: const Color(0xFF6B7280)),
      ),
    );
  }

  static Widget _buildInquiryTypeBadge(String? rawType) {
    final t = (rawType ?? 'general').toLowerCase().trim();
    String label = 'General Inquiry';
    Color textColor = const Color(0xFF2563EB);
    Color bgColor = const Color(0xFFEFF6FF);
    Color borderColor = const Color(0xFFBFDBFE);

    if (t == 'order') {
      label = 'Order & Delivery';
      textColor = const Color(0xFFE11D48);
      bgColor = const Color(0xFFFFF1F2);
      borderColor = const Color(0xFFFECDD3);
    } else if (t == 'catering') {
      label = 'Catering & Events';
      textColor = const Color(0xFF7C3AED);
      bgColor = const Color(0xFFF5F3FF);
      borderColor = const Color(0xFFDDD6FE);
    } else if (t == 'feedback') {
      label = 'Feedback & Dining';
      textColor = const Color(0xFF0D9488);
      bgColor = const Color(0xFFF0FDFA);
      borderColor = const Color(0xFF99F6E4);
    } else if (t == 'reservation') {
      label = 'Table Reservation';
      textColor = const Color(0xFF4F46E5);
      bgColor = const Color(0xFFEEF2FF);
      borderColor = const Color(0xFFC7D2FE);
    } else if (rawType != null && rawType.isNotEmpty && t != 'general') {
      label = rawType[0].toUpperCase() + rawType.substring(1);
    }

    return Container(
      padding: const EdgeInsets.symmetric(horizontal: 8, vertical: 3),
      decoration: BoxDecoration(
        color: bgColor,
        borderRadius: BorderRadius.circular(6),
        border: Border.all(color: borderColor),
      ),
      child: Text(
        label.toUpperCase(),
        style: GoogleFonts.inter(fontSize: 9.5, fontWeight: FontWeight.w800, color: textColor),
      ),
    );
  }
}
