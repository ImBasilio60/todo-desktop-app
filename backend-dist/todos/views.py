from rest_framework import viewsets, status
from rest_framework.decorators import action
from rest_framework.response import Response
from django.db import models
from django_filters.rest_framework import DjangoFilterBackend
from rest_framework.filters import SearchFilter, OrderingFilter

from .models import Todo
from .serializers import TodoSerializer
from .services import TodoService
from .filters import TodoFilter
from .exceptions import TodoNotFoundError
from .pagination import StandardPagination


class TodoViewSet(viewsets.ViewSet):
    serializer_class = TodoSerializer
    pagination_class = StandardPagination
    filter_backends = [DjangoFilterBackend, SearchFilter, OrderingFilter]
    filterset_class = TodoFilter
    search_fields = ["title", "description"]
    ordering_fields = ["title", "created_at", "updated_at", "completed"]
    ordering = ["-created_at"]

    def list(self, request):
        queryset = Todo.objects.all()
        filterset = TodoFilter(request.query_params, queryset=queryset)
        if not filterset.is_valid():
            return Response(
                {"errors": filterset.errors},
                status=status.HTTP_400_BAD_REQUEST,
            )
        filtered = filterset.qs
        search = request.query_params.get("search", "")
        if search:
            filtered = filtered.filter(
                models.Q(title__icontains=search)
                | models.Q(description__icontains=search)
            )
        ordering = request.query_params.get("ordering", "-created_at")
        try:
            filtered = filtered.order_by(ordering)
        except Exception:
            filtered = filtered.order_by("-created_at")

        paginator = StandardPagination()
        page = paginator.paginate_queryset(filtered, request)
        if page is not None:
            serializer = TodoSerializer(page, many=True)
            return paginator.get_paginated_response(serializer.data)

        serializer = TodoSerializer(filtered, many=True)
        return Response(serializer.data)

    def create(self, request):
        serializer = TodoSerializer(data=request.data)
        if not serializer.is_valid():
            return Response(
                {"errors": serializer.errors},
                status=status.HTTP_400_BAD_REQUEST,
            )
        todo = TodoService.create_todo(
            title=serializer.validated_data["title"],
            description=serializer.validated_data.get("description", ""),
        )
        return Response(
            TodoSerializer(todo).data,
            status=status.HTTP_201_CREATED,
        )

    def retrieve(self, request, pk=None):
        try:
            todo = TodoService.get_todo_by_id(int(pk))
            return Response(TodoSerializer(todo).data)
        except TodoNotFoundError as e:
            return Response(
                {"error": str(e)},
                status=status.HTTP_404_NOT_FOUND,
            )

    def partial_update(self, request, pk=None):
        try:
            todo = TodoService.update_todo(
                todo_id=int(pk),
                title=request.data.get("title"),
                description=request.data.get("description"),
                completed=request.data.get("completed"),
            )
            return Response(TodoSerializer(todo).data)
        except TodoNotFoundError as e:
            return Response(
                {"error": str(e)},
                status=status.HTTP_404_NOT_FOUND,
            )

    def destroy(self, request, pk=None):
        try:
            TodoService.delete_todo(int(pk))
            return Response(status=status.HTTP_204_NO_CONTENT)
        except TodoNotFoundError as e:
            return Response(
                {"error": str(e)},
                status=status.HTTP_404_NOT_FOUND,
            )

    @action(detail=True, methods=["post"])
    def toggle(self, request, pk=None):
        try:
            todo = TodoService.toggle_todo(int(pk))
            return Response(TodoSerializer(todo).data)
        except TodoNotFoundError as e:
            return Response(
                {"error": str(e)},
                status=status.HTTP_404_NOT_FOUND,
            )
