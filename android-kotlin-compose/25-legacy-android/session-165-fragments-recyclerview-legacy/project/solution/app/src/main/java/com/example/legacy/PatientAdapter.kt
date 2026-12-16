package com.example.legacy

import android.view.LayoutInflater
import android.view.ViewGroup
import androidx.recyclerview.widget.RecyclerView
import com.example.legacy.databinding.ItemRowBinding

class PatientAdapter(private val items: List<String>) :
    RecyclerView.Adapter<PatientAdapter.VH>() {

    class VH(val binding: ItemRowBinding) : RecyclerView.ViewHolder(binding.root)

    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): VH {
        val binding = ItemRowBinding.inflate(
            LayoutInflater.from(parent.context), parent, false
        )
        return VH(binding)
    }

    override fun onBindViewHolder(holder: VH, position: Int) {
        holder.binding.itemText.text = items[position]
    }

    override fun getItemCount() = items.size
}
