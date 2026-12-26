from rest_framework import serializers
from .models import Patient, Appointment

class PatientSerializer(serializers.ModelSerializer):
    appointment_count = serializers.IntegerField(read_only=True)

    class Meta:
        model = Patient
        fields = ["id", "name", "age", "email", "status", "created_at", "appointment_count"]
        read_only_fields = ["id", "created_at"]

    def validate_age(self, value):
        if value < 0 or value > 150:
            raise serializers.ValidationError("Age must be between 0 and 150")
        return value

class AppointmentSerializer(serializers.ModelSerializer):
    patient_name = serializers.CharField(source="patient.name", read_only=True)

    class Meta:
        model = Appointment
        fields = ["id", "patient", "patient_name", "doctor_name", "scheduled_at", "status"]
        read_only_fields = ["id"]
