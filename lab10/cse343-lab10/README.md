# CSE343 Lab 10

Express + MongoDB API with a React frontend, Docker, GitHub Actions and Railway.

Run everything locally:

    docker compose up --build

Run only the backend:

    docker build -t first-time .
    docker run -p 5000:5000 first-time

Then open http://localhost:5000/api/health

Run the test:

    npm ci
    npm test

Backend variables: PORT, MONGO_URI, CLIENT_URL
Frontend variable: VITE_API_URL
