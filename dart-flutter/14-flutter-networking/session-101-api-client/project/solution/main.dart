import 'package:dio/dio.dart';
import 'package:flutter/material.dart';

class ApiException implements Exception {
  final int? statusCode;
  final String message;
  const ApiException(this.statusCode, this.message);
  @override
  String toString() => 'ApiException($statusCode): $message';
}

class ApiClient {
  final Dio _dio;
  ApiClient({required String baseUrl, String? token})
      : _dio = Dio(BaseOptions(
          baseUrl: baseUrl,
          connectTimeout: const Duration(seconds: 10),
          headers: {
            'Accept': 'application/json',
            if (token != null) 'Authorization': 'Bearer $token',
          },
        ));

  Future<T> get<T>(String path,
          {Map<String, String>? query, T Function(dynamic)? decode}) =>
      _send('GET', path, query: query, decode: decode);

  Future<T> post<T>(String path, Object body,
          {T Function(dynamic)? decode}) =>
      _send('POST', path, body: body, decode: decode);

  Future<T> put<T>(String path, Object body,
          {T Function(dynamic)? decode}) =>
      _send('PUT', path, body: body, decode: decode);

  Future<T> delete<T>(String path, {T Function(dynamic)? decode}) =>
      _send('DELETE', path, decode: decode);

  Future<T> _send<T>(String method, String path,
      {Map<String, String>? query,
      Object? body,
      T Function(dynamic)? decode}) async {
    try {
      final Response<dynamic> r;
      switch (method) {
        case 'POST':
          r = await _dio.post(path, data: body, queryParameters: query);
        case 'PUT':
          r = await _dio.put(path, data: body, queryParameters: query);
        case 'DELETE':
          r = await _dio.delete(path, queryParameters: query);
        default:
          r = await _dio.get(path, queryParameters: query);
      }
      return decode != null ? decode(r.data) : r.data as T;
    } on DioException catch (e) {
      throw ApiException(
          e.response?.statusCode,
          e.response?.data?.toString() ?? e.message ?? 'Network error');
    }
  }
}

class Category {
  final int id;
  final String name;
  const Category({required this.id, required this.name});
  factory Category.fromJson(Map<String, dynamic> j) =>
      Category(id: j['id'] as int, name: j['name'] as String? ?? '');
}

class Product {
  final int id;
  final String title;
  final double price;
  final String image;
  const Product(
      {required this.id,
      required this.title,
      required this.price,
      required this.image});
  factory Product.fromJson(Map<String, dynamic> j) => Product(
      id: j['id'] as int,
      title: j['title'] as String? ?? '',
      price: (j['price'] as num? ?? 0).toDouble(),
      image: j['image'] as String? ?? '');
}

class ProductsApi {
  final ApiClient _c;
  const ProductsApi(this._c);

  Future<List<Product>> list({int limit = 20}) => _c.get(
        '/products',
        query: {'_limit': '$limit'},
        decode: (d) => (d as List)
            .map((e) => Product.fromJson(e as Map<String, dynamic>))
            .toList(),
      );

  Future<Product> getById(int id) =>
      _c.get('/products/$id',
          decode: (d) => Product.fromJson(d as Map<String, dynamic>));

  Future<Product> create(Map<String, dynamic> data) =>
      _c.post('/products', data,
          decode: (d) => Product.fromJson(d as Map<String, dynamic>));

  Future<Product> update(int id, Map<String, dynamic> data) =>
      _c.put('/products/$id', data,
          decode: (d) => Product.fromJson(d as Map<String, dynamic>));

  Future<void> delete(int id) => _c.delete('/products/$id');
}

class CategoriesApi {
  final ApiClient _c;
  const CategoriesApi(this._c);

  Future<List<Category>> list() => _c.get(
        '/categories',
        decode: (d) => (d as List)
            .map((e) => Category.fromJson(e as Map<String, dynamic>))
            .toList(),
      );
}

void main() => runApp(const StoreApp());

class StoreApp extends StatelessWidget {
  const StoreApp({super.key});
  @override
  Widget build(BuildContext context) => MaterialApp(
        theme: ThemeData(colorSchemeSeed: Colors.deepOrange, useMaterial3: true),
        home: const StorePage(),
      );
}

class StorePage extends StatefulWidget {
  const StorePage({super.key});
  @override
  State<StorePage> createState() => _StorePageState();
}

class _StorePageState extends State<StorePage> {
  late final ProductsApi _products =
      ProductsApi(ApiClient(baseUrl: 'https://fakestoreapi.com'));

  List<Product>? _items;
  String _status = 'آماده';

  Future<void> _load() async {
    try {
      final items = await _products.list(limit: 6);
      setState(() {
        _items = items;
        _status = 'OK';
      });
    } on ApiException catch (e) {
      setState(() => _status = 'خطا: ${e.message}');
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('فروشگاه')),
      body: Column(
        children: [
          Padding(
            padding: const EdgeInsets.all(12),
            child: Row(
              children: [
                FilledButton(onPressed: _load, child: const Text('بارگذاری')),
                const SizedBox(width: 12),
                Expanded(child: Text(_status)),
              ],
            ),
          ),
          Expanded(
            child: _items == null
                ? const Center(child: Text('دکمه را بزنید'))
                : GridView.builder(
                    padding: const EdgeInsets.all(12),
                    gridDelegate:
                        const SliverGridDelegateWithFixedCrossAxisCount(
                            crossAxisCount: 2,
                            childAspectRatio: 0.7,
                            crossAxisSpacing: 8,
                            mainAxisSpacing: 8),
                    itemCount: _items!.length,
                    itemBuilder: (_, i) {
                      final p = _items![i];
                      return Card(
                        child: Padding(
                          padding: const EdgeInsets.all(8),
                          child: Column(
                            crossAxisAlignment: CrossAxisAlignment.start,
                            children: [
                              Expanded(
                                child: p.image.isNotEmpty
                                    ? Image.network(p.image,
                                        fit: BoxFit.contain,
                                        errorBuilder: (_, _, _) =>
                                            const Icon(Icons.image))
                                    : const Icon(Icons.image),
                              ),
                              Text(p.title,
                                  maxLines: 2,
                                  overflow: TextOverflow.ellipsis,
                                  style: const TextStyle(fontSize: 12)),
                              Text('${p.price} \$',
                                  style:
                                      const TextStyle(fontWeight: FontWeight.bold)),
                            ],
                          ),
                        ),
                      );
                    },
                  ),
          ),
        ],
      ),
    );
  }
}
