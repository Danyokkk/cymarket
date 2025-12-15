const fs = require('fs');
const path = require('path');

async function testAnalyze() {
    try {
        const dummyPath = path.join(__dirname, 'test-image.jpg');
        if (!fs.existsSync(dummyPath)) {
            fs.writeFileSync(dummyPath, 'fake image content');
        }

        const formData = new FormData();
        const fileBlob = new Blob([fs.readFileSync(dummyPath)], { type: 'image/jpeg' });
        formData.append('image', fileBlob, 'test-image.jpg');

        console.log('Sending request to http://localhost:5000/api/listings/analyze...');
        const response = await fetch('http://localhost:5000/api/listings/analyze', {
            method: 'POST',
            body: formData,
            // fetch automatically sets multipart headers with boundary
        });

        if (!response.ok) {
            console.error('Server responded with:', response.status, response.statusText);
            const text = await response.text();
            console.error('Body:', text);
        } else {
            const data = await response.json();
            console.log('Response:', data);
        }
    } catch (error) {
        console.error('Request failed:', error.message);
        if (error.cause) console.error('Cause:', error.cause);
    }
}

testAnalyze();
