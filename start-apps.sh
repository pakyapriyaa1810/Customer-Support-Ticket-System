#!/bin/bash

echo "Starting Spring Boot Backend..."
cd springapp
mvn spring-boot:run &
BACKEND_PID=$!

echo "Waiting for backend to start..."
sleep 10

echo "Starting React Frontend..."
cd ../reactapp
npm start &
FRONTEND_PID=$!

echo "Both applications are starting..."
echo "Backend PID: $BACKEND_PID"
echo "Frontend PID: $FRONTEND_PID"
echo "Backend: http://localhost:8080"
echo "Frontend: http://localhost:8081"
echo "Test connectivity: http://localhost:8081/test"

wait