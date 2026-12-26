"""DRF API tests."""
import sys, os, django
sys.path.insert(0, os.path.dirname(__file__))

# Setup Django
os.environ.setdefault("DJANGO_SETTINGS_MODULE", "clinic_project.settings")
django.setup()

from django.test import TestCase
from django.test.utils import setup_test_environment, teardown_test_environment
from django.test.runner import DiscoverRunner
from rest_framework.test import APIClient

# Create tables
runner = DiscoverRunner()
old_config = runner.setup_databases()

from clinic.models import Patient, Appointment

def setup_module():
    pass

def teardown_module():
    runner.teardown_databases(old_config)

client = APIClient()

class TestPatientAPI(TestCase):
    def setUp(self):
        Patient.objects.create(name="Ali", age=30, email="ali@test.com")
        Patient.objects.create(name="Reza", age=25, email="reza@test.com")

    def test_list_patients(self):
        r = client.get("/api/v1/patients/")
        assert r.status_code == 200
        assert len(r.data["results"]) == 2

    def test_create_patient(self):
        r = client.post("/api/v1/patients/", {"name": "Sara", "age": 28, "email": "sara@test.com"}, format="json")
        assert r.status_code == 201
        assert r.data["name"] == "Sara"

    def test_get_patient(self):
        p = Patient.objects.first()
        r = client.get(f"/api/v1/patients/{p.id}/")
        assert r.status_code == 200
        assert r.data["name"] == p.name

    def test_search_patients(self):
        r = client.get("/api/v1/patients/?search=Ali")
        assert r.status_code == 200
        assert any("Ali" in p["name"] for p in r.data["results"])

    def test_filter_by_status(self):
        r = client.get("/api/v1/patients/?status=active")
        assert r.status_code == 200

    def test_validation_error(self):
        r = client.post("/api/v1/patients/", {"name": "", "age": 200, "email": "bad"}, format="json")
        assert r.status_code == 400

    def test_appointment_count(self):
        p = Patient.objects.first()
        Appointment.objects.create(patient=p, doctor_name="Dr. Smith", scheduled_at="2025-01-01T10:00:00Z")
        r = client.get(f"/api/v1/patients/{p.id}/")
        assert r.data["appointment_count"] == 1

    def test_patient_appointments_action(self):
        p = Patient.objects.first()
        Appointment.objects.create(patient=p, doctor_name="Dr. Smith", scheduled_at="2025-01-01T10:00:00Z")
        r = client.get(f"/api/v1/patients/{p.id}/appointments/")
        assert r.status_code == 200
        assert len(r.data) == 1
