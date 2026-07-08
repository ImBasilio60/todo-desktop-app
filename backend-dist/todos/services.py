from typing import Optional
from .models import Todo
from .exceptions import TodoNotFoundError


class TodoService:
    @staticmethod
    def get_all_todos() -> list[Todo]:
        return list(Todo.objects.all())

    @staticmethod
    def get_todo_by_id(todo_id: int) -> Optional[Todo]:
        try:
            return Todo.objects.get(id=todo_id)
        except Todo.DoesNotExist:
            raise TodoNotFoundError(todo_id)

    @staticmethod
    def create_todo(title: str, description: str = "") -> Todo:
        return Todo.objects.create(
            title=title.strip(),
            description=description.strip(),
        )

    @staticmethod
    def update_todo(
        todo_id: int,
        title: Optional[str] = None,
        description: Optional[str] = None,
        completed: Optional[bool] = None,
    ) -> Todo:
        todo = TodoService.get_todo_by_id(todo_id)
        if title is not None:
            todo.title = title.strip()
        if description is not None:
            todo.description = description.strip()
        if completed is not None:
            todo.completed = completed
        todo.full_clean()
        todo.save()
        return todo

    @staticmethod
    def delete_todo(todo_id: int) -> None:
        todo = TodoService.get_todo_by_id(todo_id)
        todo.delete()

    @staticmethod
    def toggle_todo(todo_id: int) -> Todo:
        todo = TodoService.get_todo_by_id(todo_id)
        todo.completed = not todo.completed
        todo.save()
        return todo
