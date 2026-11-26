
from flask import Flask, jsonify, request, render_template
from database import DATABASE, get_connection, initialise_database

app = Flask(__name__)

app.config["DATABASE"] = DATABASE

initialise_database()


@app.route("/")
def home():
    return render_template("index.html")


# READ: Retrieve all tasks
@app.route("/api/tasks", methods=["GET"])
def get_tasks():
    connection = get_connection(app.config["DATABASE"])

    tasks = connection.execute(
        "SELECT * FROM tasks"
    ).fetchall()

    connection.close()

    return jsonify([dict(task) for task in tasks])


# CREATE: Add a new task
@app.route("/api/tasks", methods=["POST"])
def create_task():
    data = request.get_json()

    if not data or not data.get("title"):
        return jsonify({"error": "Task title is required"}), 400

    title = data["title"]
    description = data.get("description", "")
    due_date = data.get("due_date", "")

    connection = get_connection(app.config["DATABASE"])

    cursor = connection.execute(
        """
        INSERT INTO tasks (title, description, due_date)
        VALUES (?, ?, ?)
        """,
        (title, description, due_date)
    )

    connection.commit()

    task_id = cursor.lastrowid
    connection.close()

    return jsonify({
        "message": "Task created successfully",
        "id": task_id
    }), 201


@app.route("/api/tasks/<int:task_id>", methods=["PUT"])
def update_task(task_id):
    data = request.get_json()

    if not data or not data.get("title"):
        return jsonify({"error": "Task title is required"}), 400

    connection = get_connection(app.config["DATABASE"])

    cursor = connection.execute(
        """
        UPDATE tasks
        SET title = ?, description = ?, due_date = ?, status = ?
        WHERE id = ?
        """,
        (
            data["title"],
            data.get("description", ""),
            data.get("due_date", ""),
            data.get("status", "Pending"),
            task_id
        )
    )

    connection.commit()
    connection.close()

    if cursor.rowcount == 0:
        return jsonify({"error": "Task not found"}), 404

    return jsonify({"message": "Task updated successfully"}), 200


@app.route("/api/tasks/<int:task_id>", methods=["DELETE"])
def delete_task(task_id):
    connection = get_connection(app.config["DATABASE"])

    cursor = connection.execute(
        "DELETE FROM tasks WHERE id = ?",
        (task_id,)
    )

    connection.commit()
    connection.close()

    if cursor.rowcount == 0:
        return jsonify({"error": "Task not found"}), 404

    return jsonify({"message": "Task deleted successfully"}), 200


# Run application
if __name__ == "__main__":
    initialise_database(app.config["DATABASE"])
    app.run(debug=True)