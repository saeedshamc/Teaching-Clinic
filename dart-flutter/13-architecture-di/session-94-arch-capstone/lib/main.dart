// جلسه ۹۴ — Booking App Capstone با Complete Architecture
// اجرا: flutter run
import 'package:flutter/material.dart';
import 'package:provider/provider.dart';
import 'package:get_it/get_it.dart';

void main() async {
  WidgetsFlutterBinding.ensureInitialized();
  await setupDependencies();
  runApp(const BookingApp());
}

final getIt = GetIt.instance;

// ==================== DOMAIN LAYER ====================

// Entities
class Service {
  final String id;
  final String name;
  final String description;
  final double price;
  final int durationMinutes;
  final String category;
  Service({required this.id, required this.name, required this.description, required this.price, required this.durationMinutes, required this.category});
}

class TimeSlot {
  final DateTime startTime;
  final bool isAvailable;
  TimeSlot({required this.startTime, required this.isAvailable});
}

class Booking {
  final String id;
  final String serviceId;
  final DateTime dateTime;
  final String customerName;
  final String? notes;
  final String status; // confirmed, cancelled, completed
  Booking({required this.id, required this.serviceId, required this.dateTime, required this.customerName, this.notes, required this.status});
}

// Repository interfaces
abstract class ServiceRepository {
  Future<List<Service>> getServices();
  Future<Service> getService(String id);
}

abstract class BookingRepository {
  Future<List<TimeSlot>> getAvailableSlots(String serviceId, DateTime date);
  Future<Booking> createBooking(Booking booking);
  Future<List<Booking>> getMyBookings();
  Future<void> cancelBooking(String id);
}

// Use Cases
class GetServices {
  final ServiceRepository repository;
  GetServices(this.repository);
  Future<List<Service>> call() => repository.getServices();
}

class GetAvailableSlots {
  final BookingRepository repository;
  GetAvailableSlots(this.repository);
  Future<List<TimeSlot>> call(String serviceId, DateTime date) => repository.getAvailableSlots(serviceId, date);
}

class CreateBooking {
  final BookingRepository repository;
  CreateBooking(this.repository);
  Future<Booking> call(Booking booking) => repository.createBooking(booking);
}

class GetMyBookings {
  final BookingRepository repository;
  GetMyBookings(this.repository);
  Future<List<Booking>> call() => repository.getMyBookings();
}

class CancelBooking {
  final BookingRepository repository;
  CancelBooking(this.repository);
  Future<void> call(String id) => repository.cancelBooking(id);
}

// ==================== DATA LAYER ====================

// DTOs
class ServiceDto {
  final String id;
  final String name;
  final String description;
  final double price;
  final int durationMinutes;
  final String category;

  ServiceDto({required this.id, required this.name, required this.description, required this.price, required this.durationMinutes, required this.category});

  factory ServiceDto.fromJson(Map<String, dynamic> json) => ServiceDto(
        id: json['id'],
        name: json['name'],
        description: json['description'],
        price: json['price'].toDouble(),
        durationMinutes: json['duration_minutes'],
        category: json['category'],
      );

  Service toEntity() => Service(
        id: id,
        name: name,
        description: description,
        price: price,
        durationMinutes: durationMinutes,
        category: category,
      );
}

class BookingDto {
  final String id;
  final String serviceId;
  final String dateTime;
  final String customerName;
  final String? notes;
  final String status;

  BookingDto({required this.id, required this.serviceId, required this.dateTime, required this.customerName, this.notes, required this.status});

  factory BookingDto.fromJson(Map<String, dynamic> json) => BookingDto(
        id: json['id'],
        serviceId: json['service_id'],
        dateTime: json['date_time'],
        customerName: json['customer_name'],
        notes: json['notes'],
        status: json['status'],
      );

  Booking toEntity() => Booking(
        id: id,
        serviceId: serviceId,
        dateTime: DateTime.parse(dateTime),
        customerName: customerName,
        notes: notes,
        status: status,
      );

  Map<String, dynamic> toJson() => {
        'id': id,
        'service_id': serviceId,
        'date_time': dateTime,
        'customer_name': customerName,
        'notes': notes,
        'status': status,
      };
}

// Data Sources
class RemoteServiceDataSource {
  final List<ServiceDto> _services = [
    ServiceDto(id: '1', name: 'Haircut', description: 'Professional haircut', price: 25.0, durationMinutes: 30, category: 'Beauty'),
    ServiceDto(id: '2', name: 'Manicure', description: 'Nail care', price: 20.0, durationMinutes: 45, category: 'Beauty'),
    ServiceDto(id: '3', name: 'Massage', description: 'Full body massage', price: 60.0, durationMinutes: 60, category: 'Wellness'),
    ServiceDto(id: '4', name: 'Yoga Class', description: 'Group yoga session', price: 15.0, durationMinutes: 90, category: 'Fitness'),
  ];

  Future<List<ServiceDto>> getServices() async {
    await Future.delayed(const Duration(milliseconds: 600));
    return List.from(_services);
  }

  Future<ServiceDto> getService(String id) async {
    await Future.delayed(const Duration(milliseconds: 400));
    return _services.firstWhere((s) => s.id == id);
  }
}

class RemoteBookingDataSource {
  final Map<String, BookingDto> _bookings = {};

  Future<List<TimeSlot>> getAvailableSlots(String serviceId, DateTime date) async {
    await Future.delayed(const Duration(milliseconds: 500));
    // Simulate available slots
    final slots = <TimeSlot>[];
    for (int hour = 9; hour < 17; hour++) {
      for (int minute = 0; minute < 60; minute += 30) {
        final slotTime = DateTime(date.year, date.month, date.day, hour, minute);
        final isAvailable = _bookings.values.every((b) => b.dateTime != slotTime.toIso8601String());
        slots.add(TimeSlot(startTime: slotTime, isAvailable: isAvailable));
      }
    }
    return slots;
  }

  Future<BookingDto> createBooking(BookingDto booking) async {
    await Future.delayed(const Duration(milliseconds: 800));
    _bookings[booking.id] = booking;
    return booking;
  }

  Future<List<BookingDto>> getMyBookings() async {
    await Future.delayed(const Duration(milliseconds: 500));
    return _bookings.values.toList();
  }

  Future<void> cancelBooking(String id) async {
    await Future.delayed(const Duration(milliseconds: 400));
    _bookings.remove(id);
  }
}

class LocalBookingDataSource {
  final Map<String, BookingDto> _cache = {};

  Future<List<BookingDto>> getCachedBookings() async {
    await Future.delayed(const Duration(milliseconds: 100));
    return _cache.values.toList();
  }

  Future<void> cacheBooking(BookingDto booking) async {
    _cache[booking.id] = booking;
  }

  Future<void> removeFromCache(String id) async {
    _cache.remove(id);
  }
}

// Repository Implementations
class ServiceRepositoryImpl implements ServiceRepository {
  final RemoteServiceDataSource remote;
  ServiceRepositoryImpl(this.remote);

  @override
  Future<List<Service>> getServices() async {
    final dtos = await remote.getServices();
    return dtos.map((dto) => dto.toEntity()).toList();
  }

  @override
  Future<Service> getService(String id) async {
    final dto = await remote.getService(id);
    return dto.toEntity();
  }
}

class BookingRepositoryImpl implements BookingRepository {
  final RemoteBookingDataSource remote;
  final LocalBookingDataSource local;

  BookingRepositoryImpl(this.remote, this.local);

  @override
  Future<List<TimeSlot>> getAvailableSlots(String serviceId, DateTime date) => remote.getAvailableSlots(serviceId, date);

  @override
  Future<Booking> createBooking(Booking booking) async {
    final dto = BookingDto(
      id: booking.id,
      serviceId: booking.serviceId,
      dateTime: booking.dateTime.toIso8601String(),
      customerName: booking.customerName,
      notes: booking.notes,
      status: booking.status,
    );
    final result = await remote.createBooking(dto);
    await local.cacheBooking(result);
    return result.toEntity();
  }

  @override
  Future<List<Booking>> getMyBookings() async {
    try {
      final remoteBookings = await remote.getMyBookings();
      for (final b in remoteBookings) {
        await local.cacheBooking(b);
      }
      return remoteBookings.map((dto) => dto.toEntity()).toList();
    } catch (e) {
      final cached = await local.getCachedBookings();
      return cached.map((dto) => dto.toEntity()).toList();
    }
  }

  @override
  Future<void> cancelBooking(String id) async {
    await remote.cancelBooking(id);
    await local.removeFromCache(id);
  }
}

// ==================== DI SETUP ====================

Future<void> setupDependencies() async {
  // Data sources
  getIt.registerSingleton<RemoteServiceDataSource>(RemoteServiceDataSource());
  getIt.registerSingleton<RemoteBookingDataSource>(RemoteBookingDataSource());
  getIt.registerSingleton<LocalBookingDataSource>(LocalBookingDataSource());

  // Repositories
  getIt.registerSingleton<ServiceRepository>(ServiceRepositoryImpl(getIt<RemoteServiceDataSource>()));
  getIt.registerSingleton<BookingRepository>(BookingRepositoryImpl(getIt<RemoteBookingDataSource>(), getIt<LocalBookingDataSource>()));

  // Use cases
  getIt.registerFactory<GetServices>(() => GetServices(getIt<ServiceRepository>()));
  getIt.registerFactory<GetAvailableSlots>(() => GetAvailableSlots(getIt<BookingRepository>()));
  getIt.registerFactory<CreateBooking>(() => CreateBooking(getIt<BookingRepository>()));
  getIt.registerFactory<GetMyBookings>(() => GetMyBookings(getIt<BookingRepository>()));
  getIt.registerFactory<CancelBooking>(() => CancelBooking(getIt<BookingRepository>()));
}

// ==================== PRESENTATION LAYER ====================

// ViewModels
class ServiceListViewModel extends ChangeNotifier {
  final GetServices _getServices;
  List<Service> _services = [];
  bool _isLoading = false;
  String _selectedCategory = 'All';

  ServiceListViewModel(this._getServices);

  List<Service> get services => _services;
  bool get isLoading => _isLoading;
  String get selectedCategory => _selectedCategory;

  List<Service> get filteredServices =>
      _services.where((s) => _selectedCategory == 'All' || s.category == _selectedCategory).toList();

  Future<void> loadServices() async {
    _isLoading = true;
    notifyListeners();
    _services = await _getServices();
    _isLoading = false;
    notifyListeners();
  }

  void filterByCategory(String category) {
    _selectedCategory = category;
    notifyListeners();
  }
}

class BookingViewModel extends ChangeNotifier {
  final GetAvailableSlots _getSlots;
  final CreateBooking _createBooking;
  final Service _service;
  List<TimeSlot> _slots = [];
  TimeSlot? _selectedSlot;
  bool _isLoading = false;
  bool _isBooking = false;

  BookingViewModel(this._getSlots, this._createBooking, this._service);

  Service get service => _service;
  List<TimeSlot> get slots => _slots;
  TimeSlot? get selectedSlot => _selectedSlot;
  bool get isLoading => _isLoading;
  bool get isBooking => _isBooking;

  Future<void> loadSlots(DateTime date) async {
    _isLoading = true;
    notifyListeners();
    _slots = await _getSlots(_service.id, date);
    _isLoading = false;
    notifyListeners();
  }

  void selectSlot(TimeSlot slot) {
    _selectedSlot = slot;
    notifyListeners();
  }

  Future<Booking?> book(String customerName, {String? notes}) async {
    if (_selectedSlot == null) return null;
    _isBooking = true;
    notifyListeners();
    final booking = await _createBooking(Booking(
      id: DateTime.now().millisecondsSinceEpoch.toString(),
      serviceId: _service.id,
      dateTime: _selectedSlot!.startTime,
      customerName: customerName,
      notes: notes,
      status: 'confirmed',
    ));
    _isBooking = false;
    notifyListeners();
    return booking;
  }
}

class MyBookingsViewModel extends ChangeNotifier {
  final GetMyBookings _getMyBookings;
  final CancelBooking _cancelBooking;
  List<Booking> _bookings = [];
  bool _isLoading = false;

  MyBookingsViewModel(this._getMyBookings, this._cancelBooking);

  List<Booking> get bookings => _bookings;
  bool get isLoading => _isLoading;

  Future<void> loadBookings() async {
    _isLoading = true;
    notifyListeners();
    _bookings = await _getMyBookings();
    _isLoading = false;
    notifyListeners();
  }

  Future<void> cancel(String id) async {
    await _cancelBooking(id);
    await loadBookings();
  }
}

// UI
class BookingApp extends StatelessWidget {
  const BookingApp({super.key});

  @override
  Widget build(BuildContext context) {
    return ChangeNotifierProvider(
      create: (_) => ServiceListViewModel(getIt<GetServices>()),
      child: MaterialApp(
        title: 'Booking App',
        theme: ThemeData(colorScheme: ColorScheme.fromSeed(seedColor: Colors.blue), useMaterial3: true),
        home: const ServiceListPage(),
      ),
    );
  }
}

class ServiceListPage extends StatefulWidget {
  const ServiceListPage({super.key});

  @override
  State<ServiceListPage> createState() => _ServiceListPageState();
}

class _ServiceListPageState extends State<ServiceListPage> {
  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addPostFrameCallback((_) {
      context.read<ServiceListViewModel>().loadServices();
    });
  }

  @override
  Widget build(BuildContext context) {
    final vm = context.watch<ServiceListViewModel>();
    return Scaffold(
      appBar: AppBar(
        title: const Text('Book a Service'),
        actions: [
          IconButton(
            icon: const Icon(Icons.event_note),
            onPressed: () => Navigator.push(context, MaterialPageRoute(builder: (_) => const MyBookingsPage())),
          ),
        ],
        bottom: PreferredSize(
          preferredSize: const Size.fromHeight(50),
          child: SizedBox(
            height: 40,
            child: ListView(
              scrollDirection: Axis.horizontal,
              padding: const EdgeInsets.symmetric(horizontal: 16),
              children: ['All', 'Beauty', 'Wellness', 'Fitness'].map((c) => Padding(
                padding: const EdgeInsets.only(right: 8),
                child: ChoiceChip(
                  label: Text(c),
                  selected: vm.selectedCategory == c,
                  onSelected: (_) => vm.filterByCategory(c),
                ),
              )).toList(),
            ),
          ),
        ),
      ),
      body: vm.isLoading
          ? const Center(child: CircularProgressIndicator())
          : vm.filteredServices.isEmpty
              ? const Center(child: Text('No services'))
              : ListView.builder(
                  padding: const EdgeInsets.all(16),
                  itemCount: vm.filteredServices.length,
                  itemBuilder: (context, i) {
                    final service = vm.filteredServices[i];
                    return Card(
                      margin: const EdgeInsets.only(bottom: 12),
                      child: ListTile(
                        leading: CircleAvatar(child: Text(service.name[0])),
                        title: Text(service.name),
                        subtitle: Text('${service.description} • ${service.durationMinutes}min'),
                        trailing: Column(
                          mainAxisAlignment: MainAxisAlignment.center,
                          children: [
                            Text('\$${service.price.toStringAsFixed(0)}', style: const TextStyle(fontWeight: FontWeight.bold)),
                            const Icon(Icons.chevron_right, size: 16),
                          ],
                        ),
                        onTap: () => _openBooking(context, service),
                      ),
                    );
                  },
                ),
    );
  }

  void _openBooking(BuildContext context, Service service) {
    Navigator.push(
      context,
      MaterialPageRoute(
        builder: (_) => ChangeNotifierProvider(
          create: (_) => BookingViewModel(getIt<GetAvailableSlots>(), getIt<CreateBooking>(), service),
          child: BookingPage(service: service),
        ),
      ),
    );
  }
}

class BookingPage extends StatefulWidget {
  final Service service;
  const BookingPage({super.key, required this.service});

  @override
  State<BookingPage> createState() => _BookingPageState();
}

class _BookingPageState extends State<BookingPage> {
  DateTime _selectedDate = DateTime.now();
  final _nameController = TextEditingController();
  final _notesController = TextEditingController();

  @override
  void dispose() {
    _nameController.dispose();
    _notesController.dispose();
    super.dispose();
  }

  @override
  void initState() {
    super.initState();
    WidgetsBinding.instance.addPostFrameCallback((_) {
      context.read<BookingViewModel>().loadSlots(_selectedDate);
    });
  }

  Future<void> _selectDate() async {
    final picked = await showDatePicker(
      context: context,
      initialDate: _selectedDate,
      firstDate: DateTime.now(),
      lastDate: DateTime.now().add(const Duration(days: 30)),
    );
    if (picked != null && mounted) {
      setState(() => _selectedDate = picked);
      context.read<BookingViewModel>().loadSlots(picked);
    }
  }

  @override
  Widget build(BuildContext context) {
    final vm = context.watch<BookingViewModel>();
    return Scaffold(
      appBar: AppBar(title: Text('Book ${widget.service.name}')),
      body: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          Card(
            child: Padding(
              padding: const EdgeInsets.all(16),
              child: Column(
                crossAxisAlignment: CrossAxisAlignment.start,
                children: [
                  Text(widget.service.name, style: const TextStyle(fontSize: 20, fontWeight: FontWeight.bold)),
                  Text(widget.service.description),
                  const SizedBox(height: 8),
                  Text('\$${widget.service.price.toStringAsFixed(2)} • ${widget.service.durationMinutes} min'),
                ],
              ),
            ),
          ),
          const SizedBox(height: 16),
          OutlinedButton.icon(
            onPressed: _selectDate,
            icon: const Icon(Icons.calendar_today),
            label: Text('${_selectedDate.day}/${_selectedDate.month}/${_selectedDate.year}'),
          ),
          const SizedBox(height: 16),
          const Text('Available Slots', style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
          const SizedBox(height: 8),
          vm.isLoading
              ? const Center(child: CircularProgressIndicator())
              : Wrap(
                  spacing: 8,
                  runSpacing: 8,
                  children: vm.slots.map((slot) => ChoiceChip(
                    label: Text('${slot.startTime.hour}:${slot.startTime.minute.toString().padLeft(2, '0')}'),
                    selected: vm.selectedSlot == slot,
                    onSelected: slot.isAvailable ? (_) => vm.selectSlot(slot) : null,
                  )).toList(),
                ),
          const SizedBox(height: 24),
          TextField(
            controller: _nameController,
            decoration: const InputDecoration(labelText: 'Your Name', border: OutlineInputBorder()),
          ),
          const SizedBox(height: 12),
          TextField(
            controller: _notesController,
            decoration: const InputDecoration(labelText: 'Notes (optional)', border: OutlineInputBorder()),
            maxLines: 2,
          ),
          const SizedBox(height: 24),
          FilledButton.icon(
            onPressed: vm.isBooking || vm.selectedSlot == null
                ? null
                : () async {
                    final booking = await vm.book(_nameController.text, notes: _notesController.text);
                    if (booking != null && context.mounted) {
                      ScaffoldMessenger.of(context).showSnackBar(const SnackBar(content: Text('Booking confirmed!')));
                      Navigator.pop(context);
                    }
                  },
            icon: vm.isBooking ? const SizedBox(width: 16, height: 16, child: CircularProgressIndicator(strokeWidth: 2)) : const Icon(Icons.check),
            label: Text(vm.isBooking ? 'Booking...' : 'Confirm Booking'),
          ),
        ],
      ),
    );
  }
}

class MyBookingsPage extends StatefulWidget {
  const MyBookingsPage({super.key});

  @override
  State<MyBookingsPage> createState() => _MyBookingsPageState();
}

class _MyBookingsPageState extends State<MyBookingsPage> {
  @override
  Widget build(BuildContext context) {
    final vm = MyBookingsViewModel(getIt<GetMyBookings>(), getIt<CancelBooking>());
    return ChangeNotifierProvider(
      create: (_) => vm..loadBookings(),
      child: Scaffold(
        appBar: AppBar(title: const Text('My Bookings')),
        body: Consumer<MyBookingsViewModel>(
          builder: (context, vm, child) {
            if (vm.isLoading) return const Center(child: CircularProgressIndicator());
            if (vm.bookings.isEmpty) return const Center(child: Text('No bookings yet'));
            return ListView.builder(
              padding: const EdgeInsets.all(16),
              itemCount: vm.bookings.length,
              itemBuilder: (context, i) {
                final booking = vm.bookings[i];
                return Card(
                  margin: const EdgeInsets.only(bottom: 8),
                  child: ListTile(
                    leading: const Icon(Icons.event_available, color: Colors.green),
                    title: Text(booking.serviceId),
                    subtitle: Text('${booking.customerName} • ${booking.dateTime.day}/${booking.dateTime.month}/${booking.dateTime.year} ${booking.dateTime.hour}:${booking.dateTime.minute.toString().padLeft(2, '0')}'),
                    trailing: TextButton(
                      onPressed: () => vm.cancel(booking.id),
                      child: const Text('Cancel', style: TextStyle(color: Colors.red)),
                    ),
                  ),
                );
              },
            );
          },
        ),
      ),
    );
  }
}
