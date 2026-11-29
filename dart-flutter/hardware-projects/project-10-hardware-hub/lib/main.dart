import 'package:flutter/material.dart';
import 'package:torch_light/torch_light.dart';
import 'package:vibration/vibration.dart';
import 'package:wakelock_plus/wakelock_plus.dart';

void main() => runApp(const HardwareHubApp());

class HardwareHubApp extends StatelessWidget {
  const HardwareHubApp({super.key});

  @override
  Widget build(BuildContext context) {
    return MaterialApp(
      title: 'Hardware Hub',
      theme: ThemeData(colorSchemeSeed: Colors.red, useMaterial3: true),
      home: const HubPage(),
    );
  }
}

class HubPage extends StatefulWidget {
  const HubPage({super.key});

  @override
  State<HubPage> createState() => _HubPageState();
}

class _HubPageState extends State<HubPage> {
  bool _torchOn = false;
  bool _wakelockOn = false;

  Future<void> _toggleTorch() async {
    try {
      if (_torchOn) {
        await TorchLight.disableTorch();
      } else {
        await TorchLight.enableTorch();
      }
      setState(() => _torchOn = !_torchOn);
    } catch (e) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(content: Text('Torch error: $e')),
        );
      }
    }
  }

  Future<void> _toggleWakelock() async {
    if (_wakelockOn) {
      await WakelockPlus.disable();
    } else {
      await WakelockPlus.enable();
    }
    setState(() => _wakelockOn = !_wakelockOn);
  }

  Future<void> _vibrate() async {
    if (await Vibration.hasVibrator()) {
      Vibration.vibrate(duration: 500);
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      appBar: AppBar(title: const Text('Hardware Hub')),
      body: GridView.count(
        crossAxisCount: 2,
        padding: const EdgeInsets.all(16),
        children: [
          _buildButton(
            icon: _torchOn ? Icons.flash_on : Icons.flash_off,
            label: 'Flashlight',
            isActive: _torchOn,
            onTap: _toggleTorch,
          ),
          _buildButton(
            icon: _wakelockOn ? Icons.screen_lock_portrait : Icons.screen_lock_landscape,
            label: 'Wakelock',
            isActive: _wakelockOn,
            onTap: _toggleWakelock,
          ),
          _buildButton(
            icon: Icons.vibration,
            label: 'Vibrate',
            isActive: false,
            onTap: _vibrate,
          ),
          _buildButton(
            icon: Icons.info,
            label: 'Device Info',
            isActive: false,
            onTap: () => showDialog(
              context: context,
              builder: (context) => AlertDialog(
                title: const Text('Hardware Hub'),
                content: const Text('Controls flashlight, wakelock, and vibration.'),
                actions: [
                  TextButton(
                    onPressed: () => Navigator.pop(context),
                    child: const Text('OK'),
                  ),
                ],
              ),
            ),
          ),
        ],
      ),
    );
  }

  Widget _buildButton({
    required IconData icon,
    required String label,
    required bool isActive,
    required VoidCallback onTap,
  }) {
    return Card(
      child: InkWell(
        onTap: onTap,
        borderRadius: BorderRadius.circular(12),
        child: Column(
          mainAxisAlignment: MainAxisAlignment.center,
          children: [
            Icon(icon, size: 48, color: isActive ? Colors.red : Colors.grey),
            const SizedBox(height: 8),
            Text(label, style: const TextStyle(fontWeight: FontWeight.bold)),
          ],
        ),
      ),
    );
  }
}
