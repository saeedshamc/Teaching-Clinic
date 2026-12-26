# راه‌حل‌ها — جلسهٔ ۱۱۲

۱. `filterset_fields = {"scheduled_at": ["date", "gte", "lte"]}`.
۲. nested AppointmentSerializer(many=True, read_only=True).
۳. `permission_classes = [IsAuthenticatedOrReadOnly]`.
۴. `throttle_classes = [UserRateThrottle]` + rates config.
۵. `pip install drf-spectacular` → SpectacularAPIView.
۶. `django_filters.Filter` subclass.
