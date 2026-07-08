import django_filters
from .models import Todo


class TodoFilter(django_filters.FilterSet):
    completed = django_filters.BooleanFilter(field_name="completed")
    created_after = django_filters.DateTimeFilter(
        field_name="created_at", lookup_expr="gte"
    )
    created_before = django_filters.DateTimeFilter(
        field_name="created_at", lookup_expr="lte"
    )
    updated_after = django_filters.DateTimeFilter(
        field_name="updated_at", lookup_expr="gte"
    )
    updated_before = django_filters.DateTimeFilter(
        field_name="updated_at", lookup_expr="lte"
    )

    class Meta:
        model = Todo
        fields = {
            "completed": ["exact"],
            "title": ["exact", "icontains"],
        }
