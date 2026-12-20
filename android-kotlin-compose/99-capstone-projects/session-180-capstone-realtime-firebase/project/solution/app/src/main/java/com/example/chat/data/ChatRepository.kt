package com.example.chat.data

import com.google.firebase.firestore.FirebaseFirestore
import com.google.firebase.firestore.Query
import kotlinx.coroutines.channels.awaitClose
import kotlinx.coroutines.flow.Flow
import kotlinx.coroutines.flow.callbackFlow
import kotlinx.coroutines.tasks.await

class ChatRepository {
    private val db = FirebaseFirestore.getInstance()
    private val messagesRef = db.collection("messages")

    fun observeMessages(limit: Long = 50): Flow<List<Message>> = callbackFlow {
        val listener = messagesRef
            .orderBy("timestamp", Query.Direction.DESCENDING)
            .limit(limit)
            .addSnapshotListener { snapshot, error ->
                if (error != null) { close(error); return@addSnapshotListener }
                val msgs = snapshot?.documents?.mapNotNull { doc ->
                    doc.toObject(Message::class.java)?.copy(id = doc.id)
                } ?: emptyList()
                trySend(msgs.reversed())
            }
        awaitClose { listener.remove() }
    }

    suspend fun send(sender: String, text: String) {
        messagesRef.add(Message(sender = sender, text = text)).await()
    }
}
