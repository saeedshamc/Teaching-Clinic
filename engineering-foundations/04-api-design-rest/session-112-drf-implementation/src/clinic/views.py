from rest_framework import viewsets, filters, status
from rest_framework.decorators import action
from rest_framework.response import Response
from django_filters.rest_framework import DjangoFilterBackend
from .models import Patient, Appointment
from .serializers import PatientSerializer, AppointmentSerializer

class PatientViewSet(viewsets.ModelViewSet):
    queryset = Patient.objects.all()
    serializer_class = PatientSerializer
    filter_backends = [DjangoFilterBackend, filters.SearchFilter, filters.OrderingFilter]
    filterset_fields = ["status"]
    search_fields = ["name", "email"]
    ordering_fields = ["name", "age", "created_at"]
    ordering = ["-created_at"]

    def get_queryset(self):
        qs = super().get_queryset()
        # Annotate appointment count
        from django.db.models import Count
        return qs.annotate(appointment_count=Count("appointments"))

    @action(detail=True, methods=["get"])
    def appointments(self, request, pk=None):
        patient = self.get_object()
        appts = patient.appointments.all()
        serializer = AppointmentSerializer(appts, many=True)
        return Response(serializer.data)

class AppointmentViewSet(viewsets.ModelViewSet):
    queryset = Appointment.objects.select_related("patient").all()
    serializer_class = AppointmentSerializer
    filter_backends = [DjangoFilterBackend, filters.OrderingFilter]
    filterset_fields = ["status", "doctor_name", "patient"]
    ordering_fields = ["scheduled_at", "status"]
    ordering = ["scheduled_at"]
