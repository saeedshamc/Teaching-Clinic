"""Django views with Redis caching."""
import json
from django.http import JsonResponse
from django.views.decorators.http import require_http_methods
from django.core.cache import cache
from .models import Patient
from .cache_utils import get_or_set, cache_key, invalidate_pattern

@require_http_methods(["GET"])
def patient_list(request):
    """GET /api/patients — cached list."""
    key = cache_key("patients:list")
    data = get_or_set(key, lambda: list(
        Patient.objects.values("id", "name", "email")[:100]
    ), timeout=60)
    return JsonResponse({"patients": data, "cached": cache.get(key) is not None})

@require_http_methods(["GET"])
def patient_detail(request, patient_id):
    """GET /api/patients/<id> — cached detail."""
    key = cache_key("patients:detail", patient_id)
    data = get_or_set(key, lambda: Patient.objects.filter(id=patient_id).values().first(), timeout=300)
    if not data:
        return JsonResponse({"error": "not found"}, status=404)
    return JsonResponse(data)

@require_http_methods(["POST"])
def patient_create(request):
    """POST /api/patients — invalidate cache on write."""
    import json
    body = json.loads(request.body)
    patient = Patient.objects.create(**body)
    # Invalidate list cache
    cache.delete(cache_key("patients:list"))
    return JsonResponse({"id": patient.id, "name": patient.name}, status=201)
