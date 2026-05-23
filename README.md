# BriefWise

## AI-assisted Meeting Intelligence & Action Tracking Platform

An AI-assisted meeting intelligence platform that transforms unstructured meeting notes into actionable task dashboards.

---

## Demo

Watch the application demo here:

**[https://youtu.be/VUjmODHUceE](https://youtu.be/VUjmODHUceE)**

---

## Features

### Extract Action Items from Raw Meeting notes

### Automatically Assigns:

    * Priority
    * Owner
    * Due Date
    * Status

### Interactive Action Dashboard

### Edit/Delete/Update Task Workflow

### Status Filtering

### Responsive SaaS-Style UI

---

## Problem Statement

Have you ever reached the end of a meeting and felt completely lost about who needs to do what?
Have you had an hour long client call and forgot important details?
Have you ever received an email so long you have no idea what they were asking?

Look no further, because BriefWise is here! BriefWise can:

* Process text from phone calls, emails, projects, or meeting notes
* Extract actionable tasks 
* Assigns each task a priority, an owner and a due date
* Track progress status on each action item

The objective of BriefWise is to give a working team a clear understanding of what needs to get done, by who and when.

---

## Why I Built BriefWise

Teams often leave meetings with unclear ownership, forgotten action items, and scattered notes across emails, calls, and project updates.

I built BriefWise to explore how structured workflows can be generated from unstructured communication using lightweight AI-inspired parsing logic and full-stack web architecture.

This project was designed as an MVP focused on usability, responsive UI design, and real-world workflow optimization.

---

## Key Technical Challenges

* Parsing unstructured meeting notes into structured task data
* Designing responsive dashboard layouts across varying screen sizes
* Synchronizing frontend dashboard state with backend API updates
* Managing dynamic filtering and task status updates in React
* Refining SaaS-style UI/UX for readability and scalability

---
## Tech Stack

### Frontend

* React
* Vite
* CSS

### Backend

* Django REST Framework
* Python

### Development Tools

* Fetch API
* REST APIs
* VS Code
* PowerShell

---

## Core Workflow

1. User pastes meeting notes
2. Backend processes raw text
3. Action items extracted
4. Dashboard updates dynamically

---

## Example Analysis Output

BriefWise can identify:

* An actionable task
* Priority status
* Owner responsible for the task
* Due Dates
* How many actionable tasks a set of notes contains

---

## Architecture Overview

### A Very Lightweight Overview

```text
Frontend (React/Vite)
        ↓
REST API
        ↓
Django Backend
        ↓
Action Extraction Service
```

---

## Future Roadmap

Planned future enhancements include:

* NLP/LLM integration
* Authentication
* Document management
* Export/share functionality
* Team collaboration
* Analytics dashboard

---

## Screenshots

### App Overview

![App Overview](screenshots/appoverview.png)

### Text Input

![Text Input](screenshots/textinput.png)

#### Dashboard Populates

![Dashboard Populates](screenshots/dashboardpopulates.png)

### Update Progress

![Update Progress](screenshots/updateprogress.png)

### Stat Grid

![Stat Grid](screenshots/statgrid.png)

### Edit Action Item

![Edit Action Item](screenshots/editactionitem.png)

### Filter Action Item

![Filter Action Item](screenshots/filteractionitem.png)

---

##  Local Development Setup

### Backend

```bash
cd briefwise_backend

python -m venv venv

# Windows
venv\Scripts\activate

pip install -r requirements.txt

python manage.py migrate
python manage.py runserver
```

### Frontend

```bash
cd briefwise_frontend

npm install
npm run dev
```

Frontend runs at:

```text
http://localhost:5173
```

Backend runs at:

```text
http://127.0.0.1:8000
```

---

## Author

**Meron Alemayehu**

Full-stack developer with interests in:

* Foresight trend studies
* AI
* Business systems & entrepreneurship
* GovTech
* Philosophy

---

## License

This project is for educational and portfolio purposes.