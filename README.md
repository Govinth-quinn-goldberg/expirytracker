# ExpiryTrack

A document expiry management system designed to help users organize important documents, track expiry dates and receive reminders before documents expire.

## Features

### Implemented
- PostgreSQL database setup.
- Flask backend setup.
- Flask–PostgreSQL connection using SQLAlchemy.
- Database health-check API.
- Retrieve document records through a GET API.

### Planned
- Upload and store documents.
- Add, update and delete document details.
- Automatic expiry date calculations.
- Identify upcoming and expired documents.
- Scheduled reminder notifications.
- Expiry timeline dashboard.
- React frontend.
- Login and registration.

## Tech Stack

| Technology | Purpose |
|---|---|
| Python | Backend programming |
| Flask | REST API development |
| Flask-SQLAlchemy | Database integration |
| PostgreSQL | Data storage |
| psycopg2-binary | PostgreSQL driver |
| python-dotenv | Environment configuration |
| React | Frontend (planned) |
| CSS | Styling (planned) |

## Project Structure

```text
ExpiryTrack/
│
├── backend/
│   ├── app.py
│   ├── .env
│   ├── .gitignore
│   ├── uploads/
│   └── venv/
│
└── frontend/
```