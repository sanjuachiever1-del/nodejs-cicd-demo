# NodeJS CI/CD Demo Web Application

## Overview

This project demonstrates a complete CI/CD pipeline for a Node.js web application using GitHub Actions and Docker.

## Features

* Responsive Web Dashboard
* Health Monitoring Endpoint
* Docker Containerization
* GitHub Actions CI/CD Pipeline
* Automated Docker Image Build & Push

## Tech Stack

* Node.js
* Express.js
* Docker
* GitHub Actions
* Docker Hub

## Project Structure

```text
nodejs-cicd-demo
├── public
│   ├── index.html
│   ├── style.css
│   └── script.js
├── .github
│   └── workflows
│       └── main.yml
├── Dockerfile
├── app.js
├── package.json
└── README.md
```

## CI/CD Workflow

1. Push code to GitHub
2. GitHub Actions triggers automatically
3. Install dependencies
4. Run tests
5. Build Docker image
6. Push image to Docker Hub

## Endpoints

### Home

`/`

### Health Check

`/health`

Returns application health status.

## Author

Sai Sanjeev Varada
