// geminiRoute.js

import express from 'express';

// IMPORTANT: The ai client needs to be passed in or imported. 
// For this example, we'll create a function that takes the initialized
// GoogleGenAI client as an argument and returns the router.
export default function geminiRouter(aiClient) {
    const router = express.Router();

    /**
     * POST endpoint to generate content using the Gemini 2.5 Flash model.
     * Route: /generate
     * Body: { "prompt": "Your text prompt here" }
     */
    router.post('/generate', async (req, res) => {
        const { prompt } = req.body;

        if (!prompt) {
            return res.status(400).json({ error: 'Missing "prompt" in request body.' });
        }

        try {
            console.log(`Received prompt: ${prompt}`);

            // 4. Call the Gemini 2.5 Flash API
            // Use the passed-in aiClient
            const response = await aiClient.models.generateContent({ 
                model: "gemini-2.5-flash",
                contents: prompt,
            });

            // 5. Send the response back
            res.json({
                success: true,
                model: 'gemini-2.5-flash',
                response: response.text,
            });

        } catch (error) {
            console.error('Gemini API Error:', error);
            res.status(500).json({ 
                success: false, 
                error: 'Failed to generate content from Gemini API.',
                details: error.message
            });
        }
    });

    return router;
}
