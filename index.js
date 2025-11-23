// index.js (Refactored)

// 1. Import dependencies
import 'dotenv/config'; // Loads GEMINI_API_KEY from .env
import express from 'express';
import { GoogleGenAI } from '@google/genai';
import geminiRouter from './middlewares/geminiRoute.js'; // <-- Import the new router

// 2. Initialize the client
// The GoogleGenAI client automatically looks for the GEMINI_API_KEY
// in the environment variables (thanks to dotenv/config).
const ai = new GoogleGenAI({}); 

const app = express();
const port = 3000;

// 3. Middleware to parse JSON bodies
app.use(express.json());

// ** New Step: Mount the API Router **
// This tells Express to use the routes defined in geminiRouter,
// and to prepend them all with '/api'.
app.use('/api', geminiRouter(ai)); // <-- Pass the initialized 'ai' client

// 6. Start the server
app.listen(port, () => {
    console.log(`🚀 Server listening at http://localhost:${port}`);
    console.log(`API endpoint available at http://localhost:${port}/api/generate`);
});
