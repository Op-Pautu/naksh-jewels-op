# Naksh Jewels - E-Commerce Assessment

A mini e-commerce module built with React and Node.js, fully containerized with Docker.

## Project Structure

- `frontend/` - React application with product listing and cart functionality
- `backend/` - Node.js/Express API with product and cart endpoints

## Prerequisites

- Docker
- Docker Compose

## Quick Start

```bash
# Run the entire application
docker-compose up

# Frontend: http://localhost:3000
# Backend: http://localhost:5000
```

## Development Setup

### Frontend

```bash
cd frontend
npm install
npm start
```

### Backend

```bash
cd backend
npm install
npm run dev
```

## Features

### Frontend

- Product listing page
- Add to cart functionality
- Cart page with quantity update and remove options
- State management with Context API
- Responsive design (no UI libraries)

### Backend

- GET /products - Fetch all products
- POST /cart - Add items to cart
- Validation middleware
- Error handling
- In-memory data storage

## Tech Stack

- Frontend: React, Context API
- Backend: Node.js, Express
- Containerization: Docker, Docker Compose
