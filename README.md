# Fishing Log

## Project Overview

Fishing Log is a web application designed to help anglers organize fishing trips, track catches, and review fishing history. Users can record trip dates and locations, save fish species and measurements, and keep their fishing information stored in a database.

The goal of this project is to provide anglers with an easy way to track their fishing experiences and learn from previous trips.

## MVP Features

- Record fishing trips with dates and locations.
- View previously recorded fishing trips.
- Record fish catches with species, weight, and length.
- Associate each catch with the correct fishing trip.
- Store information using a SQLite database.
- Run the backend using Docker.
- Connect the React frontend to the backend API.

## Additional Features

Additional functionality developed or planned for the application includes:

- Fishing statistics dashboard.
- Bait and lure effectiveness tracking.
- Fishing history filters.
- Weather and fishing conditions.
- Editing and deleting trips and catches.

## Live Application

**Frontend Website:**

https://fishing-log-frontend-82968105186.us-east1.run.app

**Backend API:**

https://fishing-log-82968105186.us-east1.run.app

The application is deployed using Google Cloud Run. The frontend communicates with the backend API to submit and retrieve fishing information.

## Technology Stack

**Frontend**
- React
- JavaScript
- CSS
- Vite

**Backend**
- Node.js
- Express.js
- CORS

**Database**
- SQLite
- better-sqlite3

**Development and Deployment**
- Git
- GitHub
- Docker
- Docker Compose
- GitHub Actions
- Google Cloud Run
- Jira
- Confluence

## Project Architecture

Fishing Log uses a frontend and backend architecture.

1. The React frontend provides the user interface.
2. The frontend sends requests to the Express backend API.
3. The backend processes requests and communicates with the SQLite database.
4. The database stores fishing trips and catch information.
5. The backend returns information to the frontend for display.

## Installation and Setup

### Prerequisites

Install the following tools before running the project:

- Node.js
- npm
- Git
- Docker Desktop

### Clone the Repository

```bash
git clone https://github.com/Landyn006/fishing-log.git
cd fishing-log
```

### Backend Setup

Open a terminal in the main project folder and navigate to the server directory:

```bash
cd server
npm install
npm start
```

The backend runs on port 3000 by default.

### Frontend Setup

Open a second terminal in the main project folder and navigate to the client directory:

```bash
cd client
npm install
npm run dev
```

Use the local URL displayed by Vite to open the application in your browser.

## Docker Setup

Docker is used to containerize the backend application and provide a consistent development environment.

Run the following commands from the main fishing-log project folder:

### Build the Docker Image

```bash
docker build -t fishing-log-api .
```

### Run the Docker Container

```bash
docker run -p 3000:3000 fishing-log-api
```

### Docker Compose

The project also includes a `docker-compose.yml` file for managing the backend container.

To build and start the container using Docker Compose:

```bash
docker compose up --build
```

To stop the containers:

```bash
docker compose down
```

## API Endpoints

The backend provides API endpoints for managing fishing information.

| Method | Endpoint | Description |
|---|---|---|
| GET | / | API health check |
| GET | /api/trips | Retrieve fishing trips |
| GET | /api/catches | Retrieve fish catches |

## Automated Testing and CI/CD

Automated testing and continuous integration are important parts of the software development process.

The project uses GitHub for source control and has included work on testing and deployment automation.

The intended CI/CD process includes:

- Running automated tests when code is pushed.
- Running tests when pull requests are created.
- Checking code before merging changes.
- Supporting deployment to Google Cloud.

GitHub Actions workflow files, when configured, are maintained in:

`.github/workflows/`

## Google Cloud Deployment

Fishing Log is deployed using Google Cloud Run.

The project uses separate services for the frontend and backend API.

**Frontend:**

https://fishing-log-frontend-82968105186.us-east1.run.app

**Backend:**

https://fishing-log-82968105186.us-east1.run.app

## Git Workflow

Git and GitHub were used to organize development and track project changes.

Development practices included:

- Creating separate feature branches.
- Making descriptive commits.
- Using pull requests to merge completed features.
- Keeping the main branch organized.
- Tracking changes throughout development.

## Project Management

Jira was used to organize development into three sprints:

- Sprint 1: MVP Construction.
- Sprint 2: CI/CD and Application Development.
- Sprint 3: Final Features and Project Polish.

Confluence was used to document sprint reviews, retrospectives, development decisions, and project progress.

## AI-Assisted Development

AI tools, including ChatGPT, were used throughout development to assist with:

- Planning application features and project architecture.
- Developing and improving React frontend components.
- Developing Express API routes and SQLite database functionality.
- Troubleshooting Docker configuration and deployment issues.
- Creating and improving automated tests.
- Working through GitHub Actions and deployment configuration.
- Improving technical documentation and README instructions.

AI-generated suggestions and code were reviewed, tested, and adjusted during development to ensure they worked with the project.

## Future Improvements

Potential future improvements include:

- Additional fishing statistics.
- More detailed weather information.
- Improved bait and lure recommendations.
- Expanded filtering and reporting features.
- Additional automated testing.

## Author

Fishing Log was developed as a software development course final project.
