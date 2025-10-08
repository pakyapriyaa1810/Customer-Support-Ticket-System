# Full-Stack Ticket Management System

## Architecture
- **Frontend**: React (Port 8081) with Axios for API calls
- **Backend**: Spring Boot (Port 8080) with REST API
- **Database**: MySQL
- **CORS**: Configured to allow requests from http://localhost:8081

## Prerequisites
- Java 11+
- Node.js 16+
- MySQL Server running on localhost:3306
- Database: `Library` (will be created automatically)
- MySQL credentials: username=`root`, password=`examly`

## Quick Start

### 1. Start Backend (Terminal 1)
```bash
./start-backend.sh
```
Or manually:
```bash
cd springapp
./mvnw spring-boot:run
```

### 2. Start Frontend (Terminal 2)
```bash
./start-frontend.sh
```
Or manually:
```bash
cd reactapp
npm start
```

### 3. Test API Connection (Terminal 3)
```bash
cd reactapp
node ../test-connection.js
```

## API Endpoints

### Tickets
- `GET /api/tickets` - Get all tickets
- `POST /api/tickets` - Create new ticket
- `GET /api/tickets/{id}` - Get ticket by ID
- `PUT /api/tickets/{id}` - Update full ticket
- `PUT /api/tickets/{id}/status` - Update ticket status only
- `DELETE /api/tickets/{id}` - Delete ticket
- `POST /api/tickets/{id}/comment` - Add comment to ticket

### Ticket Model
```json
{
  "id": 1,
  "title": "Issue title",
  "description": "Detailed description",
  "category": "Technical",
  "status": "OPEN",
  "comments": ["comment1", "comment2"]
}
```

### Status Values
- `OPEN`
- `IN_PROGRESS` 
- `RESOLVED`
- `CLOSED`

## Frontend Features
- ✅ Create new tickets
- ✅ View all tickets with pagination and filtering
- ✅ Update ticket status
- ✅ Delete tickets
- ✅ Dashboard with ticket statistics
- ✅ Responsive design

## Testing the Integration

1. **Create Ticket**: Go to `/tickets/new` and create a ticket
2. **View Tickets**: Go to `/tickets` to see all tickets
3. **Update Status**: Change status using dropdown in ticket list
4. **Delete Ticket**: Click delete button and confirm
5. **Dashboard**: View statistics on `/home`

## Troubleshooting

### Backend Issues
- Ensure MySQL is running and accessible
- Check database credentials in `application.properties`
- Verify port 8080 is available

### Frontend Issues
- Ensure backend is running on port 8080
- Check browser console for CORS errors
- Verify port 8081 is available

### CORS Issues
- Backend is configured to allow requests from `http://localhost:8081`
- If using different ports, update `CorsConfig.java`

## Database Schema
The application uses JPA/Hibernate with `ddl-auto=update`, so tables are created automatically:

```sql
CREATE TABLE ticket (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255),
    description TEXT,
    category VARCHAR(255),
    status VARCHAR(255) DEFAULT 'OPEN'
);

CREATE TABLE ticket_comments (
    ticket_id BIGINT,
    comments VARCHAR(255),
    FOREIGN KEY (ticket_id) REFERENCES ticket(id)
);
```