const axios = require('axios');

const BASE_URL = 'http://localhost:8080/api/tickets';

async function testConnection() {
    console.log('Testing backend connection...\n');
    
    try {
        // Test 1: Get all tickets
        console.log('1. Testing GET /api/tickets');
        const getResponse = await axios.get(BASE_URL);
        console.log(`✅ GET request successful. Found ${getResponse.data.length} tickets\n`);
        
        // Test 2: Create a new ticket
        console.log('2. Testing POST /api/tickets');
        const newTicket = {
            title: 'Test Ticket',
            description: 'This is a test ticket created via API',
            category: 'Technical'
        };
        const createResponse = await axios.post(BASE_URL, newTicket);
        console.log(`✅ POST request successful. Created ticket with ID: ${createResponse.data.id}\n`);
        
        // Test 3: Update ticket status
        console.log('3. Testing PUT /api/tickets/{id}/status');
        const updateStatusResponse = await axios.put(`${BASE_URL}/${createResponse.data.id}/status`, 'IN_PROGRESS');
        console.log(`✅ PUT status request successful. Updated status to: ${updateStatusResponse.data.status}\n`);
        
        // Test 4: Update full ticket
        console.log('4. Testing PUT /api/tickets/{id}');
        const updatedTicket = {
            ...createResponse.data,
            title: 'Updated Test Ticket',
            description: 'This ticket has been updated'
        };
        const updateResponse = await axios.put(`${BASE_URL}/${createResponse.data.id}`, updatedTicket);
        console.log(`✅ PUT request successful. Updated title to: ${updateResponse.data.title}\n`);
        
        // Test 5: Delete ticket
        console.log('5. Testing DELETE /api/tickets/{id}');
        await axios.delete(`${BASE_URL}/${createResponse.data.id}`);
        console.log(`✅ DELETE request successful. Deleted ticket with ID: ${createResponse.data.id}\n`);
        
        console.log('🎉 All tests passed! Backend is working correctly.');
        
    } catch (error) {
        console.error('❌ Test failed:', error.message);
        if (error.response) {
            console.error('Response status:', error.response.status);
            console.error('Response data:', error.response.data);
        }
    }
}

testConnection();