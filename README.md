# WebShop Course Project

Course: Web Technologies 2026

Hung Nguyen - vhnguy@utu.fi

See [PROJECT.md](PROJECT.md) for course requirements.

## Implemented requirements

- **1. Project folder.** README, backend dependencies, and frontend package files.
- **2. Backend.** Django serves an HTML landing page and a JSON item API. SQLite stores items.
- **3. Frontend.** React shop.

Routes exist for signup, login, account, and inventory. Those pages are still placeholders.

## Design

- Django renders `/` and serves item data at `/api/items/`.
- SQLite uses `backend/db.sqlite3`. Migrations create the database.
- React loads items through Vite’s `/api` proxy to Django.

## Run locally

Use Python 3.11 and Node.js 22.x (22.12 or later).

### Backend

From the project root in PowerShell:

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\python.exe -m pip install -r requirements.txt
.\.venv\Scripts\python.exe manage.py migrate
.\.venv\Scripts\python.exe manage.py runserver
```

On macOS or Linux, use `python3` to create the virtual environment and `./.venv/bin/python` for the remaining commands.

### Frontend

Open a second terminal at the project root.

```sh
cd frontend
npm ci
npm run dev
```

Open the [Django landing page](http://127.0.0.1:8000/) and select **Open the shop**. A fresh database starts with no items.
