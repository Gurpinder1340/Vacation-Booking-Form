// Import the express module
import express from 'express';

// Create an express appliocation
const app = express();

const PORT = 3001; 

// Enable static file serving 
app.use(express.static('public'));

// Define our main route
app.get('/', (req, res) => {
    res.sendFile(`${import.meta.dirname}/public/index.html`);
});

// Define /confirmation route ('/')
app.get('/confirmation', (req, res) => {
    res.sendFile(`${import.meta.dirname}/views/confirmation.html`);
});

// Start server and listed on designed port
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
