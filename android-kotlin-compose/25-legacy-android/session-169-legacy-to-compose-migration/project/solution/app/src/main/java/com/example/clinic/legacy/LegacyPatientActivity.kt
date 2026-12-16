package com.example.clinic.legacy

import android.os.Bundle
import android.widget.Toast
import androidx.appcompat.app.AppCompatActivity
import com.example.clinic.R
import com.example.clinic.databinding.ActivityLegacyPatientBinding

// BEFORE: legacy XML + ViewBinding + manual click wiring
data class Patient(val id: Int, val name: String, val doctor: String)

class LegacyPatientActivity : AppCompatActivity() {

    private lateinit var binding: ActivityLegacyPatientBinding
    private val patients = listOf(
        Patient(1, "علی رضایی", "دکتر احمدی"),
        Patient(2, "مریم کریمی", "دکتر محمدی"),
        Patient(3, "رضا حسینی", "دکتر رضایی")
    )

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        binding = ActivityLegacyPatientBinding.inflate(layoutInflater)
        setContentView(binding.root)

        binding.nameInput.setText("")
        binding.saveButton.setOnClickListener {
            val name = binding.nameInput.text.toString()
            if (name.isBlank()) {
                binding.errorText.text = "نام الزامی است"
                binding.errorText.visibility = android.view.View.VISIBLE
            } else {
                binding.errorText.visibility = android.view.View.GONE
                Toast.makeText(this, "Saved: $name", Toast.LENGTH_SHORT).show()
            }
        }
        // list would need RecyclerView + Adapter + ViewHolder + DiffUtil...
    }
}
