   import express from 'express';
   import { generateSummary } from '../controllers/summaryController.js'; // Ensure this path is correct

   const router = express.Router();

   router.post('/summarize', async (req, res) => {
       try {
           const { transcript, prompt } = req.body;
           const summary = await generateSummary(transcript, prompt);
           res.json({ summary });
       } catch (error) {
           res.status(500).json({ error: 'An error occurred while generating the summary.' });
       }
   });

   export default router;
   