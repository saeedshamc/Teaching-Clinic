import 'package:flutter/material.dart';

class CategoryChips extends StatelessWidget {
  final String selected;
  final ValueChanged<String> onSelected;
  const CategoryChips({super.key, required this.selected, required this.onSelected});

  static const categories = ['All', 'Electronics', 'Clothing', 'Books'];

  @override
  Widget build(BuildContext context) {
    return SizedBox(
      height: 50,
      child: ListView(
        scrollDirection: Axis.horizontal,
        padding: const EdgeInsets.symmetric(horizontal: 12),
        children: categories
            .map((c) => Padding(
                  padding: const EdgeInsets.only(right: 8),
                  child: ChoiceChip(
                    label: Text(c),
                    selected: selected == c,
                    onSelected: (_) => onSelected(c),
                  ),
                ))
            .toList(),
      ),
    );
  }
}
