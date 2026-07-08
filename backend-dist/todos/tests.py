from django.test import TestCase
from rest_framework.test import APIClient
from .models import Todo


class TodoAPITestCase(TestCase):
    def setUp(self):
        self.client = APIClient()
        self.list_url = "/api/v1/todos/"

    def test_create_todo(self):
        data = {"title": "Test task", "description": "Test description"}
        response = self.client.post(self.list_url, data, format="json")
        self.assertEqual(response.status_code, 201)
        self.assertEqual(response.data["title"], "Test task")
        self.assertFalse(response.data["completed"])

    def test_list_todos(self):
        Todo.objects.create(title="Task 1")
        Todo.objects.create(title="Task 2")
        response = self.client.get(self.list_url)
        self.assertEqual(response.status_code, 200)
        self.assertEqual(len(response.data["results"]), 2)

    def test_get_todo(self):
        todo = Todo.objects.create(title="Test task")
        url = f"{self.list_url}{todo.id}/"
        response = self.client.get(url)
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.data["title"], "Test task")

    def test_get_todo_not_found(self):
        response = self.client.get(f"{self.list_url}999/")
        self.assertEqual(response.status_code, 404)

    def test_update_todo(self):
        todo = Todo.objects.create(title="Original", completed=False)
        url = f"{self.list_url}{todo.id}/"
        response = self.client.patch(url, {"title": "Updated"}, format="json")
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.data["title"], "Updated")

    def test_delete_todo(self):
        todo = Todo.objects.create(title="To delete")
        url = f"{self.list_url}{todo.id}/"
        response = self.client.delete(url)
        self.assertEqual(response.status_code, 204)
        self.assertEqual(Todo.objects.count(), 0)

    def test_toggle_todo(self):
        todo = Todo.objects.create(title="Toggle me", completed=False)
        url = f"{self.list_url}{todo.id}/toggle/"
        response = self.client.post(url)
        self.assertEqual(response.status_code, 200)
        self.assertTrue(response.data["completed"])

    def test_filter_completed(self):
        Todo.objects.create(title="Done", completed=True)
        Todo.objects.create(title="Not done", completed=False)
        response = self.client.get(f"{self.list_url}?completed=true")
        self.assertEqual(response.status_code, 200)
        self.assertEqual(len(response.data["results"]), 1)
        self.assertTrue(response.data["results"][0]["completed"])

    def test_search_todos(self):
        Todo.objects.create(title="Alpha project")
        Todo.objects.create(title="Beta project")
        response = self.client.get(f"{self.list_url}?search=Alpha")
        self.assertEqual(response.status_code, 200)
        self.assertEqual(len(response.data["results"]), 1)

    def test_order_todos(self):
        t1 = Todo.objects.create(title="A task")
        t2 = Todo.objects.create(title="B task")
        response = self.client.get(f"{self.list_url}?ordering=title")
        self.assertEqual(response.status_code, 200)
        self.assertEqual(response.data["results"][0]["title"], "A task")

    def test_validation_empty_title(self):
        response = self.client.post(self.list_url, {"title": ""}, format="json")
        self.assertEqual(response.status_code, 400)

    def test_validation_long_title(self):
        response = self.client.post(
            self.list_url, {"title": "x" * 256}, format="json"
        )
        self.assertEqual(response.status_code, 400)
