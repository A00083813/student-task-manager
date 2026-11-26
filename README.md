
# Student Task Manager

A full-stack task management web application designed to help students organise assignments, track deadlines and manage their academic workload.

Built as a personal software development project to practise backend development, REST APIs, database management, frontend development and automated testing.

## Features

- Create new tasks with titles, descriptions and due dates.
- View all saved tasks.
- Edit existing tasks.
- Mark tasks as completed or pending.
- Delete tasks.
- Dashboard displaying total, pending and completed tasks.
- Persistent data storage using SQLite.
- Automated API testing with pytest.
- Responsive user interface.

## Technologies Used

| Technology | Purpose |
|---|---|
| Python | Backend programming |
| Flask | Web framework and REST API |
| SQLite | Relational database |
| SQL | Database operations |
| HTML5 | Page structure |
| CSS3 | Styling and responsive design |
| JavaScript | Frontend interactions and API requests |
| pytest | Automated testing |
| Git & GitHub | Version control |

## Project Structure

```text
student-task-manager/
│
├── app.py
├── database.py
├── requirements.txt
├── .gitignore
│
├── templates/
│   └── index.html
│
├── static/
│   ├── css/
│   │   └── style.css
│   └── js/
│       └── app.js
│
└── tests/
    └── test_api.py
```

## Installation and Setup

### 1. Clone the repository

```bash
git clone https://github.com/A00083813/student-task-manager.git
```

### 2. Navigate into the project

```bash
cd student-task-manager
```

### 3. Create a virtual environment

```bash
python3 -m venv venv
```

### 4. Activate the environment

macOS / Linux:

```bash
source venv/bin/activate
```

### 5. Install dependencies

```bash
pip install -r requirements.txt
```

### 6. Run the application

```bash
python app.py
```

Open your browser at:

http://127.0.0.1:5000/

The SQLite database is initialised automatically when the application starts.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/tasks` | Retrieve all tasks |
| POST | `/api/tasks` | Create a task |
| PUT | `/api/tasks/<id>` | Update a task |
| DELETE | `/api/tasks/<id>` | Delete a task |

## Automated Testing

The project uses pytest to test the API.

Run the tests with:

```bash
python -m pytest -v
```

The test suite covers:

- Retrieving tasks.
- Creating tasks.
- Input validation.
- Updating existing tasks.
- Handling nonexistent tasks.
- Deleting tasks.
- Database isolation between tests.

## Learning Objectives

This project was developed to gain practical experience with:

- Building RESTful APIs using Flask.
- Designing and interacting with relational databases.
- Writing SQL queries and managing database records.
- Connecting frontend applications to backend services.
- Handling asynchronous JavaScript requests.
- Implementing automated tests.
- Managing source code using Git and GitHub.

## Future Improvements

- Task filtering and search.
- Improved task editing interface.
- User authentication.
- Additional automated tests.
- Application deployment.
