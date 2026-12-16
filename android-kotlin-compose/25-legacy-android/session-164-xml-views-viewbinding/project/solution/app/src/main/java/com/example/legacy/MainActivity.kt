package com.example.legacy

import android.os.Bundle
import android.widget.Toast
import androidx.appcompat.app.AppCompatActivity
import com.example.legacy.databinding.ActivityMainBinding

class MainActivity : AppCompatActivity() {

    private lateinit var binding: ActivityMainBinding

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityMainBinding.inflate(layoutInflater)
        setContentView(binding.root)

        binding.saveButton.setOnClickListener {
            val name = binding.nameInput.text.toString()
            if (name.isBlank()) {
                binding.resultText.text = getString(R.string.name_hint)
            } else {
                binding.resultText.text = "Hello, $name!"
                Toast.makeText(this, "Saved: $name", Toast.LENGTH_SHORT).show()
            }
        }
    }
}
