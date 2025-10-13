# Frontend-Backend Connectivity Guide

## Setup Complete ✅

The Spring Boot backend and React frontend are now connected and configured to work together.

## Configuration Details

### Backend (Spring Boot)
- **Port**: 8080
- **API Base**: `http://localhost:8080/api/tickets`
- **CORS**: Enabled for all origins
- **Database**: MySQL (localhost)

### Frontend (React)
- **Port**: 8081
- **API Client**: Axios
- **Backend URL**: `http://localhost:8080/api/tickets`

## How to Run

### Option 1: Use the startup script
```bash
./start-apps.sh
```

### Option 2: Run manually
```bash
# Terminal 1 - Backend
cd springapp
mvn spring-boot:run

# Terminal 2 - Frontend  
cd reactapp
npm start
```

## Test Connectivity

1. Visit: `http://localhost:8081/test`
2. Click "Test Connection" to verify backend connectivity
3. Click "Create Test Ticket" to test API functionality

## API Endpoints Available

- `GET /api/tickets` - Get all tickets
- `POST /api/tickets` - Create new ticket
- `GET /api/tickets/{id}` - Get ticket by ID
- `PUT /api/tickets/{id}/status` - Update ticket status
- `POST /api/tickets/{id}/comment` - Add comment to ticket
- `DELETE /api/tickets/{id}` - Delete ticket

## Troubleshooting

- Ensure MySQL is running on localhost:3306
- Check that ports 8080 and 8081 are available
- Verify CORS configuration if getting cross-origin errors