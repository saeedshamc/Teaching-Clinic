// Food Delivery — پاسخ پروژهٔ جلسه ۶۲
import 'package:flutter/material.dart';

void main() => runApp(const FoodApp());

class Restaurant {
  final String name;
  final double rating;
  final int deliveryTime;
  final double deliveryFee;
  final IconData icon;
  final String category;
  const Restaurant(this.name, this.rating, this.deliveryTime, this.deliveryFee, this.icon, this.category);
}

class MenuItem {
  final String name;
  final double price;
  final IconData icon;
  const MenuItem(this.name, this.price, this.icon);
}

const restaurants = [
  Restaurant("Mario's Pizza", 4.5, 30, 2.99, Icons.local_pizza, 'Pizza'),
  Restaurant('Sushi Palace', 4.8, 25, 3.99, Icons.set_meal, 'Sushi'),
  Restaurant('Burger King', 4.2, 20, 1.99, Icons.lunch_dining, 'Burgers'),
  Restaurant('Green Salad', 4.6, 15, 0.99, Icons.eco, 'Salads'),
];

const menuItems = [
  MenuItem('Margherita Pizza', 12.99, Icons.local_pizza),
  MenuItem('Pepperoni Pizza', 14.99, Icons.local_pizza),
  MenuItem('Caesar Salad', 8.99, Icons.eco),
  MenuItem('Club Sandwich', 9.99, Icons.lunch_dining),
];

class CartItem {
  final MenuItem item;
  int quantity;
  CartItem(this.item, {this.quantity = 1});
}

class FoodApp extends StatelessWidget {
  const FoodApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Food Delivery',
      debugShowCheckedModeBanner: false,
      theme: ThemeData(
        colorScheme: ColorScheme.fromSeed(seedColor: Colors.orange),
        useMaterial3: true,
      ),
      home: const HomeScreen(),
    );
  }
}

class HomeScreen extends StatelessWidget {
  const HomeScreen({super.key});

  @override
  Widget build(BuildContext context) {
    return DefaultTabController(
      length: 2,
      child: Scaffold(
        appBar: AppBar(
          title: const Text('Food Delivery'),
          bottom: const TabBar(tabs: [Tab(text: 'Restaurants'), Tab(text: 'Cart')]),
        ),
        body: TabBarView(children: [
          _RestaurantList(),
          _CartTab(),
        ]),
      ),
    );
  }
}

class _RestaurantList extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return ListView.builder(
      padding: const EdgeInsets.all(16),
      itemCount: restaurants.length,
      itemBuilder: (context, i) {
        final r = restaurants[i];
        return Card(
          margin: const EdgeInsets.only(bottom: 12),
          child: ListTile(
            leading: CircleAvatar(radius: 30, child: Icon(r.icon, size: 30)),
            title: Text(r.name, style: const TextStyle(fontWeight: FontWeight.bold)),
            subtitle: Text('${r.deliveryTime}min • \$${r.deliveryFee.toStringAsFixed(2)} delivery'),
            trailing: Column(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                Icon(Icons.star, color: Colors.amber, size: 16),
                Text('${r.rating}', style: const TextStyle(fontSize: 12)),
              ],
            ),
            onTap: () => Navigator.push(
              context,
              MaterialPageRoute(builder: (_) => RestaurantDetail(restaurant: r)),
            ),
          ),
        );
      },
    );
  }
}

class RestaurantDetail extends StatelessWidget {
  final Restaurant restaurant;
  const RestaurantDetail({super.key, required this.restaurant});

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: Text(restaurant.name)),
      body: ListView(
        children: [
          Container(
            height: 150,
            color: Theme.of(context).colorScheme.primaryContainer,
            child: Center(child: Icon(restaurant.icon, size: 64)),
          ),
          Padding(
            padding: const EdgeInsets.all(16),
            child: Column(
              crossAxisAlignment: CrossAxisAlignment.start,
              children: [
                Text(restaurant.name, style: const TextStyle(fontSize: 24, fontWeight: FontWeight.bold)),
                const SizedBox(height: 8),
                Row(
                  children: [
                    Icon(Icons.star, color: Colors.amber, size: 20),
                    Text(' ${restaurant.rating} • ${restaurant.deliveryTime}min • \$${restaurant.deliveryFee.toStringAsFixed(2)} delivery'),
                  ],
                ),
                const SizedBox(height: 16),
                const Text('Menu', style: TextStyle(fontSize: 18, fontWeight: FontWeight.bold)),
                const SizedBox(height: 8),
                ...menuItems.map((item) => Card(
                  child: ListTile(
                    leading: Icon(item.icon),
                    title: Text(item.name),
                    trailing: Text('\$${item.price.toStringAsFixed(2)}',
                        style: const TextStyle(fontWeight: FontWeight.bold)),
                  ),
                )),
              ],
            ),
          ),
        ],
      ),
    );
  }
}

class _CartTab extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return const Center(child: Text('Cart (implement with state management)'));
  }
}
