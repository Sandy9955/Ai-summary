   // summaryController.js
   import axios from 'axios';

   export const generateSummary = async (transcript, prompt) => {
       // Your logic to generate a summary
       try {
           const response = await axios.post('YOUR_API_ENDPOINT', {
               transcript,
               prompt,
           });
           return response.data.summary; // Adjust based on your API response structure
       } catch (error) {
           throw new Error('Error generating summary: ' + error.message);
       }
   };
   