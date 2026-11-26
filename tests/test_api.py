
import pytest
from app import app
from database import initialise_database


@pytest.fixture
def client(tmp_path):
    test_database = str(tmp_path / "test_tasks.db")

    app.config.update({
        "TESTING": True,
        "DATABASE": test_database
    })

    initialise_database(test_database)

    with app.test_client() as client:
        yield client


def test_get_tasks(client):
    response = client.get("/api/tasks")

    assert response.status_code == 200
    assert response.json == []


def test_create_task(client):
    response = client.post(
        "/api/tasks",
        json={
            "title": "Test Assignment",
            "description": "Testing task creation",
            "due_date": "2026-11-30"
        }
    )

    assert response.status_code == 201
    assert response.json["message"] == "Task created successfully"
    assert response.json["id"] is not None


def test_create_task_without_title(client):
    response = client.post(
        "/api/tasks",
        json={
            "description": "This task has no title",
            "due_date": "2026-11-30"
        }
    )

    assert response.status_code == 400
    assert response.json["error"] == "Task title is required"


def test_update_task(client):
    # First, create a task
    create_response = client.post(
        "/api/tasks",
        json={"title": "Original Title"}
    )

    task_id = create_response.json["id"]

    # Then, update it
    response = client.put(
        f"/api/tasks/{task_id}",
        json={
            "title": "Updated Title",
            "description": "Updated description",
            "due_date": "2026-11-30",
            "status": "Completed"
        }
    )

    assert response.status_code == 200
    assert response.json["message"] == "Task updated successfully"

    # Verify the changes
    get_response = client.get("/api/tasks")
    task = get_response.json[0]

    assert task["title"] == "Updated Title"
    assert task["status"] == "Completed"


def test_update_nonexistent_task(client):
    response = client.put(
        "/api/tasks/999",
        json={"title": "Nonexistent Task"}
    )

    assert response.status_code == 404
    assert response.json["error"] == "Task not found"


def test_delete_task(client):
    # Create a task first
    create_response = client.post(
        "/api/tasks",
        json={"title": "Task to Delete"}
    )

    task_id = create_response.json["id"]

    # Delete the task
    response = client.delete(f"/api/tasks/{task_id}")

    assert response.status_code == 200
    assert response.json["message"] == "Task deleted successfully"

    # Verify that it no longer exists
    get_response = client.get("/api/tasks")
    assert get_response.json == []


def test_delete_nonexistent_task(client):
    response = client.delete("/api/tasks/999")

    assert response.status_code == 404
    assert response.json["error"] == "Task not found"

